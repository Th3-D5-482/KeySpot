import {
  requestRecordingPermissionsAsync,
  useAudioStream,
} from "expo-audio";
import { useCallback, useEffect, useRef, useState } from "react";
import { Alert, Linking, Platform } from "react-native";

import { useTranslation } from "@/i18n";
import { LISTENING_TIME, REQUESTED_SAMPLE_RATE } from "./constants";
import type { AnalysisResult, AudioAnalyzer } from "./types";

type WebAudioCapture = {
  mediaStream: MediaStream;
  audioContext: AudioContext;
  source: MediaStreamAudioSourceNode;
  processor: ScriptProcessorNode;
  silentGain: GainNode;
};

export type ListenOutcome<Result = AnalysisResult> =
  | { status: "success"; result: Result }
  | { status: "empty" }
  | { status: "cancelled" };

export const useListenAndDetect = <Result,>(
  analyze: AudioAnalyzer<Result>,
  listeningTime = LISTENING_TIME
) => {
  const { t } = useTranslation();
  const [isListening, setIsListening] = useState(false);
  const audioBuffers = useRef<Float32Array[]>([]);
  const isListeningRef = useRef(false);
  const isCancellingRef = useRef(false);
  const actualSampleRate = useRef(REQUESTED_SAMPLE_RATE);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const webAudioCapture = useRef<WebAudioCapture | null>(null);
  const resolveListenRef = useRef<
    ((outcome: ListenOutcome<Result>) => void) | null
  >(null);

  const stopWebAudioCapture = useCallback(async () => {
    const capture = webAudioCapture.current;
    webAudioCapture.current = null;

    if (!capture) {
      return;
    }

    capture.processor.disconnect();
    capture.source.disconnect();
    capture.silentGain.disconnect();
    capture.mediaStream.getTracks().forEach((track) => track.stop());

    if (capture.audioContext.state !== "closed") {
      await capture.audioContext.close();
    }
  }, []);

  const startWebAudioCapture = async () => {
    if (!navigator.mediaDevices?.getUserMedia || !window.AudioContext) {
      throw new Error("Live microphone capture is not available in this browser.");
    }

    const mediaStream = await navigator.mediaDevices.getUserMedia({
      audio: { channelCount: 1 },
      video: false,
    });
    const audioContext = new window.AudioContext();
    const source = audioContext.createMediaStreamSource(mediaStream);
    const processor = audioContext.createScriptProcessor(4096, 1, 1);
    const silentGain = audioContext.createGain();

    actualSampleRate.current = audioContext.sampleRate;
    processor.onaudioprocess = (event) => {
      if (!isListeningRef.current) {
        return;
      }

      audioBuffers.current.push(
        new Float32Array(event.inputBuffer.getChannelData(0))
      );
    };
    silentGain.gain.value = 0;
    source.connect(processor);
    processor.connect(silentGain);
    silentGain.connect(audioContext.destination);
    webAudioCapture.current = {
      mediaStream,
      audioContext,
      source,
      processor,
      silentGain,
    };
    await audioContext.resume();
  };

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
        timeoutRef.current = null;
      }

      void stopWebAudioCapture().catch((error: unknown) => {
        console.error("Could not stop microphone capture:", error);
      });
    };
  }, [stopWebAudioCapture]);

  const audioStream = useAudioStream({
    sampleRate: REQUESTED_SAMPLE_RATE,
    channels: 1,
    encoding: "float32",
    onBuffer: (buffer) => {
      if (!isListeningRef.current) {
        return;
      }

      try {
        if (buffer.sampleRate && buffer.sampleRate > 0) {
          actualSampleRate.current = buffer.sampleRate;
        }

        const samples = new Float32Array(buffer.data);

        if (samples.length === 0) {
          return;
        }

        audioBuffers.current.push(samples);
      } catch (error) {
        console.error("Could not process audio buffer:", error);
      }
    },
  });

  const startListening = async (): Promise<ListenOutcome<Result>> => {
    if (isListeningRef.current || isCancellingRef.current) {
      return { status: "cancelled" };
    }

    try {
      audioBuffers.current = [];
      actualSampleRate.current = REQUESTED_SAMPLE_RATE;
      isListeningRef.current = true;
      setIsListening(true);

      console.log("Starting microphone...");
      if (Platform.OS === "web") {
        await startWebAudioCapture();
      } else {
        if (!audioStream.stream) {
          throw new Error("KeySpot could not create an audio stream.");
        }
        await audioStream.stream.start();
      }

      if (!isListeningRef.current) {
        if (Platform.OS === "web") {
          await stopWebAudioCapture();
        } else {
          await audioStream.stream.stop();
        }
        return { status: "cancelled" };
      }

      console.log("Listening for", listeningTime / 1000, "seconds...");

      return await new Promise((resolve, reject) => {
        resolveListenRef.current = resolve;
        timeoutRef.current = setTimeout(async () => {
          try {
            if (Platform.OS === "web") {
              await stopWebAudioCapture();
            } else {
              await audioStream.stream.stop();
            }
            isListeningRef.current = false;
            setIsListening(false);

            const capturedBuffers = audioBuffers.current;
            audioBuffers.current = [];
            const result = analyze(capturedBuffers, actualSampleRate.current);

            resolve(
              result ? { status: "success", result } : { status: "empty" }
            );
          } catch (error) {
            isListeningRef.current = false;
            setIsListening(false);
            reject(error);
          } finally {
            timeoutRef.current = null;
            if (resolveListenRef.current === resolve) {
              resolveListenRef.current = null;
            }
          }
        }, listeningTime);
      });
    } catch (error) {
      if (!isListeningRef.current) {
        return { status: "cancelled" };
      }

      console.error("Microphone error:", error);
      isListeningRef.current = false;
      setIsListening(false);
      Alert.alert(
        t("microphoneError"),
        t("microphoneStartError")
      );
      return { status: "cancelled" };
    }
  };

  const cancelListening = useCallback(async () => {
    if (!isListeningRef.current || isCancellingRef.current) {
      return;
    }

    isListeningRef.current = false;
    isCancellingRef.current = true;
    audioBuffers.current = [];
    const resolveListen = resolveListenRef.current;
    resolveListenRef.current = null;

    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }

    try {
      if (Platform.OS === "web") {
        await stopWebAudioCapture();
      } else {
        await audioStream.stream.stop();
      }
    } catch (error) {
      console.error("Could not stop audio capture:", error);
    } finally {
      audioBuffers.current = [];
      setIsListening(false);
      isCancellingRef.current = false;
      resolveListen?.({ status: "cancelled" });
    }
  }, [audioStream.stream, stopWebAudioCapture]);

  const requestPermissionAndListen =
    async (): Promise<ListenOutcome<Result>> => {
    if (Platform.OS === "web") {
      return await startListening();
    }

    try {
      const permission = await requestRecordingPermissionsAsync();

      if (permission.granted) {
        return await startListening();
      }

      Alert.alert(
        t("microphonePermissionRequired"),
        t("microphonePermissionDescription"),
        [
          {
            text: t("cancel"),
            style: "cancel",
          },
          {
            text: t("openSettings"),
            onPress: () => Linking.openSettings(),
          },
        ]
      );

      return { status: "cancelled" };
    } catch (error) {
      console.error("Permission error:", error);
      Alert.alert(
        t("permissionError"),
        t("permissionRequestError")
      );
      return { status: "cancelled" };
    }
  };

  return {
    isListening,
    requestPermissionAndListen,
    cancelListening,
  };
};
