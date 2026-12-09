import { MaterialCommunityIcons } from '@expo/vector-icons'
import type { ComponentProps } from 'react'
import { Text, TouchableOpacity, View } from 'react-native'

type ResultOptionsProps = {
    title?: string
    text?: string
    onPress?: () => void
    symbol?: ComponentProps<typeof MaterialCommunityIcons>['name']
    isFirst?: boolean
}

export const ResultOptions = ({ title, text, onPress, symbol, isFirst }: ResultOptionsProps) => {
    return (
        <TouchableOpacity
            activeOpacity={0.8}
            onPress={onPress}
            accessibilityRole="button"
            className={`flex-row items-center rounded-[20px] ${isFirst ? 'border border-[#285B4B]': ' border-[#24282f] bg-[#171a24]'} bg-[#14251F] mt-4 px-4 py-4`}
        >

            <View className={`w-11 h-11 items-center justify-center rounded-2xl ${isFirst ? 'bg-[#203D32]':'bg-[#171a24]'} `}>

                <MaterialCommunityIcons
                    name={symbol}
                    size={23}
                    color="#34D399"
                />

            </View>

            <View className="flex-1 ml-3">

                <Text className="text-[#F8FAFC] text-[14px] font-bold">
                    {title}
                </Text>

                <Text className="text-[#8491A5] text-[11px] mt-1">
                   {text}
                </Text>

            </View>

            <MaterialCommunityIcons
                name="chevron-right"
                size={20}
                color={isFirst ? "#34D399" : "#8491A5"}
            />

        </TouchableOpacity>
    )
}