import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import Input from './Input';

const meta: Meta<typeof Input> = {
  title: 'Components/Input',
  component: Input,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: { type: 'radio' },
      options: ['default', 'textarea'],
    },
    placeholder: {
      control: 'text',
    },
    disabled: {
      control: 'boolean',
    },
  },
};

export default meta;

type Story = StoryObj<typeof Input>;

export const Default: Story = {
  args: {
    variant: 'default',
    placeholder: 'Enter text...',
  },
};

export const Textarea: Story = {
  args: {
    variant: 'textarea',
    placeholder: 'Enter multi-line text...',
  },
};

export const Disabled: Story = {
  args: {
    variant: 'default',
    placeholder: 'Disabled input',
    disabled: true,
  },
};
