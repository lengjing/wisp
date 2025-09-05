import React from 'react';
import { Dropdown, Option, Text } from '@fluentui/react-components';
import { Bot24Regular } from '@fluentui/react-icons';
import './ChatHeader.css';

interface ChatHeaderProps {
  selectedAgent: string;
  onAgentChange: (agent: string) => void;
  agentOptions: { key: string; label: string }[];
}

const ChatHeader: React.FC<ChatHeaderProps> = ({
  selectedAgent,
  onAgentChange,
  agentOptions
}) => {
  return (
    <div className="chat-header">
      <div className="header-left">
        <Bot24Regular className="header-icon" />
        <Text weight="semibold" className="header-title">GitHub Copilot</Text>
      </div>
      <div className="header-right">
        <Dropdown
          value={selectedAgent}
          selectedOptions={[selectedAgent]}
          onOptionSelect={(e, data) => onAgentChange(data.optionValue || 'Ask')}
          className="agent-selector"
        >
          {agentOptions.map(option => (
            <Option key={option.key} value={option.label}>
              {option.label}
            </Option>
          ))}
        </Dropdown>
      </div>
    </div>
  );
};

export default ChatHeader;
