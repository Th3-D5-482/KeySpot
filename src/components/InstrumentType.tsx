import type { ReactNode } from 'react'
import { Text, View } from 'react-native'

type InstrumentTypeProps = {
    icon?: ReactNode,
    title?: string,
    selected?: boolean,
}

export const InstrumentType = ({ icon, title, selected }: InstrumentTypeProps) => {
    return (
        <View className={`flex-row w-48 justify-center items-center gap-2 ${selected ? 'bg-[#202632] border border-[#303A49] rounded-xl' : 'bg-transparent border border-transparent'}`}>
            {icon}
            <Text
                className={`text-sm ${selected
                        ? 'text-[#F8FAFC] font-bold'
                        : 'text-[#8491A5] font-semibold'
                    }`}
            >
                {title}
            </Text>
        </View>
    )
}