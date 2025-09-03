import React, { useState, useRef, useEffect } from 'react';
import Dropdown from './Dropdown';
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
import PromptSuggestions from './PromptSuggestions';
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
  const [showPromptSuggestions, setShowPromptSuggestions] = useState(false);
  const [promptTriggerChar, setPromptTriggerChar] = useState<'#' | '@' | '/'>('#');
  const [promptPosition, setPromptPosition] = useState({ x: 0, y: 0 });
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

  // Define model options
  const modelOptions: DropdownOption[] = [
    { value: 'gpt-4.1', label: 'GPT-4.1' },
    { value: 'gpt-4', label: 'GPT-4' },
    { value: 'gpt-3.5-turbo', label: 'GPT-3.5 Turbo' },
    { value: 'claude-3', label: 'Claude 3' },
    { value: 'gemini-pro', label: 'Gemini Pro' }
  ];

  const handleSend = () => {
    if (inputValue.trim() === '' || isWorking) return;
    onSend(inputValue);
    setInputValue('');
  };

  // Handle prompt suggestion selection
  const handlePromptSelect = (suggestion: any) => {
    if (textareaRef.current) {
      const cursorPosition = textareaRef.current.selectionStart;
      const textBefore = inputValue.substring(0, cursorPosition);
      const textAfter = inputValue.substring(cursorPosition);

      // Find the last trigger character position
      const lastTriggerIndex = Math.max(
        textBefore.lastIndexOf('#'),
        textBefore.lastIndexOf('@'),
        textBefore.lastIndexOf('/')
      );

      // Replace from the trigger character to the cursor position
      const newText = textBefore.substring(0, lastTriggerIndex + 1) + suggestion.label + ' ' + textAfter;
      setInputValue(newText);

      // Set cursor position after the inserted text
      setTimeout(() => {
        if (textareaRef.current) {
          const newPosition = lastTriggerIndex + suggestion.label.length + 2;
          textareaRef.current.selectionStart = newPosition;
          textareaRef.current.selectionEnd = newPosition;
          textareaRef.current.focus();
        }
      }, 0);
    }

    setShowPromptSuggestions(false);
  };

  // Handle input change with prompt detection
  const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const value = e.target.value;
    setInputValue(value);

    if (textareaRef.current) {
      const cursorPosition = e.target.selectionStart;
      const textBeforeCursor = value.substring(0, cursorPosition);

      // Check if we should show prompt suggestions
      if (textBeforeCursor.length > 0) {
        const lastChar = textBeforeCursor.charAt(textBeforeCursor.length - 1);
        const isTriggerChar = lastChar === '#' || lastChar === '@' || lastChar === '/';

        // Check if the trigger character is at the beginning or after a space
        const isAtWordBoundary = textBeforeCursor.length === 1 ||
          /\s/.test(textBeforeCursor.charAt(textBeforeCursor.length - 2));

        if (isTriggerChar && isAtWordBoundary) {
          setPromptTriggerChar(lastChar as '#' | '@' | '/');

          // Calculate position for the suggestions dropdown
          const textarea = textareaRef.current;
          const textBefore = value.substring(0, cursorPosition);
          const lines = textBefore.split('\n');
          const currentLine = lines[lines.length - 1];

          // Create a temporary span to measure text width
          const tempSpan = document.createElement('span');
          tempSpan.style.font = getComputedStyle(textarea).font;
          tempSpan.style.visibility = 'hidden';
          tempSpan.style.position = 'absolute';
          tempSpan.style.whiteSpace = 'pre';
          tempSpan.textContent = currentLine;
          document.body.appendChild(tempSpan);

          const textWidth = tempSpan.offsetWidth;
          const lineHeight = parseInt(getComputedStyle(textarea).lineHeight);
          const lineNumber = lines.length;

          document.body.removeChild(tempSpan);

          const rect = textarea.getBoundingClientRect();
          const scrollTop = textarea.scrollTop;

          setPromptPosition({
            x: rect.left + textWidth,
            y: rect.top + (lineNumber * lineHeight) - scrollTop
          });

          setShowPromptSuggestions(true);
          return;
        }
      }

      // Hide suggestions if not triggered
      if (showPromptSuggestions) {
        // Only hide if we're not actively selecting a suggestion
        const lastSpaceIndex = textBeforeCursor.lastIndexOf(' ');
        const lastTriggerIndex = Math.max(
          textBeforeCursor.lastIndexOf('#'),
          textBeforeCursor.lastIndexOf('@'),
          textBeforeCursor.lastIndexOf('/')
        );

        if (lastTriggerIndex < lastSpaceIndex) {
          setShowPromptSuggestions(false);
        }
      }
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    // Handle Enter key for sending message
    if (e.key === 'Enter' && !e.shiftKey && !showPromptSuggestions) {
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
    if (e.key === 'Tab' && !e.shiftKey && e.target === textareaRef.current && !showPromptSuggestions) {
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

  // Close prompt suggestions when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (textareaRef.current && !textareaRef.current.contains(event.target as Node)) {
        setShowPromptSuggestions(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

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
          className="vs-chat-input-add-context-button"
          onClick={() => alert('Add context clicked')}
          aria-label="Add context"
          onKeyDown={(e) => handleActionKeyDown(e, 0)}
        >
          <PageIcon width={14} height={14} />
          <span>Add Context...</span>
        </Button>
      </div>
      <div style={{ position: 'relative' }}>
        <Input
          ref={textareaRef}
          variant="textarea"
          className="vs-chat-input-textarea"
          value={inputValue}
          onChange={handleInputChange}
          onKeyDown={handleKeyDown}
          placeholder="Add context (#), extensions (@), commands (/)"
          rows={1}
          aria-label="Chat input"
          spellCheck={false}
        />
        {showPromptSuggestions && (
          <PromptSuggestions
            triggerChar={promptTriggerChar}
            onSelect={handlePromptSelect}
            position={promptPosition}
            onClose={() => setShowPromptSuggestions(false)}
          />
        )}
      </div>
      <div className="vs-chat-input-footer">
        <Dropdown
          options={agentOptions}
          selectedValue={selectedAgent}
          onSelect={onAgentChange}
          placeholder="Agent"
          showConfigureOption={true}
          onConfigureClick={() => alert('Configure modes clicked')}
        />

        <Dropdown
          options={modelOptions}
          selectedValue={selectedModel}
          onSelect={setSelectedModel}
          placeholder="Select Model"
        />

        <div className="vs-chat-input-actions">
          <Button
            variant="icon"
            ref={closeButtonRef}
            className="vs-chat-input-action"
            aria-label="Close"
            onKeyDown={(e) => handleActionKeyDown(e, 1)}
          >
            <CloseIcon width={16} height={16} />
          </Button>
          <Button
            variant="icon"
            ref={commandPaletteButtonRef}
            className="vs-chat-input-action"
            aria-label="Command palette"
            onKeyDown={(e) => handleActionKeyDown(e, 2)}
          >
            <CommandPaletteIcon width={16} height={16} />
          </Button>
          <Button
            variant="icon"
            ref={aiTerminalButtonRef}
            className="vs-chat-input-action"
            aria-label="AI terminal"
            onKeyDown={(e) => handleActionKeyDown(e, 3)}
          >
            <span style={{ fontWeight: "bold", fontSize: "14px" }}>A</span>
          </Button>
          <Button
            variant="icon"
            ref={microphoneButtonRef}
            className="vs-chat-input-action"
            aria-label="Microphone"
            onKeyDown={(e) => handleActionKeyDown(e, 4)}
          >
            <MicrophoneIcon width={16} height={16} />
          </Button>
          <Button
            variant="icon"
            ref={sendButtonRef}
            className="vs-chat-input-action"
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
