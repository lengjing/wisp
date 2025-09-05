import React from 'react';
import {
  Avatar,
  Text
} from '@fluentui/react-components';
import {
  Person24Regular,
  Bot24Regular
} from '@fluentui/react-icons';
import { UIMessage } from '@shared/types';
import './ChatMessages.css';

interface ChatMessagesProps {
  messages: UIMessage[];
  selectedAgent: string;
}

const ChatMessages: React.FC<ChatMessagesProps> = ({ messages, selectedAgent }) => {
  const formatTime = (date: Date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="chat-messages">
      {messages.map((message) => (
        <div
          key={message.id}
          className={`message-container ${message.role === 'user' ? 'user-message-container' : 'assistant-message-container'}`}
        >
          <div className="message-avatar">
            {/* <Avatar
              icon={message.role === 'user' ? <Person24Regular /> : <Bot24Regular />}
              color={message.role === 'user' ? 'colorful' : 'brand'}
              size={32}
            /> */}
          </div>
          <div className="message-content">
            <div className="message-header">
              <Text weight="semibold">
                {message.role === 'user' ? 'You' : 'GitHub Copilot'}
              </Text>
              <Text className="message-timestamp">
                {formatTime(message.timestamp)}
              </Text>
            </div>
            <div className={`message-text ${message.role === 'user' ? 'user-message' : 'assistant-message'}`}>
              {message.content}
            </div>
            {message.agent && message.agent !== selectedAgent && (
              <Text className="message-agent" size={200}>
                {message.agent} mode
              </Text>
            )}
          </div>
        </div>
      ))}

      {messages.length === 0 && (
        <div className="empty-state">
          <Bot24Regular className="empty-state-icon" />
          <Text size={400} className="empty-state-text">
            Ask a question or try one of the examples below
          </Text>
          <div className="example-prompts">
            <Text size={300}>Try asking:</Text>
            <ul>
              <li>"How do I center a div?"</li>
              <li>"Explain the code in this file"</li>
              <li>"Generate a React component for a button"</li>
              <li>"Find and fix bugs in this function"</li>
            </ul>
          </div>
        </div>
      )}
    </div>
  );
};

export default ChatMessages;
