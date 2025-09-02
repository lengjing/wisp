import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import Tabs from './Tabs';
import Text from './Text';

const meta: Meta<typeof Tabs> = {
  title: 'Components/Tabs',
  component: Tabs,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
};

export default meta;

type Story = StoryObj<typeof Tabs>;

export const Default: Story = {
  args: {
    tabs: [
      {
        id: 'tab1',
        label: 'Tab 1',
        content: (
          <Text variant="body">
            Content for Tab 1. This is the first tab panel.
          </Text>
        ),
      },
      {
        id: 'tab2',
        label: 'Tab 2',
        content: (
          <Text variant="body">
            Content for Tab 2. This is the second tab panel.
          </Text>
        ),
      },
      {
        id: 'tab3',
        label: 'Tab 3',
        content: (
          <Text variant="body">
            Content for Tab 3. This is the third tab panel.
          </Text>
        ),
      },
    ],
  },
};

export const WithLongContent: Story = {
  args: {
    tabs: [
      {
        id: 'overview',
        label: 'Overview',
        content: (
          <div>
            <Text variant="heading">Overview</Text>
            <Text variant="body">
              This is the overview tab with more detailed content. Lorem ipsum dolor sit amet,
              consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore
              magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris
              nisi ut aliquip ex ea commodo consequat.
            </Text>
          </div>
        ),
      },
      {
        id: 'settings',
        label: 'Settings',
        content: (
          <div>
            <Text variant="heading">Settings</Text>
            <Text variant="body">
              This is the settings tab. Duis aute irure dolor in reprehenderit in voluptate
              velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat
              cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
            </Text>
          </div>
        ),
      },
      {
        id: 'advanced',
        label: 'Advanced',
        content: (
          <div>
            <Text variant="heading">Advanced</Text>
            <Text variant="body">
              This is the advanced tab. Sed ut perspiciatis unde omnis iste natus error sit
              voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa
              quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt
              explicabo.
            </Text>
          </div>
        ),
      },
    ],
  },
};
