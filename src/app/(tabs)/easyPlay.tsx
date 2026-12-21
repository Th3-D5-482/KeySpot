
import { EasyPagePage } from "@/components/easyPlay/EasyPagePage";
import { useInstrumentPreference } from "@/components/common/InstrumentPreference";
import { Screen } from "@/components/others/Screen";
import { router } from "expo-router";
import { useState } from "react";
import { ActivityIndicator, View } from "react-native";

export default function EasyPlay() {
    const [originalKey, setOriginalKey] = useState("C");
    const { isKeyboard, isLoaded, setIsKeyboard } = useInstrumentPreference();

    const goToRoutes = (detectedKey: string) => {
        router.push({
            pathname: '/(tabs)/routey',
            params: { detectedKey },
        });
    }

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