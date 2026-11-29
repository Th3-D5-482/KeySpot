
import { Header } from '@/components/others/Header'
import { useTranslation } from '@/i18n'
import { Ionicons } from '@expo/vector-icons'
import { Pressable, ScrollView, Text, View } from 'react-native'
import { Footer } from '../others/Footer'
import { InstrumentRoute } from './InstrumentRoute'
import { InstrumentType } from './InstrumentType'

type BestRouteyProps = {
  isKeyboard?: boolean
  isGuitar?: boolean
  selectInstrument?: () => void
  backFunction?: () => void
  isKeboardRoute?: boolean
  funKeyboardNGuitarRoute1?: () => void
  funKeyboardNGuitarRoute2?: () => void
  funKeyboardNGuitarRoute3?: () => void
  funKeyboardNGuitarRoute4?: () => void
  funKeyboardNGuitarRoute5?: () => void
  keyboardNGuitarRoute1?: boolean
  keyboardNGuitarRoute2?: boolean
  keyboardNGuitarRoute3?: boolean
  keyboardNGuitarRoute4?: boolean
  keyboardNGuitarRoute5?: boolean
}

export const BestRoutey = ({
  isKeyboard,
  isGuitar,
  selectInstrument,
  backFunction,
  funKeyboardNGuitarRoute1,
  funKeyboardNGuitarRoute2,
  funKeyboardNGuitarRoute3,
  funKeyboardNGuitarRoute4,
  funKeyboardNGuitarRoute5,
  keyboardNGuitarRoute1,
  keyboardNGuitarRoute2,
  keyboardNGuitarRoute3,
  keyboardNGuitarRoute4,
  keyboardNGuitarRoute5,
}: BestRouteyProps) => {
  const { t } = useTranslation()

  return (
    <View className="flex-1 bg-[#0B0D12]">
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 24 }}
      >

        <Header
          title={t("playYourWay")}
          showBackButton={true}
          onBackFunction={backFunction}
        />

        {/* INTRO */}
        <View className="mt-8 gap-2">
          <View className="flex-row items-center gap-2">
            <View className="w-1 h-4 bg-[#34D399] rounded-full" />
            <Text className="text-[#34D399] text-xs font-bold tracking-[2px]">
              {t("routeFinder")}
            </Text>
          </View>

          <Text className="text-white text-[32px] font-extrabold leading-[38px]">
            {t("reachDetectedKey")}
          </Text>

          <Text className="text-[#8491A5] text-[15px] leading-6">
            {t("chooseInstrument")}
          </Text>
        </View>

        {/* DETECTED KEY CARD */}
        <View className="mt-7 border border-[#285B4B] rounded-[24px] bg-[#12231E] px-5 py-5">

          <View className="flex-row items-center justify-between">

            <View className="flex-row items-center gap-3">
              <View className="w-12 h-12 rounded-2xl bg-[#1A3B30] items-center justify-center">
                <Ionicons
                  name="musical-note"
                  size={24}
                  color="#34D399"
                />
              </View>

              <View className="gap-1">
                <Text className="text-[#A7B5C8] text-xs font-bold tracking-[1px]">
                  {t("detectedKey")}
                </Text>

                <Text className="text-[#8491A5] text-xs">
                  {t("majorScale")}
                </Text>
              </View>
            </View>

            <View className="flex-row items-center gap-2 border border-[#285B4B] bg-[#1A3B30] px-3 py-2 rounded-full">
              <View className="w-2 h-2 bg-[#34D399] rounded-full" />

              <Text className="text-[#34D399] text-[11px] font-bold tracking-[0.5px]">
                {t("keyFound")}
              </Text>
            </View>

          </View>

          <View className="mt-5 flex-row items-end justify-between">

            <Text className="text-white text-[64px] font-extrabold leading-[70px]">
              C
            </Text>

            <View className="mb-2 flex-row items-center gap-1">
              <Ionicons
                name="checkmark-circle"
                size={16}
                color="#34D399"
              />

              <Text className="text-[#34D399] text-sm font-semibold">
                {t("readyToPlay")}
              </Text>
            </View>

          </View>
        </View>

        {/* INSTRUMENT SELECTOR */}
        <View className="mt-7 bg-[#151922] border border-[#293240] rounded-2xl p-1.5 flex-row">

          <Pressable
            className="flex-1"
            onPress={selectInstrument}
            accessibilityRole="button"
            accessibilityLabel={t("switchInstrument")}
          >
            <InstrumentType
              icon={
                <Ionicons
                  name="musical-notes"
                  size={19}
                  color={isKeyboard ? '#34D399' : '#8491A5'}
                />
              }
              title={t("keyboard")}
              selected={isKeyboard}
            />

            <InstrumentType
              icon={
                <Ionicons
                  name="musical-notes"
                  size={19}
                  color={isGuitar ? '#34D399' : '#8491A5'}
                />
              }
              title={t("guitar")}
              selected={isGuitar}
            />
          </Pressable>

        </View>

        {/* KEYBOARD ROUTES */}
        {isKeyboard ? (
          <>
            <View className="mt-8 mb-2 gap-2">

              <View className="flex-row items-center justify-between">
                <Text className="text-white text-[22px] font-bold">
                  {t("keyboardRoutes")}
                </Text>

                <View className="bg-[#202632] rounded-lg px-2.5 py-1">
                  <Text className="text-[#8491A5] text-xs font-semibold">
                    {t("optionsCount", { count: 5 })}
                  </Text>
                </View>
              </View>

              <Text className="text-[#8491A5] text-sm leading-5">
                {t("keyboardRouteDescription")}
              </Text>

            </View>

            <Pressable onPress={funKeyboardNGuitarRoute1}>
              <InstrumentRoute
                selected={keyboardNGuitarRoute1}
                title="D"
                text={t("easyWhiteKey")}
                transposeNumber="+6"
                transOrCapo={t("transposeLabel")}
                isGuitar = {isGuitar}
              />
            </Pressable>

            <Pressable onPress={funKeyboardNGuitarRoute2}>
              <InstrumentRoute
                selected={keyboardNGuitarRoute2}
                title="A"
                text={t("easyWhiteKey")}
                transposeNumber="-1"
                transOrCapo={t("transposeLabel")}
                isGuitar = {isGuitar}
              />
            </Pressable>

            <Pressable onPress={funKeyboardNGuitarRoute3}>
              <InstrumentRoute
                selected={keyboardNGuitarRoute3}
                title="E"
                text={t("comfortableHand")}
                transposeNumber="+4"
                transOrCapo={t("transposeLabel")}
                isGuitar= {isGuitar}
              />
            </Pressable>

            <Pressable onPress={funKeyboardNGuitarRoute4}>
              <InstrumentRoute
                selected={keyboardNGuitarRoute4}
                title="E"
                text={t("comfortableHand")}
                transposeNumber="+4"
                transOrCapo={t("transposeLabel")}
                isGuitar= {isGuitar}
              />
            </Pressable>

            <Pressable onPress={funKeyboardNGuitarRoute5}>
              <InstrumentRoute
                selected={keyboardNGuitarRoute5}
                title="E"
                text={t("comfortableHand")}
                transposeNumber="+4"
                transOrCapo={t("transposeLabel")}
                isGuitar = {isGuitar}
              />
            </Pressable>
          </>
        ) : (
          <>
            {/* GUITAR ROUTES */}
            <View className="mt-8 mb-2 gap-2">

              <View className="flex-row items-center justify-between">
                <Text className="text-white text-[22px] font-bold">
                  {t("guitarCapoRoutes")}
                </Text>

                <View className="bg-[#202632] rounded-lg px-2.5 py-1">
                  <Text className="text-[#8491A5] text-xs font-semibold">
                    {t("optionsCount", { count: 5 })}
                  </Text>
                </View>
              </View>

              <Text className="text-[#8491A5] text-sm leading-5">
                {t("guitarRouteDescription")}
              </Text>

            </View>

            <Pressable onPress={funKeyboardNGuitarRoute1}>
              <InstrumentRoute
                selected={keyboardNGuitarRoute1}
                title="E"
                text={t("comfortableHand")}
                transposeNumber="+4"
                transOrCapo={t("capoFretLabel")}
                isGuitar ={isGuitar}
              />
            </Pressable>

            <Pressable onPress={funKeyboardNGuitarRoute2}>
              <InstrumentRoute
                selected={keyboardNGuitarRoute2}
                title="E"
                text={t("comfortableHand")}
                transposeNumber="+4"
                transOrCapo={t("capoFretLabel")}
                isGuitar ={isGuitar}
              />
            </Pressable>

            <Pressable onPress={funKeyboardNGuitarRoute3}>
              <InstrumentRoute
                selected={keyboardNGuitarRoute3}
                title="E"
                text={t("comfortableHand")}
                transposeNumber="+4"
                transOrCapo={t("capoFretLabel")}
                isGuitar ={isGuitar}
              />
            </Pressable>

            <Pressable onPress={funKeyboardNGuitarRoute4}>
              <InstrumentRoute
                selected={keyboardNGuitarRoute4}
                title="E"
                text={t("comfortableHand")}
                transposeNumber="+4"
                transOrCapo={t("capoFretLabel")}
                isGuitar ={isGuitar}
              />
            </Pressable>

            <Pressable onPress={funKeyboardNGuitarRoute5}>
              <InstrumentRoute
                selected={keyboardNGuitarRoute5}
                title="E"
                text={t("comfortableHand")}
                transposeNumber="+4"
                transOrCapo={t("capoFretLabel")}
                isGuitar ={isGuitar}
              />
            </Pressable>
          </>
        )}

        {/* FOOTER */}
        <View className="mt-10">
          <Footer />
        </View>

      </ScrollView>
    </View>
  )
}
