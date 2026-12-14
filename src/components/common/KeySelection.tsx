import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Text, View } from 'react-native';
import { ChordsDropDown } from './ChordsDropDown';

type KeySelectionProps = {
    title: string;
    dropdownTitle: string;
    originalKey: string;
    musicalKeys: string[];
    setKey: (key: string) => void;
    disabled?: boolean;
}

export const KeySelection = ({
    title,
    dropdownTitle,
    originalKey,
    musicalKeys,
    setKey,
    disabled = false,
}: KeySelectionProps) => {

    return (
        <View>

            <View className="flex-row items-center mb-2.5">

                <MaterialCommunityIcons
                    name="music-note"
                    size={16}
                    color="#8491A5"
                />

                <Text className="text-[#A7B2C3] text-[10px] font-bold tracking-[1.6px] ml-2">
                    {title}
                </Text>

            </View>

            <ChordsDropDown
                originalKey={originalKey}
                setOriginalKey={(key) => setKey(key.toString())}
                musicalKeys={musicalKeys}
                title={dropdownTitle}
                disabled={disabled}
            />

        </View>
    )
}