
import { EasyPagePage } from "@/components/easyPlay/EasyPagePage";
import { Screen } from "@/components/others/Screen";
import { router } from "expo-router";
import { useState } from "react";

export default function EasyPlay() {
    const [originalKey, setOriginalKey] = useState("C");

    const goToRoutes = (detectedKey: string) => {
        router.push({
            pathname: '/(tabs)/routey',
            params: { detectedKey },
        });
    }

    return (
        <Screen>
            <EasyPagePage
                originalKey={originalKey}
                setOriginalKey={setOriginalKey}
                onChangeDetectedKey={setOriginalKey}
                goToRoutes={goToRoutes}
            />
        </Screen>
    )
}