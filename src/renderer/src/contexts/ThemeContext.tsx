import { FluentProvider } from '@fluentui/react-components';
import React, { createContext, useContext, useState, PropsWithChildren } from 'react';
import { vscodeDarkTheme, vscodeLightTheme } from '../themes/vscodeTheme';

type Theme = 'vscode-dark' | 'vscode-light';

interface ThemeContextType {
  theme: Theme;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider: React.FC<PropsWithChildren> = ({ children }) => {
  const [theme, setTheme] = useState<Theme>('vscode-light');

  const toggleTheme = () => {
    setTheme(prev => prev === 'vscode-dark' ? 'vscode-light' : 'vscode-dark');
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      <FluentProvider theme={theme === 'vscode-dark' ? vscodeDarkTheme : vscodeLightTheme}>
        {children}
      </FluentProvider>
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};
