import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import Notification from './Notification';

const meta: Meta<typeof Notification> = {
  title: 'Components/Notification',
  component: Notification,
  parameters: {
    layout: 'padded',
  },
  tags: ['autodocs'],
  argTypes: {
    type: {
      control: { type: 'radio' },
      options: ['info', 'warning', 'error', 'success'],
    },
    closable: {
      control: 'boolean',
    },
    showSettings: {
      control: 'boolean',
    },
    onClose: { action: 'closed' },
    onSettingsClick: { action: 'settings clicked' },
  },
};

export default meta;

type Story = StoryObj<typeof Notification>;

export const Info: Story = {
  args: {
    children: 'This is an information notification',
    type: 'info',
    closable: true,
    showSettings: false,
  },
};

export const Warning: Story = {
  args: {
    children: 'Generating content. Please try again later.',
    type: 'warning',
    closable: true,
    showSettings: true,
  },
};

export const Error: Story = {
  args: {
    children: 'An error occurred while processing your request',
    type: 'error',
    closable: true,
    showSettings: false,
  },
};

export const Success: Story = {
  args: {
    children: 'Operation completed successfully',
    type: 'success',
    closable: true,
    showSettings: false,
  },
};

export const WithSettings: Story = {
  args: {
    children: 'Click the settings icon to configure notification preferences',
    type: 'info',
    closable: true,
    showSettings: true,
  },
};

export const Fixed: Story = {
  render: (args) => (
    <div className="vs-notification-container">
      <Notification {...args} />
    </div>
  ),
  args: {
    children: 'This notification is fixed to the top of the screen',
    type: 'warning',
    closable: true,
    showSettings: true,
  },
};
