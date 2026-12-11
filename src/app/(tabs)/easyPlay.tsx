
import { EasyPagePage } from "@/components/easyPlay/EasyPagePage";
import { Screen } from "@/components/others/Screen";
import { router } from "expo-router";
import { useState } from "react";

export default function EasyPlay() {
    const [isKeyboardSelected, setIsKeyboardSelected] = useState(true);
    const [originalKey, setOriginalKey] = useState("C");

    const switchInstrument = () => {
        setIsKeyboardSelected((selected) => !selected);
    }

    const goToRoutes = (detectedKey: string) => {
        router.push({
            pathname: '/(tabs)/routey',
            params: { detectedKey },
        });
    }

    return (
        <Screen>
            <EasyPagePage
                isKeyboardSelected={isKeyboardSelected}
                setIsKeyboardSelected={setIsKeyboardSelected}
                switchInstrument={switchInstrument}
                originalKey={originalKey}
                setOriginalKey={setOriginalKey}
                onChangeDetectedKey={setOriginalKey}
                goToRoutes={goToRoutes}
            />
        </Screen>
    )
}