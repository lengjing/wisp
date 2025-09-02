import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import Container from './Container';
import Text from './Text';

const meta: Meta<typeof Container> = {
  title: 'Components/Container',
  component: Container,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: { type: 'radio' },
      options: ['default', 'flex', 'grid'],
    },
    direction: {
      control: { type: 'radio' },
      options: ['row', 'column'],
    },
  },
};

export default meta;

type Story = StoryObj<typeof Container>;

export const Default: Story = {
  args: {
    children: (
      <>
        <Text variant="body">Container Content 1</Text>
        <Text variant="body">Container Content 2</Text>
      </>
    ),
    variant: 'default',
  },
};

export const FlexRow: Story = {
  args: {
    children: (
      <>
        <Text variant="body">Item 1</Text>
        <Text variant="body">Item 2</Text>
        <Text variant="body">Item 3</Text>
      </>
    ),
    variant: 'flex',
    direction: 'row',
  },
};

export const FlexColumn: Story = {
  args: {
    children: (
      <>
        <Text variant="body">Item 1</Text>
        <Text variant="body">Item 2</Text>
        <Text variant="body">Item 3</Text>
      </>
    ),
    variant: 'flex',
    direction: 'column',
  },
};
