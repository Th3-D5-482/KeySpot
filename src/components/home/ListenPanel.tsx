
import { useState } from "react";
import {
  ActivityIndicator,
  Animated,
  ScrollView,
  StyleProp,
  Text,
  TouchableOpacity,
  View,
  ViewStyle
} from "react-native";

import { useTranslation } from "@/i18n";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { Footer } from "../others/Footer";
import { Header } from "../others/Header";
import { AudioSourceSelection } from "./AudioSourceSelection";
import { ExploreOptions } from "./ExploreOptions";

type ListenPanelProps = {
  isListening: boolean;
  onListen: () => void;
  onTranspose: () => void;
  firstPulse: Animated.Value;
  secondPulse: Animated.Value;
  pulseStyle: (pulse: Animated.Value) => StyleProp<ViewStyle>;
  onBestPlay: () => void;
  isMicrophone: boolean;
  isDeviceAudio: boolean;
  funMicrophone: () => void;
  funDeviceAudio: () => void;
};

export const ListenPanel = ({
  isListening,
  onListen,
  onTranspose,
  firstPulse,
  secondPulse,
  pulseStyle,
  onBestPlay,
  isMicrophone,
  isDeviceAudio,
  funMicrophone,
  funDeviceAudio,
}: ListenPanelProps) => {
  const { t } = useTranslation();
  const [viewportHeight, setViewportHeight] = useState(0);

  return (
    <ScrollView
      style={{ flex: 1 }}
      onLayout={(event) =>
        setViewportHeight(event.nativeEvent.layout.height)
      }
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{
        flexGrow: 1,
        paddingBottom: 32,
      }}
    >
      <View className="flex-1 bg-[#0F1117]">
        <View
          style={{ minHeight: viewportHeight || undefined }}
          className="flex-1"
        >

          {/* HEADER */}
          <Header
            title={t("musicKeyDetector")}
            showBackButton={false}
          />

          {/* MAIN CONTENT */}
          <View className="flex-1">

          {/* AUDIO SOURCE SELECTION */}
          <View className="mt-2">

            <View className="flex-row items-center justify-between mb-4">

              <View>
                <Text className="text-[#F8FAFC] text-[15px] font-bold">
                  Audio Source
                </Text>

                <Text className="text-[#8491A5] text-[11px] mt-1">
                  Choose how KeySpot listens to music
                </Text>
              </View>

              <MaterialCommunityIcons
                name="tune-variant"
                size={19}
                color="#64748B"
              />

            </View>

            <View className="flex-row gap-3">

              <AudioSourceSelection
                title="Microphone"
                description="Listen to music around you"
                iconName="microphone"
                selected={isMicrophone}
                onPress={funMicrophone}
              />

              <AudioSourceSelection
                title="Device Audio"
                description="Capture music playing on your device"
                iconName="volume-high"
                selected={isDeviceAudio}
                onPress={funDeviceAudio}
              />

            </View>

          </View>

          {/* DETECTOR CARD */}
          <View className="flex-1 rounded-[28px] border border-[#252D3A] bg-[#151922] overflow-hidden mt-5">

            <View className="flex-1 px-5 py-5 justify-between">

              {/* CARD LABEL */}
              <View className="flex-row items-center justify-center">

                <View className="flex-row items-center px-3 py-2 rounded-full bg-[#34D399]/10 border border-[#34D399]/20">

                  <View className="w-1.5 h-1.5 rounded-full bg-[#34D399] mr-2" />

                  <Text className="text-[#34D399] text-[10px] font-bold tracking-[1.5px]">
                    KEY DETECTION
                  </Text>

                </View>

              </View>

              {/* INTRODUCTION */}
              <View className="items-center">

                <Text className="text-[#F8FAFC] text-[30px] font-extrabold tracking-[-1px] text-center">
                  {t("hearIt")}
                </Text>

                <Text className="text-[#8491A5] text-[13px] font-medium text-center mt-2 leading-5">
                  {t("knowTheKey")}
                </Text>

              </View>

              {/* LISTEN BUTTON */}
              <View className="w-[160px] h-[160px] self-center items-center justify-center">

                {/* PULSE ANIMATIONS */}
                {isListening && (
                  <>
                    <Animated.View
                      pointerEvents="none"
                      className="absolute inset-0 rounded-full border border-[#34D399]"
                      style={pulseStyle(firstPulse)}
                    />

                    <Animated.View
                      pointerEvents="none"
                      className="absolute inset-0 rounded-full border border-[#34D399]"
                      style={pulseStyle(secondPulse)}
                    />
                  </>
                )}

                <TouchableOpacity
                  activeOpacity={0.85}
                  disabled={isListening}
                  onPress={onListen}
                  accessibilityRole="button"
                  accessibilityLabel={
                    isListening
                      ? t("listening")
                      : t("identifyMusicButton")
                  }
                  className={`
                    w-full h-full rounded-full items-center justify-center
                    ${isListening
                      ? "bg-[#10151D] border-2 border-[#34D399]"
                      : "bg-[#34D399]"
                    }
                  `}
                >

                  {isListening ? (
                    <>
                      <ActivityIndicator
                        size="large"
                        color="#34D399"
                      />

                      <Text className="text-[#F8FAFC] text-sm font-bold mt-4">
                        {t("listening")}
                      </Text>
                    </>
                  ) : (
                    <View className="items-center">

                      <Text className="text-[#0F1117] text-[21px] font-extrabold tracking-tight">
                        {t("tapTo")}
                      </Text>

                      <Text className="text-[#0F1117] text-[21px] font-extrabold tracking-tight">
                        {t("listen")}
                      </Text>

                    </View>
                  )}

                </TouchableOpacity>

              </View>

              {/* STATUS AREA */}
              <View className="pt-4 border-t border-[#252D3A]">

                {isListening ? (
                  <View className="items-center">

                    <View className="flex-row items-center">

                      <View className="w-2 h-2 rounded-full bg-[#34D399] mr-2" />

                      <Text className="text-[#34D399] text-[12px] font-bold tracking-wide">
                        {t("listeningForChords")}
                      </Text>

                    </View>

                    <Text className="text-[#8491A5] text-[12px] text-center mt-2 leading-5">
                      {t("keepPlaying")}
                    </Text>

                  </View>
                ) : (
                  <View className="items-center">

                    <View className="flex-row items-center">

                      <View className="w-2 h-2 rounded-full bg-[#34D399] mr-2" />

                      <Text className="text-[#E2E8F0] text-[12px] font-bold">
                        {t("readyIdentify")}
                      </Text>

                    </View>

                    <Text className="text-[#8491A5] text-[12px] text-center mt-2 leading-5 px-2">
                      {t("homeDescription")}
                    </Text>

                  </View>
                )}

              </View>

            </View>

          </View>

          </View>
        </View>

        {/* EXPLORE HEADER */}
          <View className="mt-10 mb-5">

            <View className="flex-row items-center justify-between">

              <View>

                <Text className="text-[#F8FAFC] text-[19px] font-bold tracking-tight">
                  Explore
                </Text>

                <Text className="text-[#8491A5] text-[12px] mt-1">
                  More tools for your music
                </Text>

              </View>

              <View className="w-9 h-9 rounded-xl bg-[#171D27] border border-[#252D3A] items-center justify-center">

                <Text className="text-[#34D399] text-base">
                  ✦
                </Text>

              </View>

            </View>

          </View>

          {/* EXPLORE OPTIONS */}
        <View className="flex-row gap-3">

            <ExploreOptions
              title="Find a Route"
              description="Discover easier keys to play"
              icon="source-branch"
              onPress={onBestPlay}
            />

            <ExploreOptions
              title="Transpose"
              description="Change your song's key"
              icon="swap-horizontal"
              onPress={onTranspose}
            />

          </View>

        {/* FOOTER */}
        <View className="mt-8">
          <Footer />
        </View>

      </View>

    </ScrollView>
  );
};
