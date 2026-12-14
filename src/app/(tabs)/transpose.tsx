import { NOTE_NAMES } from "@/components/features/detection/constants";
import { Screen } from "@/components/others/Screen";
import { TransposePlaceholder } from "@/components/transpose/TransposePlaceholder";
import { useBackFunction } from "@/hooks/useBackFunction";
import {
  useFocusEffect,
  useIsFocused,
  useLocalSearchParams,
  useRouter,
} from "expo-router";
import { useCallback, useMemo, useState } from "react";
import { BackHandler } from "react-native";

export default function Transpose() {
  const router = useRouter();
  const isFocused = useIsFocused();

  const {
    originalKey: originalKeyParam,
    returnTo,
    detectedKey,
    mode,
    confidence,
    alternative,
    chords,
    progression,
    diatonic,
  } = useLocalSearchParams();

  const routeOriginalKey = Array.isArray(originalKeyParam)
    ? originalKeyParam[0]
    : originalKeyParam;
  const routeDetectedKey = Array.isArray(detectedKey)
    ? detectedKey[0]
    : detectedKey;
  const initialOriginalKey =
    routeOriginalKey && NOTE_NAMES.includes(routeOriginalKey)
      ? routeOriginalKey
      : "C";
  const initialTargetKey =
    routeDetectedKey && NOTE_NAMES.includes(routeDetectedKey)
      ? routeDetectedKey
      : "A";

  const [originalKey, setOriginalKey] = useState(initialOriginalKey);
  const [targetKey, setTargetKey] = useState(initialTargetKey);

  const showBackButton = isFocused && returnTo === "result";

  useFocusEffect(
    useCallback(() => {
      if (routeDetectedKey && NOTE_NAMES.includes(routeDetectedKey)) {
        setTargetKey(routeDetectedKey);
      }
    }, [routeDetectedKey])
  );

  const resultParams = useMemo(
    () => ({
      detectedKey,
      mode,
      confidence,
      alternative,
      chords,
      progression,
      diatonic,
    }),
    [detectedKey, mode, confidence, alternative, chords, progression, diatonic]
  );

  useFocusEffect(
    useCallback(() => {
      if (returnTo !== "result") return;

      return () => router.setParams({ returnTo: undefined });
    }, [returnTo, router])
  );

  const navigateBack = useCallback(() => {
    if (showBackButton) {
      router.replace({
        pathname: "/result",
        params: resultParams,
      });
    } else if (router.canGoBack()) {
      router.back();
    } else {
      router.replace("/home");
    }
  }, [showBackButton, router, resultParams]);

  const backFunction = useBackFunction(navigateBack);

  useFocusEffect(
    useCallback(() => {
      if (!showBackButton) return;

      const subscription = BackHandler.addEventListener(
        "hardwareBackPress",
        () => {
          backFunction();
          return true;
        }
      );

      return () => subscription.remove();
    }, [showBackButton, backFunction])
  );

  const onCalculate = useCallback(() => {
    router.push({
      pathname: "/outcome",
      params: {
        originalKey,
        targetKey,
        returnTo: "transpose",
      },
    });
  }, [router, originalKey, targetKey]);

  return (
    <Screen>
      <TransposePlaceholder
        originalKey={originalKey}
        setOriginalKey={setOriginalKey}
        targetKey={targetKey}
        setTargetKey={setTargetKey}
        isTargetKeyLocked={returnTo === "result"}
        musicalKeys={NOTE_NAMES}
        showBackButton={showBackButton}
        onBackFunction={backFunction}
        onCalculate={onCalculate}
      />
    </Screen>
  );
}