import React, { useState, useEffect, useRef } from 'react';
import {
  Button,
  Dropdown,
  Option,
  Textarea,
  Tooltip,
  Menu,
  MenuTrigger,
  MenuPopover,
  MenuList,
  MenuItem,
  Divider,
  Avatar,
  Text
} from '@fluentui/react-components';
import {
  Send24Regular,
  Bot24Regular,
  Person24Regular,
  MoreHorizontal24Regular,
  History24Regular,
  Delete24Regular,
  Dismiss24Regular,
  ChevronDown24Regular
} from '@fluentui/react-icons';
import ChatMessages from './ChatMessages';
import ChatHeader from './ChatHeader';
import { ChatMessage, UIMessage } from '@shared/types';
import './Chat.css';
import QuickInput from './QuickInput';

const Chat: React.FC = () => {
  const [messages, setMessages] = useState<UIMessage[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [selectedAgent, setSelectedAgent] = useState('Ask');
  const [selectedModel, setSelectedModel] = useState('gpt-4');
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Agent options
  const agentOptions = [
    { key: 'ask', label: 'Ask' },
    { key: 'agent', label: 'Agent' },
    { key: 'edit', label: 'Edit' },
    { key: 'configure', label: 'Configure' }
  ];

  // Model options
  const modelOptions = [
    { key: 'gpt-4', label: 'GPT-4' },
    { key: 'gpt-3.5', label: 'GPT-3.5 Turbo' },
    { key: 'claude', label: 'Claude 3' },
    { key: 'gemini', label: 'Gemini Pro' }
  ];

  // Adjust textarea height based on content
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 200)}px`;
    }
  }, [inputValue]);

  // Scroll to bottom of messages
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  // Handle sending a message
  const handleSend = () => {
    if (inputValue.trim() === '') return;

    // Add user message
    const userMessage: UIMessage = {
      id: Date.now().toString(),
      content: inputValue,
      role: 'user',
      timestamp: new Date(),
      agent: selectedAgent
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');

    // Save to database
    if (window.api) {
      window.api.ipcRenderer.invoke('save-message', userMessage);
    }

    // Simulate AI response after a short delay
    setTimeout(() => {
      const aiMessage: UIMessage = {
        id: (Date.now() + 1).toString(),
        content: `This is a simulated response to your message: "${inputValue}". In a real implementation, this would be connected to an AI model.`,
        role: 'assistant',
        timestamp: new Date(),
        agent: selectedAgent
      };
      setMessages(prev => [...prev, aiMessage]);

      // Save AI response to database
      if (window.api) {
        window.api.ipcRenderer.invoke('save-message', aiMessage);
      }
    }, 1000);
  };

  // Handle key press in input
  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  // Clear chat history
  const clearHistory = async () => {
    setMessages([]);

    // Clear from database
    try {
      if (window.api) {
        await window.api.ipcRenderer.invoke('clear-messages');
      }
    } catch (error) {
      console.error('Failed to clear messages from database:', error);
    }
  };

  // Load chat history from database
  useEffect(() => {
    const loadMessages = async () => {
      try {
        if (window.api) {
          const result = await window.api.ipcRenderer.invoke('get-messages');
          if (result.success) {
            setMessages(result.messages);
          } else {
            console.error('Failed to load messages:', result.error);
          }
        }
      } catch (error) {
        console.error('Failed to load messages from database:', error);
      }
    };

    loadMessages();
  }, []);

  // Scroll to bottom when messages change
  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  return (
    <div className="chat-container">
      {/* <ChatHeader
        selectedAgent={selectedAgent}
        onAgentChange={setSelectedAgent}
        agentOptions={agentOptions}
      /> */}

      <div className="chat-messages-container">
        <ChatMessages
          messages={messages}
          selectedAgent={selectedAgent}
        />
        <div ref={messagesEndRef} />
      </div>

      <div className="chat-input-container">
        <div className='chat-input-attachments'>

        </div>
        <div className="chat-input-area">
          <Textarea
            ref={textareaRef}
            placeholder="Ask a question (@ to add context, / for commands)"
            value={inputValue}
            onChange={(e, data) => setInputValue(data.value)}
            onKeyDown={handleKeyPress}
            className="chat-input"
            rows={1}
          />

        </div>
        <div className="chat-input-toolbar">
          <Dropdown
            size='small'
            value={modelOptions.find(opt => opt.key === selectedModel)?.label || modelOptions[0].label}
            selectedOptions={[selectedModel]}
            onOptionSelect={(e, data) => setSelectedModel(data.optionValue || 'gpt-4')}
            className="model-selector"
          >
            {modelOptions.map(option => (
              <Option key={option.key} value={option.key}>
                {option.label}
              </Option>
            ))}
          </Dropdown>

          <div className="toolbar-actions">
            <Button
            icon={<Send24Regular />}
            onClick={handleSend}
            disabled={inputValue.trim() === ''}
            className="send-button"
            appearance="primary"
          />
            <Menu>
              <MenuTrigger>
                <Button
                  icon={<MoreHorizontal24Regular />}
                  appearance="subtle"
                  className="toolbar-button"
                />
              </MenuTrigger>
              <MenuPopover>
                <MenuList>
                  <MenuItem icon={<History24Regular />} onClick={() => setIsHistoryOpen(!isHistoryOpen)}>
                    {isHistoryOpen ? 'Hide History' : 'Show History'}
                  </MenuItem>
                  <MenuItem icon={<Delete24Regular />} onClick={clearHistory}>
                    Clear Chat
                  </MenuItem>
                  <Divider />
                  <MenuItem icon={<Dismiss24Regular />}>
                    Close
                  </MenuItem>
                </MenuList>
              </MenuPopover>
            </Menu>
          </div>
        </div>
      </div>

      <QuickInput items={[
        { label: 'Document 1' },
        { label: 'Image 1' },
        { label: 'Code Snippet' },
        { type: 'separator' },
        { label: 'Spreadsheet' },
      ]}></QuickInput>
    </div>
  );
};

export default Chat;
