
import { EasyPagePage } from "@/components/easyPlay/EasyPagePage";
import { Screen } from "@/components/others/Screen";
import { router } from "expo-router";
import { useState } from "react";

export default function EasyPlay() {
    const [isKeyboardSelected, setIsKeyboardSelected] = useState(true);
    const switchInstrument =() => {
        setIsKeyboardSelected(!isKeyboardSelected);
    }

    const goToRoutes = () => {
        router.push('/(tabs)/routey');
    }

    return (
        <Screen>
            <EasyPagePage isKeyboardSelected={isKeyboardSelected} setIsKeyboardSelected={setIsKeyboardSelected}  switchInstrument={switchInstrument} goToRoutes={goToRoutes}/>
        </Screen>
    )
}