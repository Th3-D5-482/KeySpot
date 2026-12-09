
import { useLocalSearchParams, useRouter } from "expo-router";

import { parseResultParams } from "@/components/features/detection";
import { Screen } from "@/components/others/Screen";
import { ResultContent } from "@/components/result/ResultContent";
import { useCallback } from "react";

export default function Result() {
  const router = useRouter();
  const params = useLocalSearchParams();

  const {
    detectedKey,
    detectedMode,
    confidenceValue,
    detectedChords,
    diatonicChords,
  } = parseResultParams(params);

  const backFunction = useCallback(() => {
    router.replace("/home");
  }, [router]);

  const handleDetectAnother = () => {
    router.replace("/home");
  };

  const handleRoutey = () => {
    router.push({
      pathname: "/(tabs)/routey",
      params: { ...params, returnTo: "result" },
    });
  }

  const goToTranspose = () => {
    router.push({
      pathname: "/(tabs)/transpose",
      params: { ...params, returnTo: "result" },
    });
  }


  return (
    <Screen>
      <ResultContent
        detectedKey={detectedKey}
        detectedMode={detectedMode}
        confidenceValue={confidenceValue}
        diatonicChords={diatonicChords}
        detectedChords={detectedChords}
        onDetectAnother={handleDetectAnother}
        onRoutey={handleRoutey}
        onBack={backFunction}
        onTranspose={goToTranspose}
      />
    </Screen>
  );
}
