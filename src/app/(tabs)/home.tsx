
import {
  toResultParams,
  useListenAndDetect,
} from "@/components/features/detection";
import { ListenPanel } from "@/components/home/ListenPanel";
import { Screen } from "@/components/others/Screen";
import { useTranslation } from "@/i18n";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { Alert, Animated, StyleProp, ViewStyle } from "react-native";

export default function Home() {
  const { t } = useTranslation();
  const router = useRouter();

  const { isListening, requestPermissionAndListen, cancelListening } =
    useListenAndDetect();

  const [firstPulse] = useState(() => new Animated.Value(0));
  const [secondPulse] = useState(() => new Animated.Value(0));
  const [isKeyDetection,setIsKeyDetection] = useState(true);
  const [isBPMNTS,setIsBPMNTS] = useState(false);

  const funMicrophone = () => {
    if (isBPMNTS) {
      void cancelListening();
    }
    setIsKeyDetection(true);
    setIsBPMNTS(false);
  }

  const funDeviceAudio = () => {
    if (isKeyDetection) {
      void cancelListening();
    }
    setIsKeyDetection(false);
    setIsBPMNTS(true);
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
    if (isBPMNTS) {
      router.push("/bpmResult");
      return;
    }

    try {
      const outcome = await requestPermissionAndListen();

      if (outcome.status === "cancelled") {
        return;
      }

      if (outcome.status === "empty") {
        Alert.alert(
          t("noMusicTitle"),
          t("noMusicBody")
        );
        return;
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
        t("analysisFallback")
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
