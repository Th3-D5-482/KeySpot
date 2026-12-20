import { useTranslation } from "@/i18n";
import { Text, View } from "react-native";
import { RelativeChords } from "./RelativeChords";

type GuitarOption = {
  shapeKey: string;
  fret: number;
};

type ChordsCompareProps = {
  selectedGuitarOption: GuitarOption | null;
  originalKey?: string;
  targetKey?: string;
  capoLabel?: string;
  relativeLabel?: string;
  comparisonDescription?: string;
  sourceSubtitle?: string;
};

export const ChordsCompare = ({
  selectedGuitarOption,
  originalKey,
  targetKey,
  capoLabel,
  relativeLabel,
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
          {capoLabel
            ? t("useCapoHelp")
            : (comparisonDescription ??
              (selectedGuitarOption
                ? t("compareChordShapes", {
                    key: selectedGuitarOption.shapeKey,
                  })
                : t("selectCapoToCompare")))}
        </Text>
      </View>

      <View className="flex-row items-stretch gap-3">
        <RelativeChords
          title={t("keyOf", {
            key:
              selectedGuitarOption?.shapeKey ??
              originalKey ??
              t("notAvailable"),
          })}
          subtitle={
            sourceSubtitle ??
            (selectedGuitarOption ? t("guitarShape") : t("original"))
          }
          rootKey={selectedGuitarOption?.shapeKey ?? originalKey ?? ""}
          capoLabel={relativeLabel ?? capoLabel}
        />
        <RelativeChords
          title={t("keyOf", { key: targetKey ?? t("notAvailable") })}
          subtitle={t("target")}
          rootKey={targetKey ?? ""}
        />
      </View>
    </View>
  );
};
