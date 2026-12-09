
import { Header } from '@/components/others/Header'
import { MaterialCommunityIcons } from '@expo/vector-icons'
import { Pressable, ScrollView, Text, View } from 'react-native'
import { InstrumentSelection } from './InstrumentSelection'

type EasyPagePageProps = {
  isKeyboardSelected?: boolean
  setIsKeyboardSelected?: (value: boolean) => void
  switchInstrument?: () => void
  onChangeDetectedKey?: () => void
  goToRoutes?: () => void
}

export const EasyPagePage = ({
  isKeyboardSelected = true,
  setIsKeyboardSelected,
  switchInstrument,
  onChangeDetectedKey,
  goToRoutes,
}: EasyPagePageProps) => {


  return (
    <View className="flex-1">
      <Header title="Easy Play" showBackButton={false} />

      <ScrollView
        className="flex-1"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ flexGrow: 1 }}
      >
        <View className="flex-1 pt-6 pb-8">

          {/* Main Card */}
          <View className="flex-1 bg-[#12171f] border border-[#252c36] rounded-[28px] p-5">

            {/* Hero Section */}
            <View className="items-center pt-3 pb-7">

              <View className="w-[76px] h-[76px] rounded-[26px] bg-[#102b21] border border-[#1b5139] items-center justify-center">
                <MaterialCommunityIcons
                  name="music-clef-treble"
                  size={38}
                  color="#30d394"
                />
              </View>

              <Text className="text-[#30d394] text-xs font-bold tracking-[2px] mt-5">
                SMART KEY ROUTING
              </Text>

              <Text className="text-white text-2xl font-bold mt-2 text-center">
                Find Your Best Route
              </Text>

              <Text className="text-[#929baa] text-sm leading-6 text-center mt-2 px-2">
                Discover easier keys to play your favourite songs on your instrument.
              </Text>

            </View>

            {/* Detected Key */}
            <View className="mb-7">

              <View className="flex-row items-center justify-between mb-3">
                <Text className="text-[#a0a9b7] text-xs font-bold tracking-wider">
                  SONG INFORMATION
                </Text>

                <View className="flex-row items-center gap-1.5">
                  <View className="w-1.5 h-1.5 rounded-full bg-[#30d394]" />
                  <Text className="text-[#30d394] text-xs font-semibold">
                    DETECTED
                  </Text>
                </View>
              </View>

              <View className="bg-[#191f29] border border-[#2a323e] rounded-2xl p-4 flex-row items-center">

                <View className="w-12 h-12 rounded-2xl bg-[#143328] items-center justify-center">
                  <MaterialCommunityIcons
                    name="music-note"
                    size={24}
                    color="#30d394"
                  />
                </View>

                <View className="flex-1 ml-3">
                  <Text className="text-[#929baa] text-xs font-medium">
                    ORIGINAL KEY
                  </Text>

                  <Text className="text-white text-xl font-bold mt-1">
                    C Major
                  </Text>
                </View>

                <Pressable
                  onPress={onChangeDetectedKey}
                  className="flex-row items-center gap-1.5 bg-[#202b30] border border-[#315044] rounded-xl px-3 py-2.5 active:opacity-70"
                >
                  <MaterialCommunityIcons name="pencil-outline" size={14} color="#30d394" />
                  <Text className="text-[#30d394] text-xs font-bold">
                    Change
                  </Text>
                </Pressable>

              </View>
            </View>

            {/* Instrument Selection */}
            <View className="mb-7">

              <View className="flex-row items-center justify-between mb-3">
                <Text className="text-[#a0a9b7] text-xs font-bold tracking-wider">
                  CHOOSE YOUR INSTRUMENT
                </Text>

                <MaterialCommunityIcons
                  name="tune-variant"
                  size={19}
                  color="#758092"
                />
              </View>

              <View className="flex-row gap-3">

                <Pressable
                  onPress={() => switchInstrument?.()}
                  className="flex-1"
                >
                  <InstrumentSelection
                    instrumentName="Keyboard"
                    instrumentDescription="Piano & keys"
                    instrumentIcon="piano"
                    selected={isKeyboardSelected}
                  />
                </Pressable>

                <Pressable
                  onPress={() => switchInstrument?.()}
                  className="flex-1"
                >
                  <InstrumentSelection
                    instrumentName="Guitar"
                    instrumentDescription="Capo suggestions"
                    instrumentIcon="guitar-acoustic"
                    selected={!isKeyboardSelected}
                  />
                </Pressable>

              </View>
            </View>

            {/* Primary Action */}
            <Pressable
              onPress={goToRoutes}
              className="flex-row items-center justify-center bg-[#30d394] rounded-2xl h-[58px] active:opacity-80"
            >
              <Text className="text-[#07150f] font-bold text-base">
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
  )
}
