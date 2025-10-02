import React, { createContext, useContext, ReactNode, useEffect, useState } from 'react';
import { useColorScheme } from 'react-native';
import { ThemeColors, lightTheme, darkTheme } from '../view/styles/main';

interface ThemeContextType {
  theme: ThemeColors;
  mode: 'light' | 'dark' | 'system';
  setMode: (newMode: 'light' | 'dark' | 'system') => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  const colorScheme = useColorScheme();
  const [mode, setMode] = useState<'light' | 'dark' | 'system'>('system');
  let theme = colorScheme === 'dark' ? darkTheme : lightTheme;
  
  useEffect(() => {
    if (mode === 'system') {
      theme = colorScheme === 'dark' ? darkTheme : lightTheme;
    } else {
      theme = mode === 'dark' ? darkTheme : lightTheme;
    }
  }, [mode, setMode, colorScheme]);

  return (
    <ThemeContext.Provider value={{ theme, mode, setMode }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) throw new Error('useTheme must be used within ThemeProvider');
  return { ...context.theme, setTheme: context.setMode, theme: context.mode };
};