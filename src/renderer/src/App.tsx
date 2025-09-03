import React from 'react';
import { AppProvider, useAppContext } from './contexts/AppContext';
import { ThemeProvider } from './themes/ThemeContext';
import Chat from './components/Chat';
import McpPanel from './mcp/McpPanel';
import Container from './components/Container';
import './App.css';
import './themes/vscode-theme.css';

const AppContent: React.FC = () => {
  const { showMcpPanel, activePage } = useAppContext();

  return (
    <Container className="App" variant="flex" direction="row" role="application">
      {activePage === 'chat' && <Chat style={{ width: '100%', height: '100%' }} />}
      {showMcpPanel && <McpPanel />}
    </Container>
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
