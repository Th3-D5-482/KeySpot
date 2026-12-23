import { BPMNTSOutcome } from '@/components/bpmResult/BPMNTSOutcome'
import { MaterialCommunityIcons } from '@expo/vector-icons'
import { Pressable, Text, View } from 'react-native'
import { Footer } from '../others/Footer'
import { Header } from '../others/Header'

type BPMNTSProps = {
    onBack: () => void
    goToHome: () => void
}

export const BPMNTS = ({ onBack, goToHome }: BPMNTSProps) => {
    return (
        <View className="flex-1 bg-[#0F1117]">

            <Header
                title="Detected Result"
                showBackButton={true}
                onBackFunction={onBack}
            />

            {/* Main Result Container */}
            <View className="mt-8 rounded-[26px] bg-[#151B24] border border-[#242D38] p-5">

                {/* Status */}
                <View className="flex-row items-center self-center gap-2 px-4 py-2 rounded-full bg-[#11271F] border border-[#20553F]">

                    <View className="w-2 h-2 rounded-full bg-[#26D995]" />

                    <Text className="text-[#26D995] text-[10px] font-bold tracking-[1.5px]">
                        ANALYSIS COMPLETE
                    </Text>

                </View>

                {/* Section Title */}
                <Text className="text-[#8995A5] text-xs font-semibold tracking-wider text-center mt-6">
                    BPM & TIME SIGNATURE
                </Text>

                {/* Results */}
                <View className="flex-row gap-3 mt-4">

                    {/* BPM Card */}
                    <BPMNTSOutcome heading="120" subHeading='BPM' icon="metronome" />

                    {/* Time Signature Card */}
                    <BPMNTSOutcome heading='4/4' subHeading='Time Signature' icon='music' />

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
                                Analysis Confidence
                            </Text>

                        </View>

                        <Text className="text-[#26D995] text-sm font-bold">
                            92.5%
                        </Text>

                    </View>

                    {/* Confidence Progress */}
                    <View className="h-[5px] w-full rounded-full bg-[#29333E] mt-3 overflow-hidden">

                        <View className="h-full w-[92.5%] bg-[#26D995] rounded-full" />

                    </View>

                </View>

            </View>

            {/* Try Again Button */}
            <Pressable className="mt-6 h-[54px] rounded-2xl bg-[#26D995] flex-row items-center justify-center gap-2 active:opacity-80" onPress={goToHome}>

                <MaterialCommunityIcons
                    name="refresh"
                    size={21}
                    color="#0B1712"
                />

                <Text className="text-[#0B1712] font-bold text-[15px]">
                    Try Again
                </Text>

            </Pressable>

            <Footer />

        </View>
    )
}