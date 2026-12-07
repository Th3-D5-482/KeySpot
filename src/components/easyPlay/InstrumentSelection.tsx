import { MaterialCommunityIcons } from '@expo/vector-icons'
import type { ComponentProps } from 'react'
import { Text, View } from 'react-native'

type InstrumentSelectionProps = {
    instrumentName?: string
    instrumentDescription?: string
    instrumentIcon?: ComponentProps<typeof MaterialCommunityIcons>['name']
    selected?: boolean
}

export const InstrumentSelection = ({ instrumentName, instrumentDescription, instrumentIcon, selected }: InstrumentSelectionProps) => {
    return (
        <View className={`flex-row border ${selected ? 'border-[#2ca66e] bg-[#143029]' : 'border-[#2b323c] bg-[#181d26]' } h-28 w-48 rounded-3xl p-4 items-center justify-center gap-2`}>
            <MaterialCommunityIcons name={instrumentIcon} size={40} color="#2dd18b" />
            <View className='flex-1'>
                <Text className='text-white font-bold text-lg'>{instrumentName}</Text>
                <Text className='text-gray-400'>{instrumentDescription}</Text>
            </View>
        </View>
    )
}