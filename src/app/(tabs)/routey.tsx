
import { Screen } from "@/components/others/Screen";
import { BestRoutey } from "@/components/routey/BestRoutey";
import { useInstrumentPreference } from "@/components/common/InstrumentPreference";
import {
  useFocusEffect,
  useLocalSearchParams,
  useRouter,
} from "expo-router";
import { useCallback, useState } from "react";
import { ActivityIndicator, View } from "react-native";

export default function Routey() {
  const router = useRouter();
  const params = useLocalSearchParams<{
    detectedKey?: string;
    returnTo?: string;
    mode?: string;
    confidence?: string;
    alternative?: string;
    chords?: string;
    progression?: string;
    diatonic?: string;
  }>();
  const { isKeyboard, isLoaded, setIsKeyboard } = useInstrumentPreference();
  const [selectedRoute, setSelectedRoute] = useState(1);

  const backToResult = useCallback(() => {
    router.replace({
      pathname: "/(tabs)/result",
      params: {
        detectedKey: params.detectedKey,
        mode: params.mode,
        confidence: params.confidence,
        alternative: params.alternative,
        chords: params.chords,
        progression: params.progression,
        diatonic: params.diatonic,
      },
    });
  }, [
    router,
    params.detectedKey,
    params.mode,
    params.confidence,
    params.alternative,
    params.chords,
    params.progression,
    params.diatonic,
  ]);
  const backFunction = useCallback(
    () =>
      params.returnTo === "result"
        ? backToResult()
        : router.replace({
            pathname: "/(tabs)/easyPlay",
          }),
    [backToResult, params.returnTo, router]
  );
  const selectInstrument = (selectedIsKeyboard: boolean) => {
    if (selectedIsKeyboard !== isKeyboard) {
      setSelectedRoute(1);
    }
    setIsKeyboard(selectedIsKeyboard);
  };

  useFocusEffect(
    useCallback(() => {
      setSelectedRoute(1);
    }, [])
  );

  useFocusEffect(
    useCallback(() => {
      if (params.returnTo !== "result") return;

      return () => router.setParams({ returnTo: undefined });
    }, [params.returnTo, router])
  );

  if (!isLoaded) {
    return (
      <Screen>
        <View className="flex-1 items-center justify-center">
          <ActivityIndicator color="#36d995" />
        </View>
      </Screen>
    );
  }

  return (
    <Screen>
      <BestRoutey
        detectedKey={params.detectedKey}
        isKeyDetected={params.returnTo === "result"}
        isKeyboard={isKeyboard}
        isGuitar={!isKeyboard}
        onInstrumentChange={selectInstrument}
        backFunction={backFunction}

        funKeyboardNGuitarRoute1={() => setSelectedRoute(1)}
        funKeyboardNGuitarRoute2={() => setSelectedRoute(2)}
        funKeyboardNGuitarRoute3={() => setSelectedRoute(3)}
        funKeyboardNGuitarRoute4={() => setSelectedRoute(4)}
        funKeyboardNGuitarRoute5={() => setSelectedRoute(5)}

        keyboardNGuitarRoute1={selectedRoute === 1}
        keyboardNGuitarRoute2={selectedRoute === 2}
        keyboardNGuitarRoute3={selectedRoute === 3}
        keyboardNGuitarRoute4={selectedRoute === 4}
        keyboardNGuitarRoute5={selectedRoute === 5}
      />
    </Screen>
  );
}
