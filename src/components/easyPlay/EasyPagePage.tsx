import { Header } from '@/components/others/Header'
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons'
import { Pressable, Text, View } from 'react-native'
import { InstrumentSelection } from './InstrumentSelection'

type EasyPagePageProps = {
  isKeyboardSelected?: boolean
  setIsKeyboardSelected?: (value: boolean) => void
  switchInstrument?: () => void
}

export const EasyPagePage = ({ isKeyboardSelected, setIsKeyboardSelected, switchInstrument }: EasyPagePageProps) => {
  return (
    <View className='flex-1'>
      <Header title='Easy Play' showBackButton={false} />
      <View className='flex-1 mt-6 px-5 border border-[#272c35] bg-[#12171f] rounded-3xl p-4'>
        <View className='self-center border border-[#13573a] bg-[#092419] items-center justify-center rounded-3xl p-4 h-20 w-20 '>
          <Ionicons name='calendar' size={40} color='#fff' />
        </View>
        <View className='mt-4 items-center gap-3'>
          <Text className='text-white font-bold text-2xl'>Find Your Best Route</Text>
          <Text className='text-gray-400 text-lg'>Get an easier key to play on your instrument.</Text>
        </View>
        <View className='mt-6 border border-[#1a1e25] bg-[#181e26] p-4 rounded-2xl w-full flex-row gap-3'>
          <View className='flex border border-[#143028] w-14 h-14 rounded-full bg-[#143028] items-center justify-center'>
            <Ionicons name='musical-note' size={20} color='#2acd8b' />
          </View>
          <View className='w-0.5 bg-gray-400' />
          <View className='flex-1'>
            <Text className='text-gray-400 text-lg'>Detected Key</Text>
            <Text className='text-white font-bold text-lg'>D# / Eb Major</Text>
          </View>
          <Pressable className='flex-row border border-[#143029] rounded-full bg-[#143029] p-4 gap-2 items-center justify-center'>
            <Ionicons name='pencil' size={18} color='#2dd18b' />
            <Text className='text-[#2dd18b] font-bold'>Change</Text>
          </Pressable>
        </View>
        <View className='mt-6 flex-row gap-2'>
          <MaterialCommunityIcons name="piano" size={20} color="#8c96a6" />
          <Text className='text-gray-400 font-bold'>INSTRUMENT</Text>
        </View>
        <View className='flex-row mt-6 gap-3'>
          <Pressable onPress ={switchInstrument}>
            <InstrumentSelection instrumentName="Keyboard" instrumentDescription="Find easy keys for piano" instrumentIcon="piano" selected={isKeyboardSelected} />
          </Pressable>
          <Pressable onPress ={switchInstrument}>
            <InstrumentSelection instrumentName="Guitar" instrumentDescription="Get capo suggestions" instrumentIcon="guitar-acoustic" selected={!isKeyboardSelected} />
          </Pressable>
        </View>
      </View>
    </View>
  )
}