import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import Alert from './Alert';

const meta: Meta<typeof Alert> = {
  title: 'Components/Alert',
  component: Alert,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: { type: 'radio' },
      options: ['info', 'success', 'warning', 'error'],
    },
    closable: {
      control: 'boolean',
    },
  },
};

export default meta;

type Story = StoryObj<typeof Alert>;

export const Info: Story = {
  args: {
    children: 'This is an info alert',
    variant: 'info',
  },
};

export const Success: Story = {
  args: {
    children: 'This is a success alert',
    variant: 'success',
  },
};

export const Warning: Story = {
  args: {
    children: 'This is a warning alert',
    variant: 'warning',
  },
};

export const Error: Story = {
  args: {
    children: 'This is an error alert',
    variant: 'error',
  },
};

export const Closable: Story = {
  args: {
    children: 'This is a closable alert',
    variant: 'info',
    closable: true,
    onClose: () => console.log('Alert closed'),
  },
};
