
import type { ReactNode } from 'react'
import { Text, View } from 'react-native'

type InstrumentTypeProps = {
  icon?: ReactNode
  title?: string
  selected?: boolean
}

export const InstrumentType = ({
  icon,
  title,
  selected,
}: InstrumentTypeProps) => {

  return (
    <View
      className={`flex-row flex-1 h-12 justify-center items-center gap-2 rounded-xl ${
        selected
          ? 'bg-[#202632] border border-[#303A49]'
          : 'bg-transparent border border-transparent'
      }`}
    >

      {icon}

      <Text
        className={`text-[14px] ${
          selected
            ? 'text-white font-bold'
            : 'text-[#8491A5] font-semibold'
        }`}
      >
        {title}
      </Text>

    </View>
  )
}
