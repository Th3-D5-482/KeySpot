import { Text, View } from "react-native";

import { useTranslation } from "@/i18n";
import { NOTE_NAMES } from "../features/detection/constants";
import { getDiatonicChords } from "../features/detection/keys";

type RelativeChordsProps = {
  title: string;
  subtitle: string;
  rootKey: string;
  capoLabel?: string;
};

export const RelativeChords = ({
  title,
  subtitle,
  rootKey,
  capoLabel,
}: RelativeChordsProps) => {
  const { t } = useTranslation();
  const keyIndex = NOTE_NAMES.indexOf(rootKey);
  const chords =
    keyIndex === -1
      ? []
      : getDiatonicChords(keyIndex, "Major");

  return (
    <View className="flex-1 self-stretch rounded-[22px] border border-[#252D3A] bg-[#151922] px-3 py-4">
      <View className="mb-3 min-h-[80px]">
        <Text
          className="leading-5 text-[14px] font-extrabold tracking-tight text-white"
          numberOfLines={1}
        >
          {title}
        </Text>
        <View className="mt-2 h-6 justify-center">
          <View className="self-start max-w-full rounded-md border border-[#285B4B] bg-[#14251F] px-2 py-1">
            <Text
              className="text-[9px] font-extrabold uppercase tracking-[1.5px] text-[#34D399]"
              numberOfLines={1}
            >
              {subtitle}
            </Text>
          </View>
        </View>
        <View className="mt-3 h-7 justify-center">
          {capoLabel && (
            <View className="self-start max-w-full rounded-lg border border-[#6B5525] bg-[#2D291C] px-2.5 py-1">
              <Text
                className="text-[11px] font-extrabold tracking-[0.5px] text-[#FBBF24]"
                numberOfLines={1}
              >
                {capoLabel}
              </Text>
            </View>
          )}
        </View>
      </View>

      <View className="mb-3 h-px bg-[#252D3A]" />

      <View className="gap-2">
        {chords.map((item) => (
          <View
            key={item.degree}
            className="h-[52px] flex-row items-center rounded-xl border border-[#252D3A] bg-[#202632] px-2.5"
          >
            <View className="w-8">
              <Text className="text-[11px] font-bold text-[#8491A5]">
                {item.degree}
              </Text>
            </View>
            <Text
              className="flex-1 text-center text-[15px] font-extrabold text-white"
              numberOfLines={1}
            >
              {item.label}
            </Text>
          </View>
        ))}
      </View>

      {chords.length === 0 && (
        <Text className="py-4 text-center text-[11px] text-[#8491A5]">
          {t("noChordsAvailable")}
        </Text>
      )}
    </View>
  );
};
