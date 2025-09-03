import React, { useState, useEffect, useRef } from 'react';
import { useAppContext } from '../contexts/AppContext';
import ChatHeader from './ChatHeader';
import ChatInput from './ChatInput';
import ChatMessages from './ChatMessages';
import Container from '../components/Container';
import './Chat.css';
import '../themes/vscode-theme.css';
import { ChatMessage } from '@shared/types/message';
import { ChatSession, ChatSessionWithMessages } from '../services/SessionService';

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
  const {
    chatAgentService,
    terminalService,
    sessionService,
    sessions,
    setSessions,
    currentSessionId,
    setCurrentSessionId
  } = useAppContext();
  const [messages, setMessages] = useState<Message[]>([]);
  const [selectedAgent, setSelectedAgent] = useState<string>('agent');
  const [agents, setAgents] = useState<any[]>([]);
  const [isWorking, setIsWorking] = useState(false);
  const chatContainerRef = useRef<HTMLDivElement>(null);

  // Load agents on component mount
  useEffect(() => {
    setAgents(chatAgentService.getAgents());
  }, [chatAgentService]);

  // Load messages when currentSessionId changes
  useEffect(() => {
    const loadSessionMessages = async () => {
      if (currentSessionId) {
        try {
          if (window.api?.ipcRenderer?.invoke) {
            const sessionWithMessages = await window.api.ipcRenderer.invoke('session:get-with-messages', currentSessionId) as ChatSessionWithMessages | null;
            if (sessionWithMessages) {
              // Convert ChatMessage to Message
              const convertedMessages = sessionWithMessages.messages.map(msg => ({
                id: msg.id,
                content: msg.content,
                role: msg.role,
                timestamp: new Date(msg.timestamp), // Convert string to Date
                agent: 'agent' // Default agent, could be stored in session
              }));
              setMessages(convertedMessages);
            }
          }
        } catch (error) {
          console.error('Failed to load session messages:', error);
        }
      } else {
        setMessages([]);
      }
    };

    loadSessionMessages();
  }, [currentSessionId]);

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
    const handleNewChat = async () => {
      // Save current session if it has messages
      if (messages.length > 0 && currentSessionId) {
        try {
          // Convert Message to ChatMessage
          const chatMessages: ChatMessage[] = messages.map(msg => ({
            id: msg.id,
            content: msg.content,
            role: msg.role,
            timestamp: msg.timestamp.toISOString(), // Convert Date to string
            tools: [],
            resources: []
          }));

          // Add messages to existing session
          await sessionService.addMessagesToSession(currentSessionId, chatMessages);

          // Update sessions list
          const updatedSessions = await sessionService.getAllSessions();
          setSessions(updatedSessions);
        } catch (error) {
          console.error('Failed to save session:', error);
        }
      }

      // Start a new chat
      setMessages([]);
      setCurrentSessionId(null);
    };

    const handleSaveChat = async () => {
      // Logic to save chat
      if (messages.length > 0) {
        try {
          if (currentSessionId) {
            // Add messages to existing session
            const chatMessages: ChatMessage[] = messages.map(msg => ({
              id: msg.id,
              content: msg.content,
              role: msg.role,
              timestamp: msg.timestamp.toISOString(), // Convert Date to string
              tools: [],
              resources: []
            }));

            await sessionService.addMessagesToSession(currentSessionId, chatMessages);

            // Update sessions list
            const updatedSessions = await sessionService.getAllSessions();
            setSessions(updatedSessions);
          } else {
            // Convert Message to ChatMessage
            const chatMessages: ChatMessage[] = messages.map(msg => ({
              id: msg.id,
              content: msg.content,
              role: msg.role,
              timestamp: msg.timestamp.toISOString(), // Convert Date to string
              tools: [],
              resources: []
            }));

            // Create a new session
            const newSession = await sessionService.createSession(chatMessages);

            // Update sessions list
            const updatedSessions = await sessionService.getAllSessions();
            setSessions(updatedSessions);
            setCurrentSessionId(newSession.id);
          }
          console.log('Chat saved');
          alert('Chat saved');
        } catch (error) {
          console.error('Failed to save session:', error);
        }
      }
    };

    const handleOpenSettings = () => {
      // Logic to open settings
      console.log('Opening settings...');
      alert('Settings would open here');
    };

    const handleClearChat = () => {
      setMessages([]);
      setCurrentSessionId(null);
    };

    const handleSwitchMode = (mode: string) => {
      setSelectedAgent(mode);
    };

    // Add event listeners for menu events
    const removeNewChatListener = window.api?.ipcRenderer?.on('new-chat', handleNewChat);
    const removeSaveChatListener = window.api?.ipcRenderer?.on('save-chat', handleSaveChat);
    const removeOpenSettingsListener = window.api?.ipcRenderer?.on('open-settings', handleOpenSettings);
    const removeClearChatListener = window.api?.ipcRenderer?.on('clear-chat', handleClearChat);
    const removeSwitchModeListener = window.api?.ipcRenderer?.on('switch-mode', handleSwitchMode);

    // Cleanup
    return () => {
      // Call the cleanup functions returned by the on() method
      if (removeNewChatListener) removeNewChatListener();
      if (removeSaveChatListener) removeSaveChatListener();
      if (removeOpenSettingsListener) removeOpenSettingsListener();
      if (removeClearChatListener) removeClearChatListener();
      if (removeSwitchModeListener) removeSwitchModeListener();
    };
  }, [messages, currentSessionId, sessionService, setSessions, setCurrentSessionId]);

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

    const newMessages = [...messages, userMessage];
    setMessages(newMessages);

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

    const workingMessages = [...newMessages, workingMessage];
    setMessages(workingMessages);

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

      const optimizingMessages = [...newMessages, optimizingMessage];
      setMessages(optimizingMessages);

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

      const finalMessages = [...newMessages, aiMessage];
      setMessages(finalMessages);

      // Auto-save the chat after each message
      try {
        if (currentSessionId) {
          // Add messages to existing session
          const chatMessages: ChatMessage[] = finalMessages.map(msg => ({
            id: msg.id,
            content: msg.content,
            role: msg.role,
            timestamp: msg.timestamp.toISOString(), // Convert Date to string
            tools: [],
            resources: []
          }));

          await sessionService.addMessagesToSession(currentSessionId, chatMessages);

          // Update sessions list
          const updatedSessions = await sessionService.getAllSessions();
          setSessions(updatedSessions);
        } else {
          // Convert Message to ChatMessage
          const chatMessages: ChatMessage[] = finalMessages.map(msg => ({
            id: msg.id,
            content: msg.content,
            role: msg.role,
            timestamp: msg.timestamp.toISOString(), // Convert Date to string
            tools: [],
            resources: []
          }));

          // Create a new session
          const newSession = await sessionService.createSession(chatMessages);

          // Update sessions list
          const updatedSessions = await sessionService.getAllSessions();
          setSessions(updatedSessions);
          setCurrentSessionId(newSession.id);
        }
      } catch (error) {
        console.error('Failed to save session:', error);
      }
    } catch (error) {
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: 'Sorry, I encountered an error processing your request.',
        role: 'assistant',
        timestamp: new Date(),
        agent: selectedAgent
      };

      const errorMessages = [...newMessages, errorMessage];
      setMessages(errorMessages);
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
      const updatedMessages = [...messages, aiMessage];
      setMessages(updatedMessages);

      // Auto-save the chat after each command
      try {
        if (currentSessionId) {
          // Add messages to existing session
          const chatMessages: ChatMessage[] = updatedMessages.map(msg => ({
            id: msg.id,
            content: msg.content,
            role: msg.role,
            timestamp: msg.timestamp.toISOString(), // Convert Date to string
            tools: [],
            resources: []
          }));

          await sessionService.addMessagesToSession(currentSessionId, chatMessages);

          // Update sessions list
          const updatedSessions = await sessionService.getAllSessions();
          setSessions(updatedSessions);
        } else {
          // Convert Message to ChatMessage
          const chatMessages: ChatMessage[] = updatedMessages.map(msg => ({
            id: msg.id,
            content: msg.content,
            role: msg.role,
            timestamp: msg.timestamp.toISOString(), // Convert Date to string
            tools: [],
            resources: []
          }));

          // Create a new session
          const newSession = await sessionService.createSession(chatMessages);

          // Update sessions list
          const updatedSessions = await sessionService.getAllSessions();
          setSessions(updatedSessions);
          setCurrentSessionId(newSession.id);
        }
      } catch (error) {
        console.error('Failed to save session:', error);
      }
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
