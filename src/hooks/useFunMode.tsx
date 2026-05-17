import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';

const STORAGE_KEY = 'umz_fun_mode';

interface FunModeValue {
  funMode: boolean;
  toggleFunMode: () => void;
  setFunMode: (value: boolean) => void;
}

const FunModeContext = createContext<FunModeValue | null>(null);

export function FunModeProvider({ children }: { children: ReactNode }) {
  const [funMode, setFunModeState] = useState<boolean>(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored === '1') setFunModeState(true);
    } catch {
      /* ignore */
    }
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (funMode) {
      root.setAttribute('data-fun', 'on');
    } else {
      root.removeAttribute('data-fun');
    }
    try {
      localStorage.setItem(STORAGE_KEY, funMode ? '1' : '0');
    } catch {
      /* ignore */
    }
  }, [funMode]);

  const setFunMode = useCallback((value: boolean) => {
    setFunModeState(value);
  }, []);

  const toggleFunMode = useCallback(() => {
    setFunModeState((v) => !v);
  }, []);

  const value = useMemo(
    () => ({ funMode, toggleFunMode, setFunMode }),
    [funMode, toggleFunMode, setFunMode],
  );

  return (
    <FunModeContext.Provider value={value}>{children}</FunModeContext.Provider>
  );
}

export function useFunMode(): FunModeValue {
  const ctx = useContext(FunModeContext);
  if (!ctx) {
    throw new Error('useFunMode must be used inside <FunModeProvider>');
  }
  return ctx;
}
