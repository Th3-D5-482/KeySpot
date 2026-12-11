import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useState } from 'react';
import { Text, View, useWindowDimensions } from 'react-native';
import { InstrumentOptions } from './instrumentOptions';

export const InstrumentType = () => {
  const { width } = useWindowDimensions();
  const optionWidth = Math.min((width - 40 - 20 - 12) / 2, 220);
  const [isKeyboard, setIsKeyboard] = useState(true)
  const [isGuitar, setIsGuitar] = useState(false)

  const funKeyboard = () => {
    setIsKeyboard(true);
    setIsGuitar(false);
  }

  const funGuitar = () => {
    setIsGuitar (true)
    setIsKeyboard(false)
  }

  return (
    <View className="mb-6">
      <View className="flex-row items-center justify-between">
        <Text className="text-xs font-bold tracking-[1.5px] text-[#a0a9b7]">
          CHOOSE YOUR INSTRUMENT
        </Text>
        <MaterialCommunityIcons
          name="tune-variant"
          color="#758092"
          size={19}
        />
      </View>

      <View className="mt-4 flex-row gap-3">
        <InstrumentOptions
          instrumentName="Keyboard"
          instrumentDescription="Piano & Keys"
          iconName="piano"
          isSelected={isKeyboard}
          switchInstrument={funKeyboard}
          style={{ width: optionWidth }}
        />
        <InstrumentOptions
          instrumentName="Guitar"
          instrumentDescription="Capo Suggestions"
          iconName="guitar-acoustic"
          isSelected={isGuitar}
          switchInstrument={funGuitar}
          style={{ width: optionWidth }}
        />
      </View>
    </View>
  );
};