
import { MaterialCommunityIcons } from '@expo/vector-icons'
import { Text, View } from 'react-native'
import { useTranslation } from '@/i18n'

type InstrumentRouteProps = {
    selected?: boolean
    recommended?: boolean
    title?: string
    text?: string
    transposeNumber?: string
    transOrCapo?: string
    isGuitar?: boolean
}

export const InstrumentRoute = ({
    selected,
    recommended,
    title,
    text,
    transposeNumber,
    transOrCapo,
    isGuitar
}: InstrumentRouteProps) => {
    const { t } = useTranslation()
    const isNegativeTranspose = !isGuitar && transposeNumber?.trim().startsWith('-')
    const routeColor = isGuitar || isNegativeTranspose ? '#ffc02e' : '#34D399'

    return (
        <View className="mt-3">
            <View
                className={`flex-row border ${selected
                        ? isGuitar
                            ? 'border-[#98732a] bg-[#282318]'
                            : 'border-[#34D399] bg-[#12231E]'
                        : 'border-[#293240] bg-[#151922]'
                    } min-h-[92px] rounded-2xl items-center px-4 py-4`}
            >
                {/* SELECTION INDICATOR */}
                <View
                    className={`w-6 h-6 rounded-full border-2 items-center justify-center ${isGuitar ?
                            selected
                                ? 'border-[#ffc02e]'
                                : 'border-[#465366]' :
                            'border-[#34D399]'
                        }`}
                >
                    {selected && (
                        <View className={`w-3 h-3 rounded-full ${isGuitar ? 'bg-[#ffc02e]' : 'bg-[#34D399]'}`} />
                    )}
                </View>

                {/* ROUTE INFORMATION */}
                <View className="flex-1 ml-4 justify-center">

                    <View className="flex-row items-center flex-wrap gap-x-1.5">

                        <Text className="text-white text-[17px] font-semibold">
                            {t("play")}
                        </Text>

                        <Text className="text-white text-[22px] font-extrabold">
                            {title}
                        </Text>

                        <Text className="text-white text-[17px] font-semibold">
                            {t("major")}
                        </Text>

                        {recommended && (
                            <View className="flex-row items-center gap-1 ml-1 rounded-full bg-[#1A3B30] px-2 py-1">
                                <MaterialCommunityIcons name="star" size={11} color="#34D399" />
                                <Text className="text-[#34D399] text-[10px] font-bold">
                                    {t("recommendedRoute")}
                                </Text>
                            </View>
                        )}

                    </View>

                    <Text
                        className="text-[#8491A5] text-[12px] mt-1 leading-4"
                        numberOfLines={2}
                    >
                        {text}
                    </Text>

                </View>

                {/* TRANSPOSE / CAPO */}
                <View className="items-end justify-center ml-3 min-w-[76px]">

                    <Text
                        className="text-[#8491A5] text-[9px] font-bold tracking-[1px]"
                        numberOfLines={1}
                    >
                        {transOrCapo}
                    </Text>

                    <View className="flex-row items-center mt-1 gap-1">

                        <Text
                            className={`text-[26px] font-extrabold ${routeColor === '#ffc02e' ? 'text-[#ffc02e]' : 'text-[#34D399]'}`}
                        >
                            {transposeNumber}
                        </Text>

                        <MaterialCommunityIcons
                            name="arrow-right"
                            size={13}
                            color={routeColor}
                        />

                    </View>

                </View>

            </View>
        </View>
    )
}
