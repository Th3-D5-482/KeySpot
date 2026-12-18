import { useState } from "react";
import {
  ActivityIndicator,
  Animated,
  ScrollView,
  StyleProp,
  Text,
  TouchableOpacity,
  View,
  ViewStyle,
} from "react-native";

import { useTranslation } from "@/i18n";
import { Footer } from "../others/Footer";
import { Header } from "../others/Header";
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
}: ListenPanelProps) => {
  const { t } = useTranslation();

  const [showExploreDetails, setShowExploreDetails] = useState(false);

  return (
    <ScrollView
      className="flex-1 bg-[#0F1117]"
      showsVerticalScrollIndicator={false}
      scrollEventThrottle={16}
      onScroll={(event) => {
        if (
          !showExploreDetails &&
          event.nativeEvent.contentOffset.y > 24
        ) {
          setShowExploreDetails(true);
        }
      }}
      contentContainerStyle={{
        flexGrow: 1,
        paddingTop: 8,
        paddingBottom: 28,
      }}
    >
      {/* HEADER */}
      <Header
        title={t("musicKeyDetector")}
        showBackButton={false}
      />

      {/* MAIN DETECTOR CARD */}
      <View className="mt-6 rounded-[30px] border border-[#252D3A] bg-[#151922] overflow-hidden">

        <View className="px-6 py-7 min-h-[510px] justify-between">

          {/* CARD LABEL */}
          <View className="items-center">

            <View className="flex-row items-center px-4 py-2.5 rounded-full bg-[#34D399]/10 border border-[#34D399]/20">

              <View className="w-2 h-2 rounded-full bg-[#34D399] mr-2.5" />

              <Text className="text-[#34D399] text-[11px] font-extrabold tracking-[1.8px]">
                KEY DETECTION
              </Text>

            </View>

          </View>

          {/* INTRODUCTION */}
          <View className="items-center mt-8">

            <Text className="text-[#F8FAFC] text-[32px] font-extrabold tracking-[-1.2px] text-center">
              {t("hearIt")}
            </Text>

            <Text className="text-[#8491A5] text-[14px] font-semibold text-center mt-2 leading-6">
              {t("knowTheKey")}
            </Text>

          </View>

          {/* LISTEN BUTTON */}
          <View className="w-[176px] h-[176px] self-center items-center justify-center my-10">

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
                ${
                  isListening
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

                  <Text className="text-[#F8FAFC] text-[14px] font-bold mt-4">
                    {t("listening")}
                  </Text>
                </>
              ) : (
                <View className="items-center">

                  <Text className="text-[#0F1117] text-[22px] font-extrabold tracking-tight">
                    {t("tapTo")}
                  </Text>

                  <Text className="text-[#0F1117] text-[22px] font-extrabold tracking-tight">
                    {t("listen")}
                  </Text>

                </View>
              )}

            </TouchableOpacity>

          </View>

          {/* STATUS AREA */}
          <View className="pt-6 border-t border-[#252D3A]">

            {isListening ? (
              <View className="items-center">

                <View className="flex-row items-center">

                  <View className="w-2 h-2 rounded-full bg-[#34D399] mr-2.5" />

                  <Text className="text-[#34D399] text-[13px] font-bold tracking-wide">
                    {t("listeningForChords")}
                  </Text>

                </View>

                <Text className="text-[#8491A5] text-[13px] text-center mt-2.5 leading-5">
                  {t("keepPlaying")}
                </Text>

              </View>
            ) : (
              <View className="items-center">

                <View className="flex-row items-center">

                  <View className="w-2 h-2 rounded-full bg-[#34D399] mr-2.5" />

                  <Text className="text-[#E2E8F0] text-[13px] font-bold">
                    {t("readyIdentify")}
                  </Text>

                </View>

                <Text className="text-[#8491A5] text-[13px] text-center mt-2.5 leading-5 px-2">
                  {t("homeDescription")}
                </Text>

              </View>
            )}

          </View>

        </View>

      </View>

      {/* EXPLORE SECTION */}
      <View className="mt-11">

        {/* EXPLORE HEADER */}
        <View className="flex-row items-center justify-between mb-5">

          <View>

            <Text className="text-[#F8FAFC] text-[21px] font-extrabold tracking-tight">
              Explore
            </Text>

            <Text className="text-[#8491A5] text-[13px] font-medium mt-1">
              More tools for your music
            </Text>

          </View>

          <View className="w-11 h-11 rounded-2xl bg-[#171D27] border border-[#252D3A] items-center justify-center">

            <Text className="text-[#34D399] text-xl">
              ✦
            </Text>

          </View>

        </View>

        {/* EXPLORE OPTIONS */}
        <View className="flex-row gap-3">

          <View className="flex-1">
            <ExploreOptions
              title="Find a Route"
              description="Discover easier keys to play"
              icon="source-branch"
              showDetails={showExploreDetails}
              onPress={onBestPlay}
            />
          </View>

          <View className="flex-1">
            <ExploreOptions
              title="Transpose"
              description="Change your song's key"
              icon="swap-horizontal"
              showDetails={showExploreDetails}
              onPress={onTranspose}
            />
          </View>

        </View>

      </View>

      {/* FOOTER */}
      <View className="mt-10">
        <Footer />
      </View>

    </ScrollView>
  );
};