import React from 'react';
import { Button, FluentProvider, webDarkTheme, webLightTheme } from '@fluentui/react-components';
import { useTheme } from './ThemeContext';

// This is a simple test component to verify theme switching works
const ThemeTestComponent: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  const fluentTheme = theme === 'dark' ? webDarkTheme : webLightTheme;

  return (
    <FluentProvider theme={fluentTheme}>
      <div style={{ padding: '20px' }}>
        <h2>Theme Test</h2>
        <p>Current theme: {theme}</p>
        <Button onClick={toggleTheme}>Toggle Theme</Button>
      </div>
    </FluentProvider>
  );
};

export default ThemeTestComponent;
