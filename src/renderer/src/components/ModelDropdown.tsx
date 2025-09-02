import React, { useState, useRef } from 'react';
import Dropdown from './Dropdown';
import { DropdownOption } from './Dropdown.types';
import './ModelDropdown.css';

interface ModelDropdownProps {
  selectedModel: string;
  onModelChange: (model: string) => void;
}

const ModelDropdown: React.FC<ModelDropdownProps> = ({ selectedModel, onModelChange }) => {
  // Define model options
  const modelOptions: DropdownOption[] = [
    { value: 'gpt-4.1', label: 'GPT-4.1' },
    { value: 'gpt-4', label: 'GPT-4' },
    { value: 'gpt-3.5-turbo', label: 'GPT-3.5 Turbo' },
    { value: 'claude-3', label: 'Claude 3' },
    { value: 'gemini-pro', label: 'Gemini Pro' }
  ];

  return (
    <div className="model-dropdown-container">
      <Dropdown
        options={modelOptions}
        selectedValue={selectedModel}
        onSelect={onModelChange}
        placeholder="Select Model"
      />
    </div>
  );
};

export default ModelDropdown;
