import { NOTE_NAMES } from '@/components/features/detection/constants';
import { Header } from '@/components/others/Header';
import { useTranslation } from '@/i18n';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { ChordsDropDown } from '../common/ChordsDropDown';
import { InstrumentType } from '../common/InstrumentType';

type EasyPagePageProps = {
  originalKey?: string;
  setOriginalKey?: (value: string) => void;
  musicalKeys?: string[];
  onChangeDetectedKey?: (value: string) => void;
  isKeyboard?: boolean;
  onInstrumentChange?: (isKeyboard: boolean) => void;
  goToRoutes?: (originalKey: string, isKeyboard: boolean) => void;
};

export const EasyPagePage = ({
  originalKey: originalKeyProp,
  setOriginalKey: setOriginalKeyProp,
  musicalKeys = NOTE_NAMES,
  onChangeDetectedKey,
  isKeyboard = true,
  onInstrumentChange,
  goToRoutes,
}: EasyPagePageProps) => {
  const { t } = useTranslation();
  const [internalOriginalKey, setInternalOriginalKey] = useState('C');

  const originalKey =
    originalKeyProp && musicalKeys.includes(originalKeyProp)
      ? originalKeyProp
      : internalOriginalKey;

  const changeOriginalKey = (key: string) => {
    if (setOriginalKeyProp) {
      setOriginalKeyProp(key);
    } else {
      setInternalOriginalKey(key);
    }

    onChangeDetectedKey?.(key);
  };

  return (
    <View className="flex-1 bg-[#0b0f14]">
      <Header title="Easy Play" showBackButton={false} />

      <ScrollView
        className="flex-1"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ flexGrow: 1, paddingBottom: 28 }}
      >
        <View className="flex-1 pt-5">
          <View className="rounded-[28px] border border-[#252d38] bg-[#121820] p-5">
            <View className="items-center pb-8 pt-3">
              <View className="h-[72px] w-[72px] items-center justify-center rounded-[24px] border border-[#20523d] bg-[#10291f]">
                <MaterialCommunityIcons
                  name="music-clef-treble"
                  size={36}
                  color="#36d995"
                />
              </View>

              <Text className="mt-5 text-xs font-bold tracking-[2px] text-[#36d995]">
                SMART KEY ROUTING
              </Text>

              <Text className="mt-2 text-center text-[26px] font-bold leading-8 text-white">
                Find Your Best Route
              </Text>

              <Text className="mt-2 px-2 text-center text-sm leading-6 text-[#929eae]">
                Discover easier keys to play your favourite songs on your
                instrument.
              </Text>
            </View>

            <View className="mb-7">
              <View className="mb-3 flex-row items-center justify-between">
                <Text className="text-xs font-bold tracking-[1.5px] text-[#a0a9b7]">
                  SONG INFORMATION
                </Text>

                <View className="flex-row items-center gap-2">
                  <View className="h-1.5 w-1.5 rounded-full bg-[#36d995]" />
                  <Text className="text-xs font-semibold text-[#36d995]">
                    DETECTED
                  </Text>
                </View>
              </View>

              <ChordsDropDown
                originalKey={originalKey}
                setOriginalKey={changeOriginalKey}
                musicalKeys={musicalKeys}
                title="Select Best Route Key"
              />
            </View>

            <InstrumentType
              isKeyboard={isKeyboard}
              onInstrumentChange={onInstrumentChange}
            />

            <Pressable
              onPress={() => goToRoutes?.(originalKey, isKeyboard)}
              accessibilityRole="button"
              className="mt-1 h-[58px] flex-row items-center justify-center rounded-2xl bg-[#36d995] active:opacity-80"
            >
              <Text className="text-base font-bold text-[#07150f]">
                Find Best Route
              </Text>
              <MaterialCommunityIcons
                name="arrow-right"
                size={21}
                color="#07150f"
                style={{ marginLeft: 9 }}
              />
            </Pressable>
          </View>
        </View>
      </ScrollView>
    </View>
  );
};