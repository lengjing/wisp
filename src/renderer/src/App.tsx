import React, { useEffect } from 'react';
import { AppProvider, useAppContext } from './contexts/AppContext';
import { ThemeProvider } from './themes/ThemeContext';
import Chat from './components/Chat';
import McpPanel from './mcp/McpPanel';
import Sidebar from './components/Sidebar';
import Container from './components/Container';
import './App.css';
import './themes/vscode-theme.css';

const AppContent: React.FC = () => {
  const { showMcpPanel, activePage, setActivePage } = useAppContext();

  return (
    <Container className="App" variant="flex" direction="row" role="application">
      <Sidebar activePage={activePage} onPageChange={setActivePage} />
      <Container className="main-content" variant="flex" role="main">
        <Chat style={{display: activePage === 'chat' ? 'flex' : 'none', width: '100%', height: '100%'}} />
        {showMcpPanel && <McpPanel />}
      </Container>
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
