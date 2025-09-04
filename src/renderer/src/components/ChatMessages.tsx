import React from 'react';
import {
  Copy20Regular,
  ArrowClockwise20Regular,
  MoreHorizontal20Regular,
  SpinnerIos20Regular
} from '@fluentui/react-icons';
import {
  Card,
  CardHeader,
  CardBody,
  Text,
  Button,
  makeStyles,
  shorthands
} from '@fluentui/react-components';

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

const useStyles = makeStyles({
  container: {
    flex: 1,
    overflowY: 'auto',
    ...shorthands.padding('12px'),
    display: 'flex',
    flexDirection: 'column',
    ...shorthands.gap('12px'),
  },
  emptyContainer: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
  },
  emptyIcon: {
    fontSize: '48px',
    color: '#888888',
    marginBottom: '16px',
  },
  messageCard: {
    maxWidth: '80%',
    ...shorthands.borderRadius('8px'),
  },
  userMessage: {
    alignSelf: 'flex-end',
    backgroundColor: '#252526',
  },
  assistantMessage: {
    alignSelf: 'flex-start',
    backgroundColor: '#1e1e1e',
  },
  workingMessage: {
    alignSelf: 'flex-start',
    backgroundColor: '#1e1e1e',
    display: 'flex',
    alignItems: 'center',
    ...shorthands.gap('8px'),
  },
  messageHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    ...shorthands.marginBottom('8px'),
  },
  messageActions: {
    display: 'flex',
    ...shorthands.gap('4px'),
  },
  actionButton: {
    minWidth: 'auto',
    ...shorthands.padding('4px'),
  },
});

const ChatMessages: React.FC<ChatMessagesProps> = ({ messages }) => {
  const styles = useStyles();

  // Function to render empty state when no messages
  const renderEmptyState = () => (
    <div className={styles.emptyContainer}>
      <div className={styles.emptyIcon}>💬</div>
      <Text size={400} weight="semibold">Ask about your code.</Text>
      <Text size={200} color="#888888">AI responses may be inaccurate.</Text>
    </div>
  );

  // Format timestamp
  const formatTime = (date: Date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const renderMessages = () => (
    <div className={styles.container}>
      {messages.map((message) => {
        if (message.role === 'user') {
          return (
            <Card
              key={message.id}
              className={`${styles.messageCard} ${styles.userMessage}`}
            >
              <CardHeader
                header={<Text weight="semibold">You</Text>}
                description={<Text size={200}>{formatTime(message.timestamp)}</Text>}
                action={
                  <div className={styles.messageActions}>
                    <Button
                      appearance="subtle"
                      icon={<Copy20Regular />}
                      className={styles.actionButton}
                      aria-label="Copy"
                    />
                    <Button
                      appearance="subtle"
                      icon={<ArrowClockwise20Regular />}
                      className={styles.actionButton}
                      aria-label="Regenerate"
                    />
                    <Button
                      appearance="subtle"
                      icon={<MoreHorizontal20Regular />}
                      className={styles.actionButton}
                      aria-label="More options"
                    />
                  </div>
                }
              />
              <CardBody>
                <Text>{message.content}</Text>
              </CardBody>
            </Card>
          );
        } else if (message.status === 'working') {
          return (
            <Card
              key={message.id}
              className={`${styles.messageCard} ${styles.workingMessage}`}
            >
              <SpinnerIos20Regular />
              <Text>Thinking...</Text>
            </Card>
          );
        } else if (message.status === 'optimizing') {
          return (
            <Card
              key={message.id}
              className={`${styles.messageCard} ${styles.assistantMessage}`}
            >
              <Text>Optimizing tool selection...</Text>
            </Card>
          );
        } else {
          return (
            <Card
              key={message.id}
              className={`${styles.messageCard} ${styles.assistantMessage}`}
            >
              <CardHeader
                header={<Text weight="semibold">Copilot</Text>}
                description={<Text size={200}>{formatTime(message.timestamp)}</Text>}
                action={
                  <div className={styles.messageActions}>
                    <Button
                      appearance="subtle"
                      icon={<Copy20Regular />}
                      className={styles.actionButton}
                      aria-label="Copy"
                    />
                    <Button
                      appearance="subtle"
                      icon={<ArrowClockwise20Regular />}
                      className={styles.actionButton}
                      aria-label="Regenerate"
                    />
                    <Button
                      appearance="subtle"
                      icon={<MoreHorizontal20Regular />}
                      className={styles.actionButton}
                      aria-label="More options"
                    />
                  </div>
                }
              />
              <CardBody>
                <Text>{message.content}</Text>
              </CardBody>
            </Card>
          );
        }
      })}
    </div>
  );

  return messages.length === 0 ? renderEmptyState() : renderMessages();
};

export default ChatMessages;
