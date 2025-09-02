import React, { useState, useEffect, useRef } from 'react';
import { useAppContext } from '../contexts/AppContext';
import ChatHeader from './ChatHeader';
import ChatInput from './ChatInput';
import ChatMessages from './ChatMessages';
import Container from '../components/Container';
import './Chat.css';
import '../themes/vscode-theme.css';

interface Message {
  id: string;
  content: string;
  role: 'user' | 'assistant' | 'system';
  timestamp: Date;
  agent?: string;
  status?: 'optimizing' | 'working' | 'done';
}

interface ChatProps {
  style?: React.CSSProperties;
}

const Chat: React.FC<ChatProps> = ({ style }) => {
  const { chatAgentService, terminalService } = useAppContext();
  const [messages, setMessages] = useState<Message[]>([]);
  const [selectedAgent, setSelectedAgent] = useState<string>('agent');
  const [agents, setAgents] = useState<any[]>([]);
  const [isWorking, setIsWorking] = useState(false);
  const chatContainerRef = useRef<HTMLDivElement>(null);

  // Load agents on component mount
  useEffect(() => {
    setAgents(chatAgentService.getAgents());
  }, [chatAgentService]);

  // Handle keyboard shortcuts for agent selection
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      // Ctrl+Shift+I for Agent mode
      if (event.ctrlKey && event.shiftKey && event.key === 'I') {
        setSelectedAgent('agent');
        event.preventDefault();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  // Handle menu events
  useEffect(() => {
    const handleNewChat = () => {
      setMessages([]);
    };

    const handleSaveChat = () => {
      // Logic to save chat
      console.log('Saving chat...');
      alert('Chat saved');
    };

    const handleOpenSettings = () => {
      // Logic to open settings
      console.log('Opening settings...');
      alert('Settings would open here');
    };

    const handleClearChat = () => {
      setMessages([]);
    };

    const handleSwitchMode = (mode: string) => {
      setSelectedAgent(mode);
    };

    // Add event listeners for menu events
    if (window.api) {
      window.api.ipcRenderer.on('new-chat', handleNewChat);
      window.api.ipcRenderer.on('save-chat', handleSaveChat);
      window.api.ipcRenderer.on('open-settings', handleOpenSettings);
      window.api.ipcRenderer.on('clear-chat', handleClearChat);
      window.api.ipcRenderer.on('switch-mode', handleSwitchMode);
    }

    // Cleanup
    return () => {
      if (window.api) {
        window.api.ipcRenderer.on('new-chat', handleNewChat)();
        window.api.ipcRenderer.on('save-chat', handleSaveChat)();
        window.api.ipcRenderer.on('open-settings', handleOpenSettings)();
        window.api.ipcRenderer.on('clear-chat', handleClearChat)();
        window.api.ipcRenderer.on('switch-mode', handleSwitchMode)();
      }
    };
  }, []);

  const handleSend = async (message: string) => {
    setIsWorking(true);

    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      content: message,
      role: 'user',
      timestamp: new Date(),
      agent: selectedAgent
    };

    setMessages(prev => [...prev, userMessage]);

    // Handle special commands
    if (message.startsWith('/')) {
      await handleSpecialCommand(message);
      setIsWorking(false);
      return;
    }

    // Show working state
    const workingMessage: Message = {
      id: (Date.now() + 1).toString(),
      content: '',
      role: 'assistant',
      timestamp: new Date(),
      agent: selectedAgent,
      status: 'working'
    };

    setMessages(prev => [...prev, workingMessage]);

    // Get AI response based on selected agent
    try {
      // Simulate "Optimizing tool selection..." status
      const optimizingMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: '',
        role: 'assistant',
        timestamp: new Date(),
        agent: selectedAgent,
        status: 'optimizing'
      };

      setMessages(prev => {
        // Remove the working message
        const filtered = prev.filter(m => m.id !== workingMessage.id);
        return [...filtered, optimizingMessage];
      });

      // Wait for "optimization" to complete
      await new Promise(resolve => setTimeout(resolve, 1000));

      const response = await chatAgentService.sendMessage(selectedAgent, message);

      // Final response
      const aiMessage: Message = {
        id: (Date.now() + 2).toString(),
        content: response,
        role: 'assistant',
        timestamp: new Date(),
        agent: selectedAgent,
        status: 'done'
      };

      setMessages(prev => {
        // Remove the optimizing message
        const filtered = prev.filter(m => m.id !== optimizingMessage.id);
        return [...filtered, aiMessage];
      });
    } catch (error) {
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: 'Sorry, I encountered an error processing your request.',
        role: 'assistant',
        timestamp: new Date(),
        agent: selectedAgent
      };

      setMessages(prev => {
        // Remove the working or optimizing message
        const filtered = prev.filter(m => m.id !== workingMessage.id);
        return [...filtered, errorMessage];
      });
    } finally {
      setIsWorking(false);
    }
  };

  const handleSpecialCommand = async (command: string) => {
    const commandParts = command.substring(1).split(' ');
    const commandName = commandParts[0];
    const commandArgs = commandParts.slice(1).join(' ');

    try {
      let response = '';

      switch (commandName) {
        case 'terminal':
        case 'explain':
          response = await terminalService.explainTerminalCommand(commandArgs);
          break;
        case 'fix':
          const fixes = await terminalService.generateTerminalFixes(commandArgs);
          response = `Here are some suggestions to fix the issue with "${commandArgs}":\n\n${fixes.map((fix, i) => `${i + 1}. ${fix}`).join('\n')}`;
          break;
        case 'commit':
          response = await terminalService.generateCommitMessage(commandArgs);
          response = `Here's a suggested commit message:\n\n${response}`;
          break;
        case 'clear':
          setMessages([]);
          return;
        case 'generate':
          response = `I'll generate code based on your request: ${commandArgs}\n\nHere's a sample implementation:\n\n\`\`\`typescript\n// Your generated code would go here\nconsole.log("Hello, world!");\n\`\`\``;
          break;
        case 'test':
          response = `I'll generate unit tests for: ${commandArgs}\n\nHere's a sample test:\n\n\`\`\`typescript\ndescribe('${commandArgs}', () => {\n  it('should work correctly', () => {\n    // Your test implementation\n    expect(true).toBe(true);\n  });\n});\n\`\`\``;
          break;
        case 'refactor':
          response = `I'll help refactor your code: ${commandArgs}\n\nHere are some suggestions:\n1. Extract complex logic into separate functions\n2. Use more descriptive variable names\n3. Remove any duplicate code\n4. Consider using design patterns where appropriate`;
          break;
        default:
          response = `Unknown command: ${commandName}. Available commands: /terminal, /explain, /fix, /commit, /clear, /generate, /test, /refactor`;
      }

      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: response,
        role: 'assistant',
        timestamp: new Date(),
        agent: 'terminal'
      };
      setMessages(prev => [...prev, aiMessage]);
    } catch (error) {
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: `Sorry, I encountered an error processing the command: ${command}`,
        role: 'assistant',
        timestamp: new Date(),
        agent: 'terminal'
      };
      setMessages(prev => [...prev, errorMessage]);
    }
  };

  return (
    <Container
      className="vs-chat"
      style={style}
      ref={chatContainerRef}
      role="main"
      aria-label="Chat interface"
      variant="flex"
    >
      <ChatHeader />
      <ChatMessages messages={messages} />
      <ChatInput
        onSend={handleSend}
        isWorking={isWorking}
        selectedAgent={selectedAgent}
        onAgentChange={setSelectedAgent}
      />
    </Container>
  );
};

export default Chat;
