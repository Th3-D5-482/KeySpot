
import { MaterialCommunityIcons } from '@expo/vector-icons'
import type { ComponentProps } from 'react'
import { Text, View } from 'react-native'

type InstrumentSelectionProps = {
  instrumentName?: string
  instrumentDescription?: string
  instrumentIcon?: ComponentProps<typeof MaterialCommunityIcons>['name']
  selected?: boolean
}

export const InstrumentSelection = ({
  instrumentName,
  instrumentDescription,
  instrumentIcon = 'piano',
  selected = false,
}: InstrumentSelectionProps) => {

  return (
    <View
      className={`
        flex-1 min-h-[142px] rounded-2xl border p-3.5
        justify-between
        ${selected
          ? 'bg-[#112b22] border-[#30d394]'
          : 'bg-[#191f29] border-[#2a323e]'
        }
      `}
    >

      {/* Icon and Selection Indicator */}
      <View className="flex-row items-start justify-between">

        <View
          className={`
            w-11 h-11 rounded-xl items-center justify-center
            ${selected ? 'bg-[#1c4936]' : 'bg-[#252d39]'}
          `}
        >
          <MaterialCommunityIcons
            name={instrumentIcon}
            size={25}
            color={selected ? '#30d394' : '#a0a9b7'}
          />
        </View>

        {selected && (
          <View className="w-5 h-5 rounded-full bg-[#30d394] items-center justify-center">
            <MaterialCommunityIcons
              name="check"
              size={13}
              color="#07150f"
            />
          </View>
        )}

      </View>

      {/* Instrument Details */}
      <View className="mt-3">
        <Text className="text-white text-base font-bold">
          {instrumentName}
        </Text>

        <Text className="text-[#929baa] text-xs mt-1">
          {instrumentDescription}
        </Text>
      </View>

    </View>
  )
}
