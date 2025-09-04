import React from 'react';
import {
  Search20Regular,
  Document20Regular,
  SplitHorizontal20Regular,
  History20Regular,
  Settings20Regular,
  Alert20Regular
} from '@fluentui/react-icons';
import { Button, Tooltip, makeStyles, shorthands } from '@fluentui/react-components';

const useStyles = makeStyles({
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    ...shorthands.padding('0', '12px'),
    height: '40px',
    backgroundColor: '#252526',
    ...shorthands.borderBottom('1px', 'solid', '#3c3c3c'),
  },
  title: {
    fontSize: '14px',
    fontWeight: '600',
    color: '#cccccc',
    margin: '0',
  },
  actions: {
    display: 'flex',
    ...shorthands.gap('4px'),
  },
  actionButton: {
    minWidth: 'auto',
    ...shorthands.padding('6px'),
  },
});

const ChatHeader: React.FC = () => {
  const styles = useStyles();

  return (
    <div className={styles.header} role="banner">
      <h2 className={styles.title}>CHAT</h2>
      <div className={styles.actions}>
        <Tooltip content="Search" relationship="label">
          <Button
            appearance="subtle"
            icon={<Search20Regular />}
            className={styles.actionButton}
            aria-label="Search"
          />
        </Tooltip>
        <Tooltip content="Files" relationship="label">
          <Button
            appearance="subtle"
            icon={<Document20Regular />}
            className={styles.actionButton}
            aria-label="Files"
          />
        </Tooltip>
        <Tooltip content="Split View" relationship="label">
          <Button
            appearance="subtle"
            icon={<SplitHorizontal20Regular />}
            className={styles.actionButton}
            aria-label="Split view"
          />
        </Tooltip>
        <Tooltip content="History" relationship="label">
          <Button
            appearance="subtle"
            icon={<History20Regular />}
            className={styles.actionButton}
            aria-label="History"
          />
        </Tooltip>
        <Tooltip content="Settings" relationship="label">
          <Button
            appearance="subtle"
            icon={<Settings20Regular />}
            className={styles.actionButton}
            aria-label="Settings"
          />
        </Tooltip>
        <Tooltip content="Notifications" relationship="label">
          <Button
            appearance="subtle"
            icon={<Alert20Regular />}
            className={styles.actionButton}
            aria-label="Notifications"
          />
        </Tooltip>
      </div>
    </div>
  );
};

export default ChatHeader;
