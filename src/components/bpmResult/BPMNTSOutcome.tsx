import { MaterialCommunityIcons } from '@expo/vector-icons'
import type { ComponentProps } from 'react'
import { Text, View } from 'react-native'

type BPMTSOutcomeProps = {
    heading: string,
    subHeading: string,
    icon: ComponentProps<typeof MaterialCommunityIcons>['name'],
}

export const BPMNTSOutcome = ({heading,subHeading,icon}:BPMTSOutcomeProps) => {
    return (
        <View className="flex-1 h-[172px] rounded-2xl bg-[#101720] border border-[#26313D] items-center justify-center">

            <View className="w-11 h-11 rounded-xl bg-[#172B25] items-center justify-center">
                <MaterialCommunityIcons
                    name= {icon}
                    size={25}
                    color="#26D995"
                />
            </View>

            <Text className="text-white text-[46px] font-bold mt-3 tracking-tight">
                {heading}
            </Text>

            <Text className="text-[#8491A1] text-[11px] font-bold tracking-[2px] mt-1">
                {subHeading}
            </Text>

        </View>
    )
}