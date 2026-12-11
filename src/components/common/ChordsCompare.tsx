import { useTranslation } from "@/i18n";
import { Text, View } from "react-native";
import { RelativeChords } from "../result/RelativeChords";

type GuitarOption = {
  shapeKey: string;
  fret: number;
};

type ChordsCompareProps = {
  selectedGuitarOption: GuitarOption | null;
  originalKey?: string;
  targetKey?: string;
  capoLabel?: string;
  forwardSemitones?: number | null;
  reverseSemitones?: number | null;
  comparisonDescription?: string;
  sourceSubtitle?: string;
};

export const ChordsCompare = ({
  selectedGuitarOption,
  originalKey,
  targetKey,
  capoLabel,
  forwardSemitones,
  reverseSemitones,
  comparisonDescription,
  sourceSubtitle,
}: ChordsCompareProps) => {
  const { t } = useTranslation();

  return (
    <View className="mt-8">
      <View className="mb-5">
        <Text className="text-[22px] font-extrabold tracking-tight text-white">
          {t("relativeChords")}
        </Text>
        <Text className="mt-1.5 text-[13px] leading-5 text-[#8491A5]">
          {comparisonDescription ??
            (selectedGuitarOption
              ? t("compareChordShapes", {
                  key: selectedGuitarOption.shapeKey,
                })
              : t("selectCapoToCompare"))}
        </Text>
      </View>

      <View className="flex-row gap-3">
        <RelativeChords
          title={t("keyOf", {
            key: selectedGuitarOption?.shapeKey ?? originalKey ?? "N/A",
          })}
          subtitle={
            sourceSubtitle ??
            (selectedGuitarOption ? t("guitarShape") : t("original"))
          }
          rootKey={selectedGuitarOption?.shapeKey ?? originalKey ?? ""}
        />
        <RelativeChords
          title={t("keyOf", { key: targetKey ?? "N/A" })}
          subtitle={
            capoLabel
              ? t("targetWithCapo", { capo: capoLabel })
              : t("target")
          }
          rootKey={targetKey ?? ""}
          forwardSemitones={forwardSemitones}
          reverseSemitones={reverseSemitones}
        />
      </View>
    </View>
  );
};