import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import Chat from './Chat';

const meta: Meta<typeof Chat> = {
  title: 'Components/Chat',
  component: Chat,
  parameters: {
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
};

export default meta;

type Story = StoryObj<typeof Chat>;

export const Default: Story = {
  args: {},
};

export const WithCustomStyle: Story = {
  args: {
    style: {
      width: '100%',
      height: '400px',
      border: '1px solid #ccc',
    },
  },
};
