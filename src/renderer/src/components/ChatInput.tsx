import React, { useState, useRef, useEffect, useCallback } from 'react';
import {
  Send20Regular,
  Mic20Regular,
  DocumentAdd20Regular,
  Dismiss20Regular,
  WindowDevTools20Regular,
  WindowConsole20Regular
} from '@fluentui/react-icons';
import {
  Button,
  Textarea,
  Dropdown,
  Option,
  makeStyles,
  shorthands
} from '@fluentui/react-components';
import type { DropdownProps } from '@fluentui/react-components';

const useStyles = makeStyles({
  container: {
    display: 'flex',
    flexDirection: 'column',
    ...shorthands.gap('8px'),
    ...shorthands.padding('12px'),
    backgroundColor: '#252526',
    ...shorthands.borderTop('1px', 'solid', '#3c3c3c'),
  },
  inputContainer: {
    display: 'flex',
    ...shorthands.gap('8px'),
  },
  textarea: {
    flex: 1,
    minHeight: '80px',
    maxHeight: '200px',
    resize: 'none',
  },
  actions: {
    display: 'flex',
    flexDirection: 'column',
    ...shorthands.gap('8px'),
  },
  buttonRow: {
    display: 'flex',
    ...shorthands.gap('4px'),
  },
  dropdownRow: {
    display: 'flex',
    ...shorthands.gap('8px'),
  },
  dropdown: {
    minWidth: '120px',
  },
});

export interface ChatInputProps {
  onSend: (message: string) => void;
  isWorking: boolean;
  selectedAgent: string;
  onAgentChange: (agent: string) => void;
}

const ChatInput: React.FC<ChatInputProps> = ({
  onSend,
  isWorking,
  selectedAgent,
  onAgentChange,
}) => {
  const styles = useStyles();
  const [inputValue, setInputValue] = useState('');
  const [selectedModel, setSelectedModel] = useState('gpt-4.1');
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleSend = useCallback(() => {
    if (inputValue.trim() === '' || isWorking) return;
    onSend(inputValue);
    setInputValue('');
  }, [inputValue, isWorking, onSend]);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        handleSend();
      }
    },
    [handleSend]
  );

  // Handle agent selection
  const onAgentSelect: DropdownProps['onOptionSelect'] = useCallback(
    (e, data) => {
      onAgentChange(data.optionValue || 'agent');
    },
    [onAgentChange]
  );

  // Handle model selection
  const onModelSelect: DropdownProps['onOptionSelect'] = useCallback(
    (e, data) => {
      setSelectedModel(data.optionValue || 'gpt-4.1');
    },
    []
  );

  return (
    <div className={styles.container}>
      <div className={styles.inputContainer}>
        <Textarea
          ref={textareaRef}
          className={styles.textarea}
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Ask a question (@), run a command (#), or reference a file (/)"
          disabled={isWorking}
        />
        <div className={styles.actions}>
          <Button
            appearance="primary"
            icon={<Send20Regular />}
            onClick={handleSend}
            disabled={inputValue.trim() === '' || isWorking}
            aria-label={isWorking ? 'Working...' : 'Send message'}
          />
          <Button
            appearance="subtle"
            icon={<Mic20Regular />}
            aria-label="Microphone"
          />
        </div>
      </div>

      <div className={styles.buttonRow}>
        <Button
          appearance="subtle"
          icon={<DocumentAdd20Regular />}
        >
          Add Context
        </Button>
        <Button
          appearance="subtle"
          icon={<WindowDevTools20Regular />}
          aria-label="Command palette"
        />
        <Button
          appearance="subtle"
          icon={<WindowConsole20Regular />}
          aria-label="AI terminal"
        />
        <Button
          appearance="subtle"
          icon={<Dismiss20Regular />}
          aria-label="Close"
        />
      </div>

      <div className={styles.dropdownRow}>
        <Dropdown
          className={styles.dropdown}
          value={selectedAgent}
          selectedOptions={[selectedAgent]}
          onOptionSelect={onAgentSelect}
        >
          <Option value="agent">Agent</Option>
          <Option value="ask">Ask</Option>
          <Option value="edit">Edit</Option>
        </Dropdown>

        <Dropdown
          className={styles.dropdown}
          value={selectedModel}
          selectedOptions={[selectedModel]}
          onOptionSelect={onModelSelect}
        >
          <Option value="gpt-4.1">GPT-4.1</Option>
          <Option value="gpt-4">GPT-4</Option>
          <Option value="gpt-3.5-turbo">GPT-3.5 Turbo</Option>
          <Option value="claude-3">Claude 3</Option>
          <Option value="gemini-pro">Gemini Pro</Option>
        </Dropdown>
      </div>
    </div>
  );
};

export default ChatInput;
