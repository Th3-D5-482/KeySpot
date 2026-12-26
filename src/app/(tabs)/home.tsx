
import {
  analyzeTempoRecording,
  analyzeRecording,
  TEMPO_LISTENING_TIME,
  toResultParams,
  type AnalysisResult,
  type TempoAnalysisResult,
  useListenAndDetect,
} from "@/components/features/detection";
import { ListenPanel } from "@/components/home/ListenPanel";
import { Screen } from "@/components/others/Screen";
import { useTranslation } from "@/i18n";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { Alert, Animated, StyleProp, ViewStyle } from "react-native";

export default function Home() {
  const { t } = useTranslation();
  const router = useRouter();
  const { detector } = useLocalSearchParams<{ detector?: "key" | "bpm" }>();
  const [firstPulse] = useState(() => new Animated.Value(0));
  const [secondPulse] = useState(() => new Animated.Value(0));
  const isKeyDetection = detector !== "bpm";
  const isBPMNTS = detector === "bpm";
  const analyzer = isBPMNTS ? analyzeTempoRecording : analyzeRecording;
  const { isListening, requestPermissionAndListen, cancelListening } =
    useListenAndDetect<AnalysisResult | TempoAnalysisResult>(
      analyzer,
      isBPMNTS ? TEMPO_LISTENING_TIME : undefined
    );

  const funMicrophone = () => {
    if (isBPMNTS) {
      void cancelListening();
    }
    router.setParams({ detector: "key" });
  }

  const funDeviceAudio = () => {
    if (isKeyDetection) {
      void cancelListening();
    }
    router.setParams({ detector: "bpm" });
  }

  useEffect(() => {
    if (!isListening) {
      firstPulse.setValue(0);
      secondPulse.setValue(0);
      return;
    }

    const createPulse = (
      value: Animated.Value,
      phase: number
    ) =>
      Animated.loop(
        Animated.sequence([
          Animated.delay(phase),

          Animated.timing(value, {
            toValue: 1,
            duration: 1400,
            useNativeDriver: true,
          }),

          Animated.timing(value, {
            toValue: 0,
            duration: 0,
            useNativeDriver: true,
          }),

          Animated.delay(700 - phase),
        ])
      );

    const firstAnimation = createPulse(firstPulse, 0);
    const secondAnimation = createPulse(secondPulse, 700);

    firstAnimation.start();
    secondAnimation.start();

    return () => {
      firstAnimation.stop();
      secondAnimation.stop();
    };
  }, [isListening, firstPulse, secondPulse]);

  const handleListen = async () => {
    try {
      const outcome = await requestPermissionAndListen();

      if (outcome.status === "cancelled") {
        return;
      }

      if (outcome.status === "empty") {
        Alert.alert(
          isBPMNTS ? t("bpmNoMusicTitle") : t("noMusicTitle"),
          isBPMNTS ? t("bpmNoMusicBody") : t("noMusicBody")
        );
        return;
      }

      if (isBPMNTS) {
        if (!("bpm" in outcome.result)) {
          throw new Error("Tempo analysis returned a key detection result.");
        }

        router.push({
          pathname: "/bpmResult",
          params: {
            bpm: String(outcome.result.bpm),
            timeSignature: outcome.result.timeSignature,
            tempoConfidence: String(outcome.result.tempoConfidence),
            meterConfidence: String(outcome.result.meterConfidence),
          },
        });
        return;
      }

      if (!("key" in outcome.result)) {
        throw new Error("Key analysis returned a tempo analysis result.");
      }

      router.push({
        pathname: "/result",
        params: {
          ...toResultParams(outcome.result),
          returnTo: "home",
        },
      });
    } catch (error) {
      console.error("Analysis error:", error);

      Alert.alert(
        t("analysisError"),
        isBPMNTS ? t("bpmAnalysisFallback") : t("analysisFallback")
      );
    }
  };

  const handleTranspose = () => {
    router.push("/transpose");
  };

  const goToRoutey = () => {
    router.push("/easyPlay");
  }

  const pulseStyle = (value: Animated.Value) => ({
    opacity: value.interpolate({
      inputRange: [0, 1],
      outputRange: [0.45, 0],
    }),
    transform: [
      {
        scale: value.interpolate({
          inputRange: [0, 1],
          outputRange: [1, 1.6],
        }),
      },
    ],
  });

  return (
    <Screen>
      <ListenPanel
        isListening={isListening}
        onListen={handleListen}
        onTranspose={handleTranspose}
        firstPulse={firstPulse}
        secondPulse={secondPulse}
        pulseStyle={
          pulseStyle as unknown as (pulse: Animated.Value) => StyleProp<ViewStyle>
        }
        onBestPlay={goToRoutey}
        isKeyDetection ={isKeyDetection}
        isBPMNTS ={isBPMNTS}
        funMicrophone={funMicrophone}
        funDeviceAudio={funDeviceAudio}
      />
    </Screen>
  );
}
