
import { BPMNTS } from "@/components/bpmResult/BPMNTS";
import { Screen } from "@/components/others/Screen";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useCallback } from "react";

const getParamValue = (value?: string | string[]) =>
    Array.isArray(value) ? value[0] : value;

const getPercentage = (value?: string | string[]) => {
    const percentage = Number(getParamValue(value));
    return Number.isFinite(percentage)
        ? Math.max(0, Math.min(100, Math.round(percentage)))
        : 0;
};

export default function BPMResult() {
    const router = useRouter();
    const params = useLocalSearchParams<{
        bpm?: string;
        timeSignature?: string;
        tempoConfidence?: string;
        meterConfidence?: string;
    }>();

    const backFunction = useCallback(() => {
        router.replace("/home");
    }, [router]);

    const bpmValue = Number(getParamValue(params.bpm));
    const bpm = Number.isFinite(bpmValue) && bpmValue > 0
        ? String(Math.round(bpmValue))
        : "—";
    const timeSignature = getParamValue(params.timeSignature) || "4/4";

    const goToHome = useCallback(() => {
        router.replace("/home");
    }, [router]);

    const goToKeyDetection = useCallback(() => {
        router.replace({ pathname: "/home", params: { detector: "key" } });
    }, [router]);

    return (
        <Screen>
            <BPMNTS
                onBack={backFunction}
                goToHome={goToHome}
                onFindKey={goToKeyDetection}
                bpm={bpm}
                timeSignature={timeSignature}
                tempoConfidence={getPercentage(params.tempoConfidence)}
                meterConfidence={getPercentage(params.meterConfidence)}
            />
        </Screen>
    )
}
