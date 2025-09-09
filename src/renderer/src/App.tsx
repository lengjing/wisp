import React, { useState, useEffect, useRef } from 'react';
import { UIMessage } from '@shared/types';
import './App.css';

// Import VS Code Elements components
import { VscodeButton, VscodeIcon, VscodeTextarea } from '@vscode-elements/react-elements';
import { VscodeTextfield } from '@vscode-elements/react-elements';
import { VscodeSingleSelect } from '@vscode-elements/react-elements';
import { VscodeOption } from '@vscode-elements/react-elements';
import { VscodeDivider } from '@vscode-elements/react-elements';
import { VscodeContextMenu, VscodeContextMenuItem, VscodeSplitLayout } from '@vscode-elements/react-elements';

// Import our components
import QuickInput, { QuickPickItem } from './components/QuickInput';
import NotificationManager, { useNotifications } from './components/NotificationManager';
import Dropdown from './components/Dropdown';

type ChatMode = 'agent' | 'chat'

const AppContent: React.FC = () => {
  const [messages, setMessages] = useState<UIMessage[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [agentMode, setAgentMode] = useState('Ask');
  const [showQuickInput, setShowQuickInput] = useState(false);
  const [quickInputItems, setQuickInputItems] = useState<QuickPickItem[]>([]);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { showInfo, showSuccess, showError, showWarning } = useNotifications();
  const [chatMode, setChatMode] = useState<ChatMode>('agent');
  const [chatModeOpen, setChatModeOpen] = useState(false);

  // Test the context is working
  useEffect(() => {
    console.log('Notification context methods:', { showInfo, showSuccess, showError, showWarning });
  }, [showInfo, showSuccess, showError, showWarning]);

  // Scroll to bottom of messages
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Handle sending a message
  const handleSend = () => {
    if (inputValue.trim() === '') return;

    // Create user message
    const userMessage: UIMessage = {
      id: Date.now().toString(),
      content: inputValue,
      role: 'user',
      timestamp: new Date(),
      agent: agentMode
    };

    // Add user message to state
    setMessages(prev => [...prev, userMessage]);
    setInputValue('');

    // Simulate AI response after a short delay
    setTimeout(() => {
      const aiMessage: UIMessage = {
        id: (Date.now() + 1).toString(),
        content: `This is a simulated response to your message: "${inputValue}". In a real implementation, this would come from an AI model.`,
        role: 'assistant',
        timestamp: new Date(),
        agent: agentMode
      };
      setMessages(prev => [...prev, aiMessage]);

      // Show a notification when we receive a response
      showInfo('Message Received', `New response from ${agentMode} agent`);
    }, 1000);
  };

  // Handle key press (Enter to send, Shift+Enter for new line)
  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }

    // Open quick input with Ctrl/Cmd + P
    if ((e.ctrlKey || e.metaKey) && e.key === 'p') {
      e.preventDefault();
      openQuickInput();
    }
  };

  // Clear chat history
  const handleClear = () => {
    setMessages([]);
    showSuccess('Chat Cleared', 'All messages have been removed');
  };

  // Open quick input with sample items
  const openQuickInput = () => {
    const items: QuickPickItem[] = [
      {
        label: 'Insert Context',
        description: 'Add context to your message',
        inputEscHint: 'Press ESC to cancel context insertion',
        inputEnterHint: 'Press Enter to confirm context selection',
        onSelected: async () => {
          return [
            { label: 'File Content', description: 'Insert content from a file' },
            { label: 'Code Snippet', description: 'Insert a code snippet' },
            {
              label: 'Custom Text',
              description: 'Insert custom text',
              onSelected: async () => ({
                input: '',
                placeholder: 'Enter custom text to insert...',
                escHint: 'Press ESC to cancel custom text input',
                enterHint: 'Press Enter to insert custom text'
              })
            }
          ];
        }
      },
      {
        label: 'Change Model',
        description: 'Switch to a different AI model',
        inputEscHint: 'Press ESC to cancel model selection',
        inputEnterHint: 'Press Enter to confirm model selection',
        onSelected: async () => {
          return [
            { label: 'GPT-4', description: 'Most capable model' },
            { label: 'GPT-3.5', description: 'Faster and cheaper' },
            { label: 'Claude 2', description: 'Good for analysis' }
          ];
        }
      },
      {
        label: 'Set Temperature',
        description: 'Adjust model creativity (0-1)',
        inputEscHint: 'Press ESC to cancel temperature input',
        inputEnterHint: 'Press Enter to set temperature',
        onSelected: async () => ({
          input: '0.7',
          placeholder: 'Enter temperature value (0-1)...',
          escHint: 'Press ESC to cancel temperature input',
          enterHint: 'Press Enter to set temperature'
        })
      },
      {
        label: 'New Chat',
        description: 'Start a new conversation',
        inputEscHint: 'Press ESC to cancel',
        inputEnterHint: 'Press Enter to start new chat'
      },
      {
        label: 'Clear Chat',
        description: 'Clear the current conversation',
        inputEscHint: 'Press ESC to cancel',
        inputEnterHint: 'Press Enter to clear chat'
      },
      {
        label: 'Settings',
        description: 'Configure Copilot settings',
        inputEscHint: 'Press ESC to cancel',
        inputEnterHint: 'Press Enter to open settings'
      },
    ];

    setQuickInputItems(items);
    setShowQuickInput(true);
  };

  // Handle quick input selection
  const handleQuickInputAccept = (item: QuickPickItem, inputValue?: string) => {
    console.log('Quick input selected:', item, inputValue);

    // Handle multi-step input
    if (inputValue !== undefined && item.label === 'Custom Text') {
      // Insert the custom text into the chat input
      setInputValue(prev => prev + inputValue);
      showInfo('Text Inserted', 'Custom text has been inserted into the chat input');
    } else if (inputValue !== undefined && item.label === 'Set Temperature') {
      // Handle temperature setting
      showSuccess('Temperature Set', `Temperature has been set to: ${inputValue}`);
    } else if (item.label === 'Clear Chat') {
      handleClear();
    } else if (item.label === 'New Chat') {
      handleClear();
      showSuccess('New Chat', 'Started a new conversation');
    }

    setShowQuickInput(false);
  };

  // Test notifications
  const testNotification = (type: 'info' | 'success' | 'warning' | 'error') => {
    switch (type) {
      case 'info':
        showInfo('Information', 'This is an informational message', {
          actions: [
            {
              label: 'OK',
              handler: () => console.log('OK clicked'),
              isPrimary: true
            }
          ]
        });
        break;
      case 'success':
        showSuccess('Success', 'Operation completed successfully');
        break;
      case 'warning':
        showWarning('Warning', 'This is a warning message that requires attention');
        break;
      case 'error':
        showError('Error', 'An error occurred while processing your request');
        break;
    }
  };

  return (
    <div className="app">
      {showQuickInput && (
        <QuickInput
          title="test Quick Input"
          placeholder="Type a command"
          items={quickInputItems}
          onDidAccept={handleQuickInputAccept}
          onDidHide={() => setShowQuickInput(false)}
        />
      )}

      <div className="header">
        <h1>Copilot Chat</h1>

        <div className="header-actions">
          <VscodeSingleSelect
            value={agentMode}
            onInput={(e: any) => setAgentMode(e.target.value)}
          >
            <VscodeOption value="Ask">Ask</VscodeOption>
            <VscodeOption value="Agent">Agent</VscodeOption>
            <VscodeOption value="Edit">Edit</VscodeOption>
            <VscodeOption value="Configure">Configure</VscodeOption>
          </VscodeSingleSelect>
          <VscodeButton onClick={handleClear} className="icon-button">
            <i className="codicon codicon-clear-all"></i>
          </VscodeButton>
          <VscodeButton onClick={openQuickInput} className="icon-button">
            <i className="codicon codicon-search"></i>
          </VscodeButton>

          {/* Notification test buttons */}
          <VscodeButton onClick={() => testNotification('info')} className="icon-button">
            <i className="codicon codicon-info"></i>
          </VscodeButton>
          <VscodeButton onClick={() => testNotification('success')} className="icon-button">
            <i className="codicon codicon-pass"></i>
          </VscodeButton>
          <VscodeButton onClick={() => testNotification('warning')} className="icon-button">
            <i className="codicon codicon-warning"></i>
          </VscodeButton>
          <VscodeButton onClick={() => testNotification('error')} className="icon-button">
            <i className="codicon codicon-error"></i>
          </VscodeButton>
        </div>
      </div>

      <div className="chat-container">
        <div className="messages">
          {messages.length === 0 ? (
            <div className="empty-state">
              <h2>Welcome to Copilot Chat</h2>
              <p>Ask me anything or try one of the actions below</p>
              <div className="empty-state-actions">
                <VscodeButton onClick={openQuickInput}>
                  <i className="codicon codicon-search"></i> Command Palette (Ctrl+P)
                </VscodeButton>
              </div>
            </div>
          ) : (
            messages.map((message) => (
              <div key={message.id} className={`message ${message.role}`}>
                <div className="message-header">
                  <span className="role">{message.role === 'user' ? 'You' : 'Assistant'}</span>
                  <span className="timestamp">
                    {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
                <div className="message-content">
                  {message.content}
                </div>
              </div>
            ))
          )}
          <div ref={messagesEndRef} />
        </div>

        <div className="input-container">
          <VscodeTextarea
            value={inputValue}
            onInput={(e: any) => setInputValue(e.target.value)}
            onKeyDown={handleKeyPress}
            placeholder="Ask a question (@ to add context)..."
            className="input-area"
            rows={3}
          />
          <div className='input-options'>
            <Dropdown items={[
              { label: 'Agent', value: 'agent', description: 'First option' },
              { label: 'Chat', value: 'chat', description: 'Second option' },
            ]} position="top" showInput={false}
            ></Dropdown>
            <Dropdown items={[
              { label: 'Gpt-4o', value: 'Gpt-4o', description: '' },
              { label: 'Gpt-4', value: 'Gpt-4', description: ''  },
              { label: 'Gpt-3.5', value: 'Gpt-3.5', description: ''  },
              { label: 'Gpt-3.5-turbo', value: 'Gpt-3.5-turbo', description: ''  },
              { separator: true },
              { label: 'manager models', value: 'manager models', description: '' }
            ]} position="top" showInput={false}
            ></Dropdown>
          </div>
          <div className="input-actions">
            <VscodeButton onClick={handleSend} disabled={inputValue.trim() === ''}>
              Send
            </VscodeButton>
          </div>
        </div>
      </div>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <NotificationManager>
      <AppContent />
    </NotificationManager>
  );
};

export default App;
