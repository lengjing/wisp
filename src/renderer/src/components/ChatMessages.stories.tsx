import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import ChatMessages from './ChatMessages';

const meta: Meta<typeof ChatMessages> = {
  title: 'Components/ChatMessages',
  component: ChatMessages,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
};

export default meta;

type Story = StoryObj<typeof ChatMessages>;

const sampleMessages = [
  {
    id: '1',
    content: 'Hello, how can I help you today?',
    role: 'assistant' as const,
    timestamp: new Date(Date.now() - 300000),
    agent: 'agent',
  },
  {
    id: '2',
    content: 'I need help with my React component.',
    role: 'user' as const,
    timestamp: new Date(Date.now() - 240000),
    agent: 'user',
  },
  {
    id: '3',
    content: 'Sure, I can help with that. What seems to be the issue?',
    role: 'assistant' as const,
    timestamp: new Date(Date.now() - 180000),
    agent: 'agent',
  },
];

export const WithMessages: Story = {
  args: {
    messages: sampleMessages,
  },
};

export const Empty: Story = {
  args: {
    messages: [],
  },
};

export const WithWorkingIndicator: Story = {
  args: {
    messages: [
      ...sampleMessages,
      {
        id: '4',
        content: '',
        role: 'assistant' as const,
        timestamp: new Date(),
        agent: 'agent',
        status: 'working',
      },
    ],
  },
};

export const WithOptimizingIndicator: Story = {
  args: {
    messages: [
      ...sampleMessages,
      {
        id: '5',
        content: '',
        role: 'assistant' as const,
        timestamp: new Date(),
        agent: 'agent',
        status: 'optimizing',
      },
    ],
  },
};
