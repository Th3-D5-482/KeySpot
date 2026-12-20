
import { EasyPagePage } from "@/components/easyPlay/EasyPagePage";
import { Screen } from "@/components/others/Screen";
import { router, useFocusEffect, useLocalSearchParams } from "expo-router";
import { useCallback, useState } from "react";

export default function EasyPlay() {
    const [originalKey, setOriginalKey] = useState("C");
    const params = useLocalSearchParams<{ instrument?: string }>();
    const [isKeyboard, setIsKeyboard] = useState(params.instrument === "keyboard");

    useFocusEffect(
        useCallback(() => {
            setIsKeyboard(params.instrument === "keyboard");
        }, [params.instrument])
    );

    const goToRoutes = (detectedKey: string, isKeyboard: boolean) => {
        router.push({
            pathname: '/(tabs)/routey',
            params: { detectedKey, instrument: isKeyboard ? "keyboard" : "guitar" },
        });
    }

    return (
        <Screen>
            <EasyPagePage
                originalKey={originalKey}
                setOriginalKey={setOriginalKey}
                onChangeDetectedKey={setOriginalKey}
                isKeyboard={isKeyboard}
                onInstrumentChange={setIsKeyboard}
                goToRoutes={goToRoutes}
            />
        </Screen>
    )
}