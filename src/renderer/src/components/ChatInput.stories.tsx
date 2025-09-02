import React, { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import ChatInput from './ChatInput';

const meta: Meta<typeof ChatInput> = {
  title: 'Components/ChatInput',
  component: ChatInput,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
};

export default meta;

type Story = StoryObj<typeof ChatInput>;

export const Default: Story = {
  args: {
    onSend: (message) => console.log('Message sent:', message),
    isWorking: false,
    selectedAgent: 'agent',
    onAgentChange: (agent) => console.log('Agent changed to:', agent),
  },
};

export const Working: Story = {
  args: {
    onSend: (message) => console.log('Message sent:', message),
    isWorking: true,
    selectedAgent: 'agent',
    onAgentChange: (agent) => console.log('Agent changed to:', agent),
  },
};

export const WithDifferentAgent: Story = {
  args: {
    onSend: (message) => console.log('Message sent:', message),
    isWorking: false,
    selectedAgent: 'edit',
    onAgentChange: (agent) => console.log('Agent changed to:', agent),
  },
};

// This story is for demonstration purposes only, as it requires state management
export const Interactive: Story = {
  render: () => {
    const [isWorking, setIsWorking] = useState(false);
    const [selectedAgent, setSelectedAgent] = useState('agent');

    return (
      <div style={{ width: '600px' }}>
        <ChatInput
          onSend={(message) => {
            console.log('Message sent:', message);
            setIsWorking(true);
            // Simulate AI response
            setTimeout(() => setIsWorking(false), 1000);
          }}
          isWorking={isWorking}
          selectedAgent={selectedAgent}
          onAgentChange={setSelectedAgent}
        />
      </div>
    );
  },
};
