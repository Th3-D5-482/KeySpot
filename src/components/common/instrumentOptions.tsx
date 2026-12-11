import { MaterialCommunityIcons } from '@expo/vector-icons';
import type { ComponentProps } from 'react';
import type { ViewStyle } from 'react-native';
import { Pressable, Text, View } from 'react-native';

type InstrumentOptionsProps = {
  instrumentName: string;
  instrumentDescription: string;
  iconName: ComponentProps<typeof MaterialCommunityIcons>['name'];
  isSelected: boolean;
  switchInstrument: () => void;
  style?: ViewStyle;
};

export const InstrumentOptions = ({
  instrumentName,
  instrumentDescription,
  iconName,
  isSelected,
  switchInstrument,
  style,
}: InstrumentOptionsProps) => (
  <Pressable
    onPress={switchInstrument}
    accessibilityRole="radio"
    accessibilityState={{ selected: isSelected }}
    className={`h-[132px] flex-1 items-center justify-center rounded-2xl border px-3 ${
      isSelected
        ? 'border-[#36d995] bg-[#112a21]'
        : 'border-[#2a323e] bg-[#171e27]'
    }`}
    style={style}
  >
    <MaterialCommunityIcons
      name={iconName}
      color={isSelected ? '#36d995' : '#8490a0'}
      size={32}
    />
    <View className="mt-3 items-center">
      <Text className="text-base font-bold text-white">{instrumentName}</Text>
      <Text className="mt-0.5 text-center text-xs font-medium text-[#929eae]">
        {instrumentDescription}
      </Text>
    </View>
  </Pressable>
);