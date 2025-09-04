import React from 'react';
import { AppProvider, useAppContext } from './contexts/AppContext';
import { ThemeProvider, useTheme } from './themes/ThemeContext';
// Import Fluent UI components
import { FluentProvider } from '@fluentui/react-components';
import { getFluentTheme } from './themes/fluentTheme';
import Chat from './components/Chat';
import McpPanelFluent from './mcp/McpPanelFluent';
import './App.css';

const AppContent: React.FC = () => {
  const { showMcpPanel, activePage } = useAppContext();
  const { theme } = useTheme();

  // Use custom VS Code theme based on current theme
  const fluentTheme = getFluentTheme(theme);

  return (
    <FluentProvider theme={fluentTheme}>
      <div className="App" role="application" style={{ display: 'flex', width: '100%', height: '100%' }}>
        {activePage === 'chat' && (
          <Chat style={{ width: '100%', height: '100%' }} />
        )}
        {showMcpPanel && <McpPanelFluent />}
      </div>
    </FluentProvider>
  );
};

const App: React.FC = () => {
  return (
    <ThemeProvider>
      <AppProvider>
        <AppContent />
      </AppProvider>
    </ThemeProvider>
  );
};

export default App;
