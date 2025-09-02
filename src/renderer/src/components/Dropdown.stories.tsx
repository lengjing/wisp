import React, { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import Dropdown from './Dropdown';

const meta: Meta<typeof Dropdown> = {
  title: 'Components/Dropdown',
  component: Dropdown,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
};

export default meta;

type Story = StoryObj<typeof Dropdown>;

const defaultOptions = [
  { value: 'option1', label: 'Option 1' },
  { value: 'option2', label: 'Option 2' },
  { value: 'option3', label: 'Option 3' },
  { value: 'option4', label: 'Option 4' },
];

export const Default: Story = {
  args: {
    options: defaultOptions,
    selectedValue: 'option1',
    placeholder: 'Select an option',
    onSelect: (value) => console.log('Selected:', value),
  },
};

export const WithShortcuts: Story = {
  args: {
    options: [
      { value: 'new', label: 'New File', shortcut: 'Ctrl+N' },
      { value: 'open', label: 'Open File', shortcut: 'Ctrl+O' },
      { value: 'save', label: 'Save File', shortcut: 'Ctrl+S' },
      { value: 'save-as', label: 'Save As...', shortcut: 'Ctrl+Shift+S' },
    ],
    selectedValue: 'new',
    placeholder: 'Select a command',
    onSelect: (value) => console.log('Selected:', value),
  },
};

export const WithConfigureOption: Story = {
  args: {
    options: defaultOptions,
    selectedValue: 'option2',
    placeholder: 'Select an option',
    onSelect: (value) => console.log('Selected:', value),
    showConfigureOption: true,
    onConfigureClick: () => console.log('Configure clicked'),
  },
};

// This story is for demonstration purposes only, as it requires state management
export const Interactive: Story = {
  render: () => {
    const [selectedValue, setSelectedValue] = useState('option1');

    return (
      <Dropdown
        options={defaultOptions}
        selectedValue={selectedValue}
        onSelect={setSelectedValue}
        placeholder="Select an option"
      />
    );
  },
};
