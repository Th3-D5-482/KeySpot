
import { Text, View } from "react-native";
import { useTranslation } from "@/i18n";

export const Footer = () => {
  const { t } = useTranslation();

  return (
    <View className="items-center justify-center mt-7 pb-6">

      <Text className="text-[#8491A5] text-[10px] font-semibold tracking-[2.2px]">
        {t("hear")}
        <Text className="text-[#34D399]">  •  </Text>
        {t("know")}
        <Text className="text-[#34D399]">  •  </Text>
        {t("tagPlay")}
      </Text>

    </View>
  );
};
