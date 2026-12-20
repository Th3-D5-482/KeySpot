import { useTranslation } from '@/i18n';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useState } from 'react';
import { Text, View, useWindowDimensions } from 'react-native';
import { InstrumentOptions } from './instrumentOptions';

type InstrumentTypeProps = {
  isKeyboard?: boolean;
  onInstrumentChange?: (isKeyboard: boolean) => void;
};

export const InstrumentType = ({
  isKeyboard: isKeyboardProp,
  onInstrumentChange,
}: InstrumentTypeProps) => {
  const { t } = useTranslation();
  const { width } = useWindowDimensions();
  const optionWidth = Math.min((width - 40 - 20 - 12) / 2, 220);
  const [internalIsKeyboard, setInternalIsKeyboard] = useState(false);
  const isKeyboard = isKeyboardProp ?? internalIsKeyboard;

  const switchInstrument = (selectedIsKeyboard: boolean) => {
    if (isKeyboardProp === undefined) {
      setInternalIsKeyboard(selectedIsKeyboard);
    }
    onInstrumentChange?.(selectedIsKeyboard);
  };

  return (
    <View className="mb-6">
      <View className="flex-row items-center justify-between">
        <Text className="text-xs font-bold tracking-[1.5px] text-[#a0a9b7]">
          {t('chooseYourInstrument')}
        </Text>
        <MaterialCommunityIcons
          name="tune-variant"
          color="#758092"
          size={19}
        />
      </View>

      <View className="mt-4 flex-row gap-3">
        <InstrumentOptions
          instrumentName={t('guitar')}
          instrumentDescription={t('guitarInstrumentDescription')}
          iconName="guitar-acoustic"
          isSelected={!isKeyboard}
          switchInstrument={() => switchInstrument(false)}
          style={{ width: optionWidth }}
        />
        <InstrumentOptions
          instrumentName={t('keyboard')}
          instrumentDescription={t('keyboardInstrumentDescription')}
          iconName="piano"
          isSelected={isKeyboard}
          switchInstrument={() => switchInstrument(true)}
          style={{ width: optionWidth }}
        />
      </View>
    </View>
  );
};