
import { Screen } from "@/components/others/Screen";
import { BestRoutey } from "@/components/routey/BestRoutey";
import { useBackFunction } from "@/hooks/useBackFunction";
import { useLocalSearchParams } from "expo-router";
import { useState } from "react";

export default function Routey() {
  const params = useLocalSearchParams<{ detectedKey?: string }>();
  const [isKeyboard, setIsKeyboard] = useState(true);
  const [selectedRoute, setSelectedRoute] = useState(1);

  const backFunction = useBackFunction();

  const selectInstrument = () => {
    setIsKeyboard((prev) => !prev);
    setSelectedRoute(1);
  };

  return (
    <Screen>
      <BestRoutey
        detectedKey={params.detectedKey}
        isKeyboard={isKeyboard}
        isGuitar={!isKeyboard}
        selectInstrument={selectInstrument}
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
