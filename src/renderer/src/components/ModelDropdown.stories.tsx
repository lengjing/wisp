import React, { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import ModelDropdown from './ModelDropdown';

const meta: Meta<typeof ModelDropdown> = {
  title: 'Components/ModelDropdown',
  component: ModelDropdown,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
};

export default meta;

type Story = StoryObj<typeof ModelDropdown>;

export const Default: Story = {
  args: {
    selectedModel: 'gpt-4',
    onModelChange: (model) => console.log('Model changed to:', model),
  },
};

// This story is for demonstration purposes only, as it requires state management
export const Interactive: Story = {
  render: () => {
    const [selectedModel, setSelectedModel] = useState('gpt-4');

    return (
      <ModelDropdown
        selectedModel={selectedModel}
        onModelChange={setSelectedModel}
      />
    );
  },
};
