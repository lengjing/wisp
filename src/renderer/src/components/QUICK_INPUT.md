# QuickInput Component

A VS Code-style quick input component for React applications.

## Features

- VS Code-like appearance and behavior
- Keyboard navigation (arrow keys, Enter, Escape)
- Filtering/search functionality
- Progress indication
- Back button support
- Customizable buttons
- Separator support
- Icon support for items
- Detailed item descriptions

## Usage

```tsx
import QuickInput from './QuickInput';
import { QuickInputItem } from './QuickInput';

const items: QuickInputItem[] = [
  {
    id: '1',
    label: 'New File',
    description: 'Create a new file',
    detail: 'Ctrl+N'
  },
  {
    id: 'separator1',
    label: '',
    separator: true
  },
  {
    id: '2',
    label: 'Exit',
    description: 'Close the application'
  }
];

<QuickInput
  isOpen={isQuickInputOpen}
  onClose={() => setIsQuickInputOpen(false)}
  title="Command Palette"
  placeholder="Type to filter commands..."
  items={items}
  onDidAccept={(item) => console.log('Selected:', item)}
  progress={progressValue} // Optional: 0-100 percentage
  showBackButton={true}
  onBackButtonClick={() => console.log('Back clicked')}
  buttons={[
    {
      label: 'Cancel',
      onClick: () => setIsQuickInputOpen(false)
    }
  ]}
/>
```

## Props

| Prop | Type | Description |
|------|------|-------------|
| `isOpen` | boolean | Controls the visibility of the quick input |
| `onClose` | () => void | Callback when the quick input is closed |
| `title` | string (optional) | Title for the quick input header |
| `placeholder` | string (optional) | Placeholder text for the filter input |
| `items` | QuickInputItem[] | Array of items to display |
| `onDidAccept` | (item: QuickInputItem) => void (optional) | Callback when an item is selected |
| `onDidChangeSelection` | (item: QuickInputItem) => void (optional) | Callback when selection changes |
| `buttons` | { label: string; onClick: () => void }[] (optional) | Buttons to display at the bottom |
| `canSelectMany` | boolean (optional) | Whether multiple items can be selected |
| `showBackButton` | boolean (optional) | Whether to show the back button |
| `onBackButtonClick` | () => void (optional) | Callback when back button is clicked |
| `progress` | number (optional) | Progress percentage (0-100) |

## QuickInputItem

| Property | Type | Description |
|----------|------|-------------|
| `id` | string | Unique identifier for the item |
| `label` | string | Display label for the item |
| `description` | string (optional) | Secondary text displayed next to the label |
| `detail` | string (optional) | Additional detail text displayed below the label |
| `icon` | React.ReactNode (optional) | Icon to display next to the label |
| `separator` | boolean (optional) | Whether this item is a separator |

## Styling

The component uses CSS variables for theming, matching VS Code's color scheme. You can customize the appearance by overriding the following variables:

- `--vscode-background`
- `--vscode-foreground`
- `--vscode-panel-background`
- `--vscode-panel-border`
- `--vscode-input-background`
- `--vscode-input-foreground`
- `--vscode-input-placeholderForeground`
- `--vscode-inputOption-activeBorder`
- `--vscode-button-background`
- `--vscode-button-foreground`
- `--vscode-button-hoverBackground`
- `--vscode-widget-shadow`
