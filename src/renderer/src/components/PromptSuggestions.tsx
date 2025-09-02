import React, { useState, useEffect, useRef } from 'react';
import './PromptSuggestions.css';

interface PromptSuggestion {
  id: string;
  label: string;
  type: 'file' | 'extension' | 'command';
  description?: string;
}

interface PromptSuggestionsProps {
  triggerChar: '#' | '@' | '/';
  onSelect: (suggestion: PromptSuggestion) => void;
  position: { x: number; y: number };
  onClose: () => void;
}

const PromptSuggestions: React.FC<PromptSuggestionsProps> = ({
  triggerChar,
  onSelect,
  position,
  onClose
}) => {
  const [suggestions, setSuggestions] = useState<PromptSuggestion[]>([]);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const suggestionRefs = useRef<HTMLDivElement[]>([]);

  // Mock data for suggestions based on trigger character
  useEffect(() => {
    let mockSuggestions: PromptSuggestion[] = [];

    switch (triggerChar) {
      case '#':
        mockSuggestions = [
          { id: 'file1', label: 'src/App.tsx', type: 'file', description: 'Main application component' },
          { id: 'file2', label: 'src/components/Chat.tsx', type: 'file', description: 'Chat component' },
          { id: 'file3', label: 'src/services/ChatAgentService.ts', type: 'file', description: 'Chat agent service' },
          { id: 'file4', label: 'package.json', type: 'file', description: 'Project dependencies' },
          { id: 'file5', label: 'README.md', type: 'file', description: 'Project documentation' }
        ];
        break;
      case '@':
        mockSuggestions = [
          { id: 'ext1', label: '@github', type: 'extension', description: 'GitHub integration' },
          { id: 'ext2', label: '@stackoverflow', type: 'extension', description: 'Stack Overflow search' },
          { id: 'ext3', label: '@npm', type: 'extension', description: 'NPM package search' },
          { id: 'ext4', label: '@docs', type: 'extension', description: 'Documentation search' },
          { id: 'ext5', label: '@terminal', type: 'extension', description: 'Terminal command help' }
        ];
        break;
      case '/':
        mockSuggestions = [
          { id: 'cmd1', label: '/explain', type: 'command', description: 'Explain selected code' },
          { id: 'cmd2', label: '/fix', type: 'command', description: 'Fix issues in selected code' },
          { id: 'cmd3', label: '/generate', type: 'command', description: 'Generate new code' },
          { id: 'cmd4', label: '/test', type: 'command', description: 'Generate unit tests' },
          { id: 'cmd5', label: '/refactor', type: 'command', description: 'Refactor selected code' }
        ];
        break;
    }

    setSuggestions(mockSuggestions);
  }, [triggerChar]);

  // Handle click outside to close suggestions
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        onClose();
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [onClose]);

  // Handle keyboard navigation
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowDown') {
        event.preventDefault();
        setSelectedIndex(prev => (prev + 1) % suggestions.length);
      } else if (event.key === 'ArrowUp') {
        event.preventDefault();
        setSelectedIndex(prev => (prev - 1 + suggestions.length) % suggestions.length);
      } else if (event.key === 'Enter') {
        event.preventDefault();
        if (suggestions[selectedIndex]) {
          onSelect(suggestions[selectedIndex]);
        }
      } else if (event.key === 'Tab') {
        event.preventDefault();
        if (suggestions[selectedIndex]) {
          onSelect(suggestions[selectedIndex]);
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedIndex, suggestions, onSelect]);

  // Focus the selected item when index changes
  useEffect(() => {
    if (suggestionRefs.current[selectedIndex]) {
      suggestionRefs.current[selectedIndex].focus();
    }
  }, [selectedIndex]);

  const handleSuggestionClick = (suggestion: PromptSuggestion) => {
    onSelect(suggestion);
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'file':
        return (
          <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
            <path d="M3 2l.01 12h10V5.5l-.5-.5H9V2H3zm11 12H2V2h6v3h3v7h1z" />
          </svg>
        );
      case 'extension':
        return (
          <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
            <path d="M8 1l2 2h2.5L10 5.5 12.5 8 10 10.5 7.5 8 5 5.5 2.5 8 5 10.5 7.5 13 10 10.5 12.5 13H14v-2.5L11.5 8 14 5.5V3h-2.5L9 1H8z" />
          </svg>
        );
      case 'command':
        return (
          <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
            <path d="M3 8l4-4v3h6v2H7v3l-4-4z" />
          </svg>
        );
      default:
        return null;
    }
  };

  if (suggestions.length === 0) return null;

  return (
    <div
      ref={containerRef}
      className="vs-prompt-suggestions"
      style={{
        position: 'absolute',
        top: position.y,
        left: position.x,
        zIndex: 1000
      }}
    >
      <div className="vs-prompt-suggestions-list">
        {suggestions.map((suggestion, index) => (
          <div
            key={suggestion.id}
            ref={(el) => {
              if (el) {
                suggestionRefs.current[index] = el;
              }
            }}
            className={`vs-prompt-suggestion-item ${index === selectedIndex ? 'selected' : ''}`}
            onClick={() => handleSuggestionClick(suggestion)}
            tabIndex={-1}
            role="option"
            aria-selected={index === selectedIndex}
          >
            <div className="vs-prompt-suggestion-icon">
              {getTypeIcon(suggestion.type)}
            </div>
            <div className="vs-prompt-suggestion-content">
              <div className="vs-prompt-suggestion-label">{suggestion.label}</div>
              {suggestion.description && (
                <div className="vs-prompt-suggestion-description">{suggestion.description}</div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PromptSuggestions;
