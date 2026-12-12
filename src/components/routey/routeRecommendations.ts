const NOTE_NAMES = [
  "C",
  "C# / Db",
  "D",
  "D# / Eb",
  "E",
  "F",
  "F# / Gb",
  "G",
  "G# / Ab",
  "A",
  "A# / Bb",
  "B",
]

const KEYBOARD_KEYS = ["C", "G", "D", "A", "E"]
const GUITAR_OPEN_SHAPES = ["G", "C", "D", "A", "E"]
const GUITAR_BARRE_SHAPES = ["F", "B"]
const MAX_GUITAR_CAPO_FRET = 7

export type RouteRecommendation = {
  key: string
  adjustment: number
  isBarre?: boolean
}

const getKeyIndex = (key: string) =>
  NOTE_NAMES.findIndex(
    (note) => note === key.trim() || note.split(" / ").includes(key.trim()),
  )

export const isSameKey = (firstKey: string, secondKey: string) => {
  const firstKeyIndex = getKeyIndex(firstKey)

  return firstKeyIndex >= 0 && firstKeyIndex === getKeyIndex(secondKey)
}

const getSignedSemitones = (semitones: number) =>
  semitones > 6 ? semitones - 12 : semitones

export const getRouteRecommendations = (
  detectedKey: string | undefined,
  isGuitar: boolean,
): RouteRecommendation[] => {
  if (!detectedKey) {
    return []
  }

  const targetKey = getKeyIndex(detectedKey)

  if (targetKey < 0) {
    return []
  }

  const keys = isGuitar
    ? [...GUITAR_OPEN_SHAPES, ...GUITAR_BARRE_SHAPES]
    : KEYBOARD_KEYS

  return keys
    .map((key, index) => {
      const sourceKey = getKeyIndex(key)
      const semitones = (targetKey - sourceKey + 12) % 12

      return {
        key,
        adjustment: isGuitar ? semitones : getSignedSemitones(semitones),
        isBarre: isGuitar && index >= GUITAR_OPEN_SHAPES.length,
        preference: index,
      }
    })
    .filter(
      (route) =>
        !isGuitar || route.adjustment <= MAX_GUITAR_CAPO_FRET,
    )
    .sort((a, b) => {
      if (isGuitar && a.isBarre !== b.isBarre) {
        return a.isBarre ? 1 : -1
      }

      const aEffort = isGuitar ? a.adjustment : Math.abs(a.adjustment)
      const bEffort = isGuitar ? b.adjustment : Math.abs(b.adjustment)
      return aEffort - bEffort || a.preference - b.preference
    })
    .slice(0, 5)
    .map(({ key, adjustment, isBarre }) => ({ key, adjustment, isBarre }))
}
