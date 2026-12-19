import { MaterialCommunityIcons } from '@expo/vector-icons';
import { ComponentProps } from 'react';
import { Pressable, Text, View } from 'react-native';

type AudioSourceSelectionProps = {
    title: string;
    description: string;
    iconName: ComponentProps<typeof MaterialCommunityIcons>['name'];
    selected: boolean;
    onPress: () => void;
};

export const AudioSourceSelection = ({
    title,
    description,
    iconName,
    selected,
    onPress,
}: AudioSourceSelectionProps) => {
    return (
        <Pressable
            onPress={onPress}
            accessibilityRole="button"
            accessibilityState={{ selected }}
            className={`
                flex-1
                min-h-[142px]
                rounded-[22px]
                border
                p-4
                justify-between
                ${selected
                    ? 'bg-[#142b22] border-[#0affb3]'
                    : 'bg-[#151922] border-[#252D3A]'
                }
            `}
        >
            {/* TOP SECTION */}
            <View className="flex-row items-center justify-between">

                {/* ICON */}
                <View
                    className={`
                        w-11
                        h-11
                        rounded-2xl
                        items-center
                        justify-center
                        ${selected
                            ? 'bg-[#12382D]'
                            : 'bg-[#202735]'
                        }
                    `}
                >
                    <MaterialCommunityIcons
                        name={iconName}
                        size={23}
                        color={selected ? '#34D399' : '#94A3B8'}
                    />
                </View>

                {/* SELECTION INDICATOR */}
                <View>
                    {selected ? (
                        <MaterialCommunityIcons
                            name="check-circle"
                            size={19}
                            color="#34D399"
                        />
                    ) : (
                        <MaterialCommunityIcons
                            name="circle-outline"
                            size={19}
                            color="#475569"
                        />
                    )}
                </View>

            </View>

            {/* BOTTOM SECTION */}
            <View className="mt-5">
                <Text
                    className="text-[#F8FAFC] text-[14px] font-bold tracking-tight leading-[18px]"
                    numberOfLines={1}
                >
                    {title}
                </Text>

                <View className="mt-1 h-[34px]">
                    <Text
                        className="text-[#8491A5] text-[11px] leading-[17px]"
                        numberOfLines={2}
                    >
                        {description}
                    </Text>
                </View>

            </View>

        </Pressable>
    );
};