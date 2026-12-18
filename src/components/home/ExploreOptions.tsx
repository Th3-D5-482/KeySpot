
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { Pressable, Text, View } from "react-native";

type ExploreOptionsProps = {
  title: string;
  description: string;
  icon: keyof typeof MaterialCommunityIcons.glyphMap;
  showDetails: boolean;
  onPress: () => void;
};

export const ExploreOptions = ({
  title,
  description,
  icon,
  showDetails,
  onPress,
}: ExploreOptionsProps) => {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${title}. ${description}`}
      className="flex-1 min-h-[158px] bg-[#151922] border border-[#252D3A] rounded-[20px] p-4 active:opacity-70"
    >

      {/* ICON + ARROW */}
      <View className="flex-row items-center justify-between">

        <View className="w-11 h-11 rounded-[14px] bg-[#34D399]/10 items-center justify-center">
          <MaterialCommunityIcons
            name={icon}
            size={22}
            color="#34D399"
          />
        </View>

        <MaterialCommunityIcons
          name="arrow-right"
          size={17}
          color="#64748B"
        />

      </View>

      {showDetails && (
        <View className="mt-5">

          <Text className="text-[#F8FAFC] text-[14px] font-bold tracking-tight">
            {title}
          </Text>

          <Text className="text-[#8491A5] text-[11px] leading-[17px] mt-2">
            {description}
          </Text>

        </View>
      )}

    </Pressable>
  );
};
