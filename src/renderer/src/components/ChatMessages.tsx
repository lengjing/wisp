import React, { useRef, useState } from 'react';
import ContextMenu from './ContextMenu';
import {
  ArrowRightIcon,
  RefreshRotateIcon,
  CloseXCircleIcon,
  MoreDotIcon,
  OptimizeToolIcon,
  EmptyStateIcon
} from './icons/Icons';
import Button from './Button';
import Text from './Text';
import Card from './Card';
import Divider from './Divider';
import Badge from './Badge';
import Spinner from './Spinner';
import './ChatMessages.css';

interface Message {
  id: string;
  content: string;
  role: 'user' | 'assistant' | 'system';
  timestamp: Date;
  agent?: string;
  status?: 'optimizing' | 'working' | 'done';
}

interface ChatMessagesProps {
  messages: Message[];
}

const ChatMessages: React.FC<ChatMessagesProps> = ({ messages }) => {
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const messageRefs = useRef<HTMLDivElement[]>([]);
  const [contextMenu, setContextMenu] = useState<{x: number, y: number, messageId: string} | null>(null);

  // Function to render empty state when no messages
  const renderEmptyState = () => (
    <div className="vs-chat__empty-container">
      <div className="vs-chat__empty-icon">
        <EmptyStateIcon />
      </div>
      <Text variant="heading" className="vs-chat__empty-title">Ask about your code.</Text>
      <Text variant="caption" className="vs-chat__empty-subtitle">AI responses may be inaccurate.</Text>
    </div>
  );

  // Handle right-click context menu
  const handleContextMenu = (e: React.MouseEvent, messageId: string) => {
    e.preventDefault();
    setContextMenu({
      x: e.clientX,
      y: e.clientY,
      messageId
    });
  };

  // Close context menu
  const closeContextMenu = () => {
    setContextMenu(null);
  };

  // Context menu options
  const getMessageContextMenuOptions = (messageId: string) => [
    {
      label: 'Copy',
      action: () => console.log(`Copy message ${messageId}`)
    },
    {
      label: 'Regenerate',
      action: () => console.log(`Regenerate message ${messageId}`)
    },
    {
      label: 'Insert at Cursor',
      action: () => console.log(`Insert message ${messageId} at cursor`)
    },
    {
      separator: true
    },
    {
      label: 'Delete',
      action: () => console.log(`Delete message ${messageId}`)
    }
  ];

  // Format timestamp
  const formatTime = (date: Date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const renderMessages = () => (
    <div className="vs-chat__messages-content">
      {messages.map((message, index) => {
        if (message.role === 'user') {
          return (
            <Card
              key={message.id}
              className="vs-chat__message vs-chat__message--user"
              ref={(el) => {
                if (el) {
                  messageRefs.current[index] = el;
                }
              }}
              tabIndex={0}
              onContextMenu={(e) => handleContextMenu(e, message.id)}
            >
              <div className="vs-chat__message-header">
                <Text variant="caption" className="vs-chat__message-sender">You</Text>
                <Text variant="caption" className="vs-chat__message-time">{formatTime(message.timestamp)}</Text>
              </div>
              <div className="vs-chat__message-content">{message.content}</div>
              <Badge className="vs-chat__message-tag">{message.agent ? message.agent.charAt(0).toUpperCase() + message.agent.slice(1) : 'User'}</Badge>
              <div className="vs-chat__message-actions">
                <Button
                  variant="icon"
                  className="vs-chat__message-action"
                  aria-label="Copy"
                  onClick={() => console.log(`Copy message ${message.id}`)}
                >
                  <ArrowRightIcon />
                </Button>
                <Button
                  variant="icon"
                  className="vs-chat__message-action"
                  aria-label="Regenerate"
                  onClick={() => console.log(`Regenerate message ${message.id}`)}
                >
                  <RefreshRotateIcon />
                </Button>
                <Button
                  variant="icon"
                  className="vs-chat__message-action"
                  aria-label="Delete"
                  onClick={() => console.log(`Delete message ${message.id}`)}
                >
                  <CloseXCircleIcon />
                </Button>
                <Button
                  variant="icon"
                  className="vs-chat__message-action"
                  aria-label="More options"
                  onClick={() => console.log(`More options for message ${message.id}`)}
                >
                  <MoreDotIcon />
                </Button>
              </div>
            </Card>
          );
        } else if (message.status === 'working') {
          return (
            <Card
              key={message.id}
              className="vs-chat__working-indicator"
              ref={(el) => {
                if (el) {
                  messageRefs.current[index] = el;
                }
              }}
              tabIndex={0}
            >
              <div className="vs-chat__working-content">
                <Spinner size="small" className="vs-chat__working-spinner" />
                <div className="vs-chat__working-text">
                  <Text variant="caption" className="vs-chat__working-status">Thinking...</Text>
                  <Text variant="caption" className="vs-chat__working-time">{formatTime(message.timestamp)}</Text>
                </div>
              </div>
            </Card>
          );
        } else if (message.status === 'optimizing') {
          return (
            <Card
              key={message.id}
              className="vs-chat__message vs-chat__message--assistant vs-chat__message--optimizing"
              ref={(el) => {
                if (el) {
                  messageRefs.current[index] = el;
                }
              }}
              tabIndex={0}
            >
              <div className="vs-chat__message-status">
                <OptimizeToolIcon />
                <Text variant="caption">Optimizing tool selection...</Text>
              </div>
            </Card>
          );
        } else {
          return (
            <Card
              key={message.id}
              className="vs-chat__message vs-chat__message--assistant"
              ref={(el) => {
                if (el) {
                  messageRefs.current[index] = el;
                }
              }}
              tabIndex={0}
              onContextMenu={(e) => handleContextMenu(e, message.id)}
            >
              <div className="vs-chat__message-header">
                <Text variant="caption" className="vs-chat__message-sender">Copilot</Text>
                <Text variant="caption" className="vs-chat__message-time">{formatTime(message.timestamp)}</Text>
              </div>
              <div className="vs-chat__message-content">{message.content}</div>
              <div className="vs-chat__message-actions">
                <Button
                  variant="icon"
                  className="vs-chat__message-action"
                  aria-label="Copy"
                  onClick={() => console.log(`Copy message ${message.id}`)}
                >
                  <ArrowRightIcon />
                </Button>
                <Button
                  variant="icon"
                  className="vs-chat__message-action"
                  aria-label="Regenerate"
                  onClick={() => console.log(`Regenerate message ${message.id}`)}
                >
                  <RefreshRotateIcon />
                </Button>
                <Button
                  variant="icon"
                  className="vs-chat__message-action"
                  aria-label="More options"
                  onClick={() => console.log(`More options for message ${message.id}`)}
                >
                  <MoreDotIcon />
                </Button>
              </div>
            </Card>
          );
        }
      })}
      <div ref={messagesEndRef} />

      {/* Context Menu */}
      {contextMenu && (
        <ContextMenu
          x={contextMenu.x}
          y={contextMenu.y}
          options={getMessageContextMenuOptions(contextMenu.messageId)}
          onClose={closeContextMenu}
        />
      )}
    </div>
  );

  return (
    <div className="vs-chat__messages">
      {messages.length === 0 ? renderEmptyState() : renderMessages()}
    </div>
  );
};

export default ChatMessages;
