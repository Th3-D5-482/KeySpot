import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type PropsWithChildren,
} from "react";

const INSTRUMENT_PREFERENCE_KEY = "keyspot.preferredInstrument";

type InstrumentPreferenceValue = {
  isKeyboard: boolean;
  isLoaded: boolean;
  setIsKeyboard: (isKeyboard: boolean) => void;
};

const InstrumentPreferenceContext =
  createContext<InstrumentPreferenceValue | null>(null);

export function InstrumentPreferenceProvider({
  children,
}: PropsWithChildren) {
  const [isKeyboard, setIsKeyboardState] = useState(true);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    let isActive = true;

    const loadPreference = async () => {
      try {
        const preference = await AsyncStorage.getItem(
          INSTRUMENT_PREFERENCE_KEY
        );

        if (isActive && preference === "guitar") {
          setIsKeyboardState(false);
        } else if (isActive && preference === "keyboard") {
          setIsKeyboardState(true);
        } else if (isActive && preference !== null) {
          console.warn("Ignoring invalid saved instrument preference.");
        }
      } catch (error) {
        console.error("Could not load preferred instrument.", error);
      } finally {
        if (isActive) {
          setIsLoaded(true);
        }
      }
    };

    void loadPreference();

    return () => {
      isActive = false;
    };
  }, []);

  const setIsKeyboard = useCallback((selectedIsKeyboard: boolean) => {
    setIsKeyboardState(selectedIsKeyboard);

    void AsyncStorage.setItem(
      INSTRUMENT_PREFERENCE_KEY,
      selectedIsKeyboard ? "keyboard" : "guitar"
    ).catch((error) => {
      console.error("Could not save preferred instrument.", error);
    });
  }, []);

  const value = useMemo(
    () => ({ isKeyboard, isLoaded, setIsKeyboard }),
    [isKeyboard, isLoaded, setIsKeyboard]
  );

  return (
    <InstrumentPreferenceContext.Provider value={value}>
      {children}
    </InstrumentPreferenceContext.Provider>
  );
}

export function useInstrumentPreference() {
  const context = useContext(InstrumentPreferenceContext);

  if (!context) {
    throw new Error(
      "useInstrumentPreference must be used within InstrumentPreferenceProvider."
    );
  }

  return context;
}
