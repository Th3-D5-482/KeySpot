
import { Screen } from "@/components/others/Screen";
import { BestRoutey } from "@/components/routey/BestRoutey";
import { useBackFunction } from "@/hooks/useBackFunction";
import { useState } from "react";

export default function Routey() {
  const [isKeyboard,setIsKeyboard] = useState(true)
  const [isGuitar, setIsGuitar] = useState(false)

  const selectInstrument = () => {
    setIsKeyboard(!isKeyboard)
    setIsGuitar(!isGuitar)
  }
  const backFunction = useBackFunction()

  return (
    <Screen>
      <BestRoutey isGuitar ={isGuitar} isKeyboard ={isKeyboard} selectInstrument={selectInstrument} backFunction={backFunction}/>
    </Screen>

  )
}