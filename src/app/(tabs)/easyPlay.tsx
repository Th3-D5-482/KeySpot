
import { EasyPagePage } from "@/components/easyPlay/EasyPagePage";
import { Screen } from "@/components/others/Screen";
import { useState } from "react";

export default function easyPlay() {
    const [isKeyboardSelected, setIsKeyboardSelected] = useState(true);
    const switchInstrument =() => {
        setIsKeyboardSelected(!isKeyboardSelected);
    }
    return (
        <Screen>
            <EasyPagePage isKeyboardSelected={isKeyboardSelected} setIsKeyboardSelected={setIsKeyboardSelected}  switchInstrument={switchInstrument}/>
        </Screen>
    )
}