import { Text, View } from 'react-native';

type InstrumentRouteProps = {
    selected?: boolean;
    title?: string;
    text?: string;
    transposeNumber?: string;
    transOrCapo?: string;
}

export const InstrumentRoute = ({ selected, title, text, transposeNumber,transOrCapo }: InstrumentRouteProps) => {
    return (
        <View className='mt-6 flex-1'>
            <View className={`flex-row border ${selected ? 'border-[#31d1a1] bg-[#12271f]' : 'border-[#293240] bg-[#151922]'} h-20 rounded-2xl items-center justify-between px-6 py-6`}>
                <View className={`w-6 h-6 border ${selected ? 'border-[#31d1a1]':  'border-[#667387]'} rounded-full items-center justify-center`}>
                    <View className={`w-4 h-4 rounded-2xl ${selected ? ' bg-[#31d1a1]': 'bg-transparent'}`} />
                </View>
                <View className='flex'>
                    <View className='flex-row gap-2'>
                        <Text className='text-white pl-4 text-2xl font-bold'>Play</Text>
                        <Text className='text-white text-2xl font-bold'>{title}</Text>
                        <Text className='text-white text-2xl font-bold'>Major</Text>
                    </View>
                    <Text className='text-gray-400 pl-4 text-xl'>{text}</Text>
                </View>
                <View className='items-center'>
                    <Text className='text-gray-400 font-bold text-xl'>{transOrCapo}</Text>
                    <Text className='text-[#31d1a1] text-3xl font-extrabold'>{transposeNumber}</Text>
                </View>
            </View>
        </View>
    )
}
