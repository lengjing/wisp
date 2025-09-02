import React, { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import PromptSuggestions from './PromptSuggestions';

const meta: Meta<typeof PromptSuggestions> = {
  title: 'Components/PromptSuggestions',
  component: PromptSuggestions,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
};

export default meta;

type Story = StoryObj<typeof PromptSuggestions>;

export const FileSuggestions: Story = {
  args: {
    triggerChar: '#',
    position: { x: 100, y: 100 },
    onSelect: (suggestion) => console.log('Selected:', suggestion),
    onClose: () => console.log('Closed'),
  },
};

export const ExtensionSuggestions: Story = {
  args: {
    triggerChar: '@',
    position: { x: 100, y: 100 },
    onSelect: (suggestion) => console.log('Selected:', suggestion),
    onClose: () => console.log('Closed'),
  },
};

export const CommandSuggestions: Story = {
  args: {
    triggerChar: '/',
    position: { x: 100, y: 100 },
    onSelect: (suggestion) => console.log('Selected:', suggestion),
    onClose: () => console.log('Closed'),
  },
};

// This story is for demonstration purposes only, as it requires state management
export const Interactive: Story = {
  render: () => {
    const [isVisible, setIsVisible] = useState(false);
    const [triggerChar, setTriggerChar] = useState<'#' | '@' | '/'>('#');

    return (
      <div>
        <div style={{ marginBottom: '20px' }}>
          <button onClick={() => { setIsVisible(true); setTriggerChar('#'); }}>
            Show File Suggestions
          </button>
          <button onClick={() => { setIsVisible(true); setTriggerChar('@'); }}>
            Show Extension Suggestions
          </button>
          <button onClick={() => { setIsVisible(true); setTriggerChar('/'); }}>
            Show Command Suggestions
          </button>
        </div>

        {isVisible && (
          <div style={{ position: 'relative', width: '400px', height: '300px' }}>
            <PromptSuggestions
              triggerChar={triggerChar}
              position={{ x: 50, y: 50 }}
              onSelect={(suggestion) => {
                console.log('Selected:', suggestion);
                setIsVisible(false);
              }}
              onClose={() => setIsVisible(false)}
            />
          </div>
        )}
      </div>
    );
  },
};
