import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';

const meta: Meta = {
  title: 'Introduction',
  component: () => <div>Welcome to Storybook</div>,
};

export default meta;
type Story = StoryObj;

export const Welcome: Story = {
  render: () => (
    <div>
      <h1>Welcome to Storybook</h1>
      <p>This is a simple test story to verify that Storybook is working correctly.</p>
    </div>
  ),
};
