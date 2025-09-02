import React, { useState, useRef, useEffect } from 'react';
import Dropdown from './Dropdown';
import ModelDropdown from './ModelDropdown';
import { DropdownOption } from './Dropdown.types';
import {
  PageIcon,
  CloseIcon,
  CommandPaletteIcon,
  MicrophoneIcon,
  PlayIcon
} from './icons/Icons';
import Button from './Button';
import Input from './Input';
import './ChatInput.css';

interface ChatInputProps {
  onSend: (message: string) => void;
  isWorking: boolean;
  selectedAgent: string;
  onAgentChange: (agent: string) => void;
}

const ChatInput: React.FC<ChatInputProps> = ({ onSend, isWorking, selectedAgent, onAgentChange }) => {
  const [inputValue, setInputValue] = useState('');
  const [selectedModel, setSelectedModel] = useState('gpt-4.1');
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const addContextButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const commandPaletteButtonRef = useRef<HTMLButtonElement>(null);
  const aiTerminalButtonRef = useRef<HTMLButtonElement>(null);
  const microphoneButtonRef = useRef<HTMLButtonElement>(null);
  const sendButtonRef = useRef<HTMLButtonElement>(null);

  // Define agent options
  const agentOptions: DropdownOption[] = [
    { value: 'agent', label: 'Agent', shortcut: 'Ctrl+Shift+I' },
    { value: 'ask', label: 'Ask' },
    { value: 'edit', label: 'Edit' }
  ];

  const handleSend = () => {
    if (inputValue.trim() === '' || isWorking) return;
    onSend(inputValue);
    setInputValue('');
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    // Handle Enter key for sending message
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
      return;
    }

    // Handle Ctrl+Enter to add a new line
    if (e.key === 'Enter' && e.ctrlKey) {
      e.preventDefault();
      const textarea = e.target as HTMLTextAreaElement;
      const start = textarea.selectionStart;
      const end = textarea.selectionEnd;
      const newValue = inputValue.substring(0, start) + '\n' + inputValue.substring(end);
      setInputValue(newValue);

      // Set cursor position after the inserted newline
      setTimeout(() => {
        if (textareaRef.current) {
          textareaRef.current.selectionStart = start + 1;
          textareaRef.current.selectionEnd = start + 1;
        }
      }, 0);
      return;
    }

    // Handle keyboard navigation between action buttons
    if (e.key === 'Tab' && !e.shiftKey && e.target === textareaRef.current) {
      // Focus management for action buttons
      e.preventDefault();
      addContextButtonRef.current?.focus();
    }
  };

  // Auto-resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 150)}px`;
    }
  }, [inputValue]);

  // Handle keyboard navigation for action buttons
  const handleActionKeyDown = (e: React.KeyboardEvent, currentIndex: number) => {
    const actionButtons = [
      addContextButtonRef,
      closeButtonRef,
      commandPaletteButtonRef,
      aiTerminalButtonRef,
      microphoneButtonRef,
      sendButtonRef
    ];

    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      const prevIndex = (currentIndex - 1 + actionButtons.length) % actionButtons.length;
      actionButtons[prevIndex].current?.focus();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      const nextIndex = (currentIndex + 1) % actionButtons.length;
      actionButtons[nextIndex].current?.focus();
    } else if (e.key === 'Tab' && e.shiftKey) {
      e.preventDefault();
      textareaRef.current?.focus();
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      const button = actionButtons[currentIndex].current;
      if (button) {
        button.click();
      }
    }
  };

  return (
    <div
      className="vs-chat-input"
      tabIndex={-1}
      onFocus={() => {
        // When the container is focused, focus the textarea
        if (textareaRef.current) {
          textareaRef.current.focus();
        }
      }}
    >
      <div className="vs-chat-input-toolbar">
        <Button
          variant="secondary"
          ref={addContextButtonRef}
          className="add-context-button"
          onClick={() => alert('Add context clicked')}
          aria-label="Add context"
          onKeyDown={(e) => handleActionKeyDown(e, 0)}
        >
          <PageIcon width={14} height={14} />
          <span>Add Context...</span>
        </Button>
      </div>
      <Input
        ref={textareaRef}
        variant="textarea"
        className="vs-chat-textarea"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Ask a question (@ to add context)..."
        rows={1}
        aria-label="Chat input"
        spellCheck={false}
      />
      <div className="vs-chat-footer">
        <Dropdown
          options={agentOptions}
          selectedValue={selectedAgent}
          onSelect={onAgentChange}
          placeholder="Agent"
          showConfigureOption={true}
          onConfigureClick={() => alert('Configure modes clicked')}
        />

        <ModelDropdown
          selectedModel={selectedModel}
          onModelChange={setSelectedModel}
        />

        <div className="vs-chat-actions">
          <Button
            variant="icon"
            ref={closeButtonRef}
            className="vs-chat-action"
            aria-label="Close"
            onKeyDown={(e) => handleActionKeyDown(e, 1)}
          >
            <CloseIcon width={16} height={16} />
          </Button>
          <Button
            variant="icon"
            ref={commandPaletteButtonRef}
            className="vs-chat-action"
            aria-label="Command palette"
            onKeyDown={(e) => handleActionKeyDown(e, 2)}
          >
            <CommandPaletteIcon width={16} height={16} />
          </Button>
          <Button
            variant="icon"
            ref={aiTerminalButtonRef}
            className="vs-chat-action"
            aria-label="AI terminal"
            onKeyDown={(e) => handleActionKeyDown(e, 3)}
          >
            <span style={{ fontWeight: "bold", fontSize: "14px" }}>A</span>
          </Button>
          <Button
            variant="icon"
            ref={microphoneButtonRef}
            className="vs-chat-action"
            aria-label="Microphone"
            onKeyDown={(e) => handleActionKeyDown(e, 4)}
          >
            <MicrophoneIcon width={16} height={16} />
          </Button>
          <Button
            variant="icon"
            ref={sendButtonRef}
            className="vs-chat-action"
            onClick={handleSend}
            disabled={inputValue.trim() === '' || isWorking}
            aria-label={isWorking ? "Working..." : "Send message"}
          >
            <PlayIcon width={16} height={16} />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ChatInput;
