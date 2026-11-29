import { Header } from '@/components/others/Header'
import { Ionicons } from '@expo/vector-icons'
import { Pressable, ScrollView, Text, View } from 'react-native'
import { Footer } from '../others/Footer'
import { InstrumentRoute } from './InstrumentRoute'
import { InstrumentType } from './InstrumentType'

type BestRouteyProps = {
  isKeyboard?: boolean
  isGuitar?: boolean
  selectInstrument?: () => void;
  backFunction?: () => void;
  isKeboardRoute?: boolean;
  funKeyboardRoute1?: () => void;
  funKeyboardRoute2?: () => void;
  funKeyboardRoute3?: () => void;
  funKeyboardRoute4?: () => void;
  funKeyboardRoute5?: () => void;
  keyboardRoute1?: boolean;
  keyboardRoute2?: boolean;
  keyboardRoute3?: boolean;
  keyboardRoute4?: boolean;
  keyboardRoute5?: boolean;
}

export const BestRoutey = ({ isKeyboard, isGuitar, selectInstrument, backFunction, isKeboardRoute, funKeyboardRoute1, funKeyboardRoute2,funKeyboardRoute3,funKeyboardRoute4,funKeyboardRoute5, keyboardRoute1,keyboardRoute2,keyboardRoute3,keyboardRoute4,keyboardRoute5 }: BestRouteyProps) => {

  return (
    <View className="flex-1">
      <ScrollView>
        <Header
          title="Play Your Way"
          showBackButton={true}
          onBackFunction={backFunction}
        />
        <View className='mt-6'>
          <Text className='text-gray-400 text-xl font-bold'>ROUTE FINDER</Text>
          <Text className='text-white text-4xl pt-5 font-extrabold'>Reach your detected key</Text>
          <Text className='text-gray-400 pt-5'>Choose your instrument. We'll find an easy way to play along.</Text>
        </View>
        <View className='mt-6 h-40 border border-[rgb(40,91,75)] rounded-[28px] px-5 py-8 bg-[#151922] flex-row justify-between items-center gap-4'>
          <View className='border border-[#1a3b30] w-16 h-16 rounded-2xl bg-[#1a3b30] items-center justify-center'>
            <Ionicons name='musical-note' size={30} color="white" />
          </View>
          <View className='flex-1 absolute left-24 top-6 ml-4 '>
            <Text className='text-gray-400 text-lg font-bold'>DETECTED KEY • MAJOR</Text>
            <Text className='text-white text-6xl pt-2 font-extrabold'>C</Text>
          </View>
          <View className='flex-row border border-[#1a3b30] rounded-full bg-[#1a3b30] px-2 py-2 items-center justify-center'>
            <View className='w-2 h-2 bg-[#31d1a1] rounded-full mr-2' />
            <Text className='text-[#31d1a1] text-sm font-bold'>KEY FOUND</Text>
          </View>
        </View>
        <View className='mt-6 border border-[#293240] rounded-2xl h-20 bg-[#151922] flex-row px-2 py-2'>
          <Pressable className='flex-row' onPress={selectInstrument}>
            <InstrumentType icon={<Ionicons name='musical-notes' size={20} color='white' />} title='Keyboard' selected={isKeyboard} />
            <InstrumentType icon={<Ionicons name='musical-notes' size={20} color='white' />} title='Guitar' selected={isGuitar} />
          </Pressable>
        </View>
        <View className='mt-6 gap-2'>
          <Text className='text-white text-3xl'>Keyboard routes</Text>
          <Text className='text-gray-400'>Play a familar key shape, then set keyboard tranpose.</Text>
        </View>
        <Pressable onPress={funKeyboardRoute1}>
          <InstrumentRoute selected={keyboardRoute1} title='D' text='Easy-white-key shape' transposeNumber='+6' transOrCapo='Transpose' />
          </Pressable>
          <Pressable onPress={funKeyboardRoute2}>
          <InstrumentRoute selected={keyboardRoute2} title='A' text='Easy-white-key shape' transposeNumber='-1' transOrCapo='Transpose' />
          </Pressable>
          <Pressable onPress={funKeyboardRoute3}>
          <InstrumentRoute selected={keyboardRoute3} title='E' text='Comfotable hand position' transposeNumber='+4' transOrCapo='Transpose' />
          </Pressable>
          <Pressable onPress={funKeyboardRoute4}>
          <InstrumentRoute selected={keyboardRoute4} title='E' text='Comfotable hand position' transposeNumber='+4' transOrCapo='Transpose' />
          </Pressable>
          <Pressable onPress={funKeyboardRoute5}>
          <InstrumentRoute selected={keyboardRoute5} title='E' text='Comfotable hand position' transposeNumber='+4' transOrCapo='Transpose' />
        </Pressable>
        <View className='mt-8 gap-2'>
          <Text className='text-white text-3xl'>Guitar capo routes</Text>
          <Text className='text-gray-400'>Keep your open chord shapes. A capo raises the sounding key.</Text>
        </View>
        <InstrumentRoute selected={keyboardRoute3} title='E' text='Comfotable hand position' transposeNumber='+4' transOrCapo='CAPO FRET' />
        <InstrumentRoute selected={keyboardRoute3} title='E' text='Comfotable hand position' transposeNumber='+4' transOrCapo='CAPO FRET' />
        <InstrumentRoute selected={keyboardRoute3} title='E' text='Comfotable hand position' transposeNumber='+4' transOrCapo='CAPO FRET' />
        <InstrumentRoute selected={keyboardRoute3} title='E' text='Comfotable hand position' transposeNumber='+4' transOrCapo='CAPO FRET' />
        <InstrumentRoute selected={keyboardRoute3} title='E' text='Comfotable hand position' transposeNumber='+4' transOrCapo='CAPO FRET' />
        <Footer />
      </ScrollView>
    </View>
  )
}