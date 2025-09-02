import React, { createContext, useContext, useState, ReactNode } from 'react';
import { chatAgentService } from '../services/ChatAgentService';
import { mcpService } from '../mcp/McpService';
import { terminalService } from '../services/TerminalService';
import { useTheme } from '../themes/ThemeContext';

// Define the context type
interface AppContextType {
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  showMcpPanel: boolean;
  toggleMcpPanel: () => void;
  activePage: string;
  setActivePage: (page: string) => void;
  chatAgentService: typeof chatAgentService;
  mcpService: typeof mcpService;
  terminalService: typeof terminalService;
}

// Create the context
const AppContext = createContext<AppContextType | undefined>(undefined);

// Create the provider component
export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const { theme, toggleTheme } = useTheme();
  const [showMcpPanel, setShowMcpPanel] = useState(false);
  const [activePage, setActivePage] = useState('chat'); // Default to chat page

  const toggleMcpPanel = () => {
    setShowMcpPanel(!showMcpPanel);
  };

  const contextValue: AppContextType = {
    theme,
    toggleTheme,
    showMcpPanel,
    toggleMcpPanel,
    activePage,
    setActivePage,
    chatAgentService,
    mcpService,
    terminalService
  };

  return (
    <AppContext.Provider value={contextValue}>
      {children}
    </AppContext.Provider>
  );
};

// Create a custom hook to use the context
export const useAppContext = (): AppContextType => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};
