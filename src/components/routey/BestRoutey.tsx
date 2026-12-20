
import { Header } from '@/components/others/Header'
import { useTranslation } from '@/i18n'
import { MaterialCommunityIcons } from '@expo/vector-icons'
import { Pressable, ScrollView, Text, View } from 'react-native'
import { ChordsCompare } from '../common/ChordsCompare'
import { InstrumentType } from '../common/InstrumentType'
import { Footer } from '../others/Footer'
import { InstrumentRoute } from './InstrumentRoute'
import { getRouteRecommendations, isSameKey } from './routeRecommendations'

type BestRouteyProps = {
  detectedKey?: string
  isKeyDetected?: boolean
  isKeyboard?: boolean
  isGuitar?: boolean
  onInstrumentChange?: (isKeyboard: boolean) => void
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
  detectedKey,
  isKeyDetected = false,
  isKeyboard,
  isGuitar,
  onInstrumentChange,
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
  const isKeyboardRoute = isKeyboard ?? false
  const isGuitarRoute = !isKeyboardRoute
  const routes = getRouteRecommendations(detectedKey, isGuitarRoute)
  const routeSelections = [
    keyboardNGuitarRoute1,
    keyboardNGuitarRoute2,
    keyboardNGuitarRoute3,
    keyboardNGuitarRoute4,
    keyboardNGuitarRoute5,
  ]
  const selectedRoute =
    routes.find((_, index) => routeSelections[index]) ?? routes[0]
  const shouldShowRelativeChords = Boolean(
    selectedRoute &&
      detectedKey &&
      !isSameKey(selectedRoute.key, detectedKey),
  )
  const selectedGuitarOption =
    isGuitarRoute && selectedRoute
      ? { shapeKey: selectedRoute.key, fret: selectedRoute.adjustment }
      : null
  const capoLabel =
    selectedGuitarOption && selectedGuitarOption.fret > 0
      ? t("capoAtFret", { fret: selectedGuitarOption.fret })
      : undefined
  const relativeLabel = selectedRoute
    ? isGuitarRoute
      ? capoLabel ?? t("noCapo")
      : t("transposeBySemitones", {
          semitones:
            selectedRoute.adjustment > 0
              ? `+${selectedRoute.adjustment}`
              : `${selectedRoute.adjustment}`,
        })
    : undefined
  const routeActions = [
    funKeyboardNGuitarRoute1,
    funKeyboardNGuitarRoute2,
    funKeyboardNGuitarRoute3,
    funKeyboardNGuitarRoute4,
    funKeyboardNGuitarRoute5,
  ]

  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{ paddingBottom: 24 }}
    >
      <View className="flex-1 bg-[#0B0D12]">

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
            {isKeyDetected ? t("reachDetectedKey") : t("reachSelectedKey")}
          </Text>

          <Text className="text-[#8491A5] text-[15px] leading-6">
            {t("chooseInstrument")}
          </Text>
        </View>

        {/* KEY CARD */}
        <View className="mt-7 border border-[#285B4B] rounded-[24px] bg-[#12231E] px-5 py-5 mb-7">

          <View className="flex-row items-center justify-between">

            <View className="flex-row items-center gap-3">
              <View className="w-12 h-12 rounded-2xl bg-[#1A3B30] items-center justify-center">
                <MaterialCommunityIcons
                  name="music-note"
                  size={24}
                  color="#34D399"
                />
              </View>

              <View className="gap-1">
                <Text className="text-[#A7B5C8] text-xs font-bold tracking-[1px]">
                  {isKeyDetected ? t("detectedKey") : t("selectedKey")}
                </Text>

                <Text className="text-[#8491A5] text-xs">
                  {isKeyDetected ? t("majorScale") : t("selectedKeySubtitle")}
                </Text>
              </View>
            </View>

            <View className="flex-row items-center gap-2 border border-[#285B4B] bg-[#1A3B30] px-3 py-2 rounded-full">
              <View className="w-2 h-2 bg-[#34D399] rounded-full" />

              <Text className="text-[#34D399] text-[11px] font-bold tracking-[0.5px]">
                {isKeyDetected ? t("keyFound") : t("keySelected")}
              </Text>
            </View>

          </View>

          <View className="mt-5 flex-row items-end justify-between">

            <Text className="text-white text-[48px] font-extrabold leading-[56px]">
              {detectedKey || '?'}
            </Text>

            <View className="mb-2 flex-row items-center gap-1">
              <MaterialCommunityIcons
                name="check-circle"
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
        <InstrumentType
          isKeyboard={isKeyboardRoute}
          onInstrumentChange={onInstrumentChange}
        />

        {/* ROUTE OPTIONS */}
        {isKeyboardRoute ? (
          <>
            <View className="mt-2 mb-2 gap-2">

              <View className="flex-row items-center justify-between">
                <Text className="text-white text-[20px] font-bold">
                  {t("keyboardRoutes")}
                </Text>

                <View className="bg-[#202632] rounded-lg px-2.5 py-1">
                  <Text className="text-[#8491A5] text-xs font-semibold">
                    {t("optionsCount", { count: routes.length })}
                  </Text>
                </View>
              </View>

              <Text className="text-[#8491A5] text-sm leading-5">
                {t("keyboardRouteDescription")}
              </Text>

            </View>
          </>
        ) : (
          <>
            {/* GUITAR ROUTES */}
            <View className="mt-8 mb-2 gap-2">

              <View className="flex-row items-center justify-between">
                <Text className="text-white text-[20px] font-bold">
                  {t("guitarCapoRoutes")}
                </Text>

                <View className="bg-[#202632] rounded-lg px-2.5 py-1">
                  <Text className="text-[#8491A5] text-xs font-semibold">
                    {t("optionsCount", { count: routes.length })}
                  </Text>
                </View>
              </View>

              <Text className="text-[#8491A5] text-sm leading-5">
                {t("guitarRouteDescription")}
              </Text>

            </View>
          </>
        )}

        {routes.length > 0 ? (
          routes.map((route, index) => (
            <Pressable key={route.key} onPress={routeActions[index]}>
              <InstrumentRoute
                selected={routeSelections[index]}
                recommended={index === 0}
                title={route.key}
                text={
                  isKeyboardRoute
                    ? t("easyWhiteKey")
                    : route.isBarre
                      ? t("barreChordShape")
                      : t("comfortableHand")
                }
                transposeNumber={
                  route.adjustment > 0
                    ? `+${route.adjustment}`
                    : `${route.adjustment}`
                }
                transOrCapo={
                  isKeyboardRoute ? t("transposeLabel") : t("capoFretLabel")
                }
                isGuitar={isGuitarRoute}
              />
            </Pressable>
          ))
        ) : (
          <Text className="mt-3 text-[#8491A5] text-sm leading-5">
            {t("routeKeyUnavailable")}
          </Text>
        )}

        {/* RELATIVE CHORDS */}
        {shouldShowRelativeChords && selectedRoute && detectedKey && (
          <ChordsCompare
            selectedGuitarOption={selectedGuitarOption}
            originalKey={selectedRoute.key}
            targetKey={detectedKey}
            capoLabel={capoLabel}
            relativeLabel={relativeLabel}
            comparisonDescription={t("compareChordShapes", {
              key: selectedRoute.key,
            })}
            sourceSubtitle={
              isGuitarRoute ? t("guitarShape") : t("original")
            }
          />
        )}

        {/* FOOTER */}
        <View className="mt-10">
          <Footer />
        </View>

      </View>

    </ScrollView>
  )
}
