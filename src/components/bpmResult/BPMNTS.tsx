import { BPMNTSOutcome } from '@/components/bpmResult/BPMNTSOutcome'
import { useTranslation } from '@/i18n'
import { MaterialCommunityIcons } from '@expo/vector-icons'
import { Pressable, Text, View } from 'react-native'
import { ResultOptions } from '../common/ResultOptions'
import { Footer } from '../others/Footer'
import { Header } from '../others/Header'

type BPMNTSProps = {
    onBack: () => void
    goToHome: () => void
    onFindKey: () => void
    bpm: string
    timeSignature: string
    tempoConfidence: number
    meterConfidence: number
}

export const BPMNTS = ({
    onBack,
    goToHome,
    onFindKey,
    bpm,
    timeSignature,
    tempoConfidence,
    meterConfidence,
}: BPMNTSProps) => {
    const { t } = useTranslation()

    return (
        <View className="flex-1 bg-[#0F1117]">

            <Header
                title={t("detectedResult")}
                showBackButton={true}
                onBackFunction={onBack}
            />

            {/* Main Result Container */}
            <View className="mt-8 rounded-[26px] bg-[#151B24] border border-[#242D38] p-5">

                {/* Status */}
                <View className="flex-row items-center self-center gap-2 px-4 py-2 rounded-full bg-[#11271F] border border-[#20553F]">

                    <View className="w-2 h-2 rounded-full bg-[#26D995]" />

                    <Text className="text-[#26D995] text-[10px] font-bold tracking-[1.5px]">
                        {t("bpmAnalysisComplete")}
                    </Text>

                </View>

                {/* Section Title */}
                <Text className="text-[#8995A5] text-xs font-semibold tracking-wider text-center mt-6">
                    {t("bpmResultHeading")}
                </Text>

                {/* Results */}
                <View className="flex-row gap-3 mt-4">

                    {/* BPM Card */}
                    <BPMNTSOutcome
                        heading={bpm}
                        subHeading={t("beatsPerMinute")}
                        icon="metronome"
                    />

                    {/* Time Signature Card */}
                    <BPMNTSOutcome
                        heading={timeSignature}
                        subHeading={t("detectedTimeSignature")}
                        icon="music"
                    />

                </View>

                {/* Divider */}
                <View className="h-px bg-[#27313C] mt-6" />

                {/* Confidence Section */}
                <View className="mt-5">

                    <View className="flex-row items-center justify-between">

                        <View className="flex-row items-center gap-2">

                            <MaterialCommunityIcons
                                name="chart-donut"
                                size={19}
                                color="#8491A1"
                            />

                            <Text className="text-[#A0AAB8] text-xs font-medium">
                                {t("tempoConfidence")}
                            </Text>

                        </View>

                        <Text className="text-[#26D995] text-sm font-bold">
                            {tempoConfidence}%
                        </Text>

                    </View>

                    {/* Confidence Progress */}
                    <View className="h-[5px] w-full rounded-full bg-[#29333E] mt-3 overflow-hidden">

                        <View
                            className="h-full bg-[#26D995] rounded-full"
                            style={{ width: `${tempoConfidence}%` }}
                        />

                    </View>

                    {meterConfidence > 0 && <View className="mt-4 flex-row items-center justify-between">
                        <Text className="text-[#A0AAB8] text-xs font-medium">
                            {t("meterConfidence")}
                        </Text>
                        <Text className="text-[#26D995] text-sm font-bold">
                            {meterConfidence}%
                        </Text>
                    </View>}

                    <Text className="mt-4 text-center text-[#8491A1] text-[11px] leading-4">
                        {t("bpmEstimateNote")}
                    </Text>

                </View>

            </View>

            <ResultOptions
                title={t("findSongsKey")}
                text={t("discoverKeyForInstrument")}
                onPress={onFindKey}
                symbol='source-branch'
                isFirst={true}
            />

            {/* Try Again Button */}
            <Pressable className="mt-6 h-[54px] rounded-2xl bg-[#26D995] flex-row items-center justify-center gap-2 active:opacity-80" onPress={goToHome}>

                <MaterialCommunityIcons
                    name="refresh"
                    size={21}
                    color="#0B1712"
                />

                <Text className="text-[#0B1712] font-bold text-[15px]">
                    {t("tryAgain")}
                </Text>

            </Pressable>

            <Footer />

        </View>
    )
}
