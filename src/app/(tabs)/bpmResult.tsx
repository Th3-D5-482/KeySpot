
import { BPMNTS } from "@/components/bpmResult/BPMNTS";
import { Screen } from "@/components/others/Screen";
import { useRouter } from "expo-router";
import { useCallback } from "react";

export default function BPMResult() {
    const router = useRouter();

    const backFunction = useCallback(() => {
        router.replace("/home");
    }, [router]);

    const goToHome = () => {
        router.push('/(tabs)/home')
    }

    return (
        <Screen>
            <BPMNTS onBack={backFunction} goToHome={goToHome} />
        </Screen>
    )
}