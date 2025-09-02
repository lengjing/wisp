import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import Text from './Text';

const meta: Meta<typeof Text> = {
  title: 'Components/Text',
  component: Text,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: { type: 'radio' },
      options: ['heading', 'subheading', 'body', 'caption', 'small'],
    },
  },
};

export default meta;

type Story = StoryObj<typeof Text>;

export const Heading: Story = {
  args: {
    children: 'Heading Text',
    variant: 'heading',
  },
};

export const Subheading: Story = {
  args: {
    children: 'Subheading Text',
    variant: 'subheading',
  },
};

export const Body: Story = {
  args: {
    children: 'Body Text',
    variant: 'body',
  },
};

export const Caption: Story = {
  args: {
    children: 'Caption Text',
    variant: 'caption',
  },
};

export const Small: Story = {
  args: {
    children: 'Small Text',
    variant: 'small',
  },
};
