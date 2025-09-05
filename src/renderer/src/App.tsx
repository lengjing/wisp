import React from 'react';
import Chat from './components/Chat';
import { ThemeProvider } from './contexts/ThemeContext';

import './App.css';

const App: React.FC = () => {
  return (
    <ThemeProvider>
      <div className="app-container">
        <Chat />
      </div>
    </ThemeProvider>
  );
};

export default App;
