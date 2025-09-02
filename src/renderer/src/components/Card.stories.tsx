import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import Card from './Card';
import Text from './Text';

const meta: Meta<typeof Card> = {
  title: 'Components/Card',
  component: Card,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: { type: 'radio' },
      options: ['default', 'elevated'],
    },
  },
};

export default meta;

type Story = StoryObj<typeof Card>;

export const Default: Story = {
  args: {
    children: (
      <div style={{ padding: '20px' }}>
        <Text variant="heading">Card Title</Text>
        <Text variant="body">
          This is a card component with some content inside.
        </Text>
      </div>
    ),
    variant: 'default',
  },
};

export const Elevated: Story = {
  args: {
    children: (
      <div style={{ padding: '20px' }}>
        <Text variant="heading">Card Title</Text>
        <Text variant="body">
          This is an elevated card component with some content inside.
        </Text>
      </div>
    ),
    variant: 'elevated',
  },
};
