import { useTranslation } from "@/i18n";
import { MaterialCommunityIcons } from "@expo/vector-icons";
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
  isKeyDetection: boolean;
  isBPMNTS: boolean;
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
  isKeyDetection,
  isBPMNTS,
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
                    {t("audioSource")}
                  </Text>

                  <Text className="text-[#8491A5] text-[11px] mt-1">
                    {t("audioSourceHelp")}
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
                  title={t("keyDetectionOption")}
                  description={t("keyDetectionDescription")}
                  iconName="piano"
                  selected={isKeyDetection}
                  onPress={funMicrophone}
                />

                <AudioSourceSelection
                  title={t("bpmTimeSignature")}
                  description={t("bpmTimeSignatureDescription")}
                  iconName="metronome"
                  selected={isBPMNTS}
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
                      {isKeyDetection
                        ? t("keyDetectionBadge")
                        : t("bpmTimeSignatureBadge")}
                    </Text>

                  </View>

                </View>

                {/* INTRODUCTION */}
                <View className="items-center">

                  <Text className="text-[#F8FAFC] text-[30px] font-extrabold tracking-[-1px] text-center">
                    {isKeyDetection ? t("hearIt") : t("feelIt")}
                  </Text>

                  <Text className="text-[#8491A5] text-[13px] font-medium text-center mt-2 leading-5">
                    {isKeyDetection
                      ? t("knowTheKey")
                      : t("findTempoAndFeelRhythm")}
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
                          {isKeyDetection ? t("listen") : t("analyze")}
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
                            {isBPMNTS
                              ? t("listeningForRhythm")
                              : t("listeningForChords")}
                        </Text>

                      </View>

                      <Text className="text-[#8491A5] text-[12px] text-center mt-2 leading-5">
                        {isBPMNTS
                          ? t("keepMusicPlaying")
                          : t("keepPlaying")}
                      </Text>

                    </View>
                  ) : (
                    <View className="items-center">

                      <View className="flex-row items-center">

                        <View className="w-2 h-2 rounded-full bg-[#34D399] mr-2" />

                        <Text className="text-[#E2E8F0] text-[12px] font-bold">
                          {isKeyDetection
                            ? t("readyIdentify")
                            : t("readyAnalyzeRhythm")}
                        </Text>

                      </View>

                      <Text className="text-[#8491A5] text-[12px] text-center mt-2 leading-5 px-2">
                        {isKeyDetection
                          ? t("homeDescription")
                          : t("bpmHomeDescription")}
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
                {t("explore")}
              </Text>

              <Text className="text-[#8491A5] text-[12px] mt-1">
                {t("moreMusicTools")}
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
            title={t("findRoute")}
            description={t("discoverEasierKeys")}
            icon="source-branch"
            onPress={onBestPlay} />

          <ExploreOptions
            title={t("transposeTitle")}
            description={t("changeMusicKey")}
            icon="swap-horizontal"
            onPress={onTranspose} />

        </View>

        {/* FOOTER */}
        <View className="mt-8">
          <Footer />
        </View>

      </View>

    </ScrollView>
  );
};
