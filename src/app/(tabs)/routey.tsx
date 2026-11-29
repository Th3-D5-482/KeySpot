
import { Screen } from "@/components/others/Screen";
import { BestRoutey } from "@/components/routey/BestRoutey";
import { useBackFunction } from "@/hooks/useBackFunction";
import { useState } from "react";

export default function Routey() {
  const [isKeyboard, setIsKeyboard] = useState(true)
  const [isGuitar, setIsGuitar] = useState(false)
  const [keyboardRoute1, setKeyboardRoute1] = useState(true);
  const [keyboardRoute2, setKeyboardRoute2] = useState(false);
  const [keyboardRoute3, setKeyboardRoute3] = useState(false);
  const [keyboardRoute4, setKeyboardRoute4] = useState(false);
  const [keyboardRoute5, setKeyboardRoute5] = useState(false);

  const selectInstrument = () => {
    setIsKeyboard(!isKeyboard)
    setIsGuitar(!isGuitar)
  }
  const backFunction = useBackFunction()

  const funKeyboardRoute1 = () => {
    setKeyboardRoute1(true)
    setKeyboardRoute2(false)
    setKeyboardRoute3(false)
    setKeyboardRoute4(false)
    setKeyboardRoute5(false)
  };
  const funKeyboardRoute2 = () => {
    setKeyboardRoute1(false)
    setKeyboardRoute2(true)
    setKeyboardRoute3(false)
    setKeyboardRoute4(false)
    setKeyboardRoute5(false)
  };
  const funKeyboardRoute3 = () => {
    setKeyboardRoute1(false)
    setKeyboardRoute2(false)
    setKeyboardRoute3(true)
    setKeyboardRoute4(false)
    setKeyboardRoute5(false)
  };
  const funKeyboardRoute4 = () => {
    setKeyboardRoute1(false)
    setKeyboardRoute2(false)
    setKeyboardRoute3(false)
    setKeyboardRoute4(true)
    setKeyboardRoute5(false)
  };
  const funKeyboardRoute5 = () => {
    setKeyboardRoute1(false)
    setKeyboardRoute2(false)
    setKeyboardRoute3(false)
    setKeyboardRoute4(false)
    setKeyboardRoute5(true)
  };

  return (
    <Screen>
      <BestRoutey isGuitar={isGuitar} isKeyboard={isKeyboard} selectInstrument={selectInstrument} backFunction={backFunction} funKeyboardRoute1={funKeyboardRoute1}
        funKeyboardRoute2={funKeyboardRoute2} funKeyboardRoute3={funKeyboardRoute3} funKeyboardRoute4={funKeyboardRoute4} funKeyboardRoute5={funKeyboardRoute5}
        keyboardRoute1={keyboardRoute1} keyboardRoute2={keyboardRoute2} keyboardRoute3={keyboardRoute3} keyboardRoute4={keyboardRoute4} keyboardRoute5={keyboardRoute5} />
    </Screen>

  )
}