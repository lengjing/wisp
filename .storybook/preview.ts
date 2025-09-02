import type { Preview } from "@storybook/react";
import '../src/renderer/src/assets/base.css';
import '../src/renderer/src/assets/main.css';
import '../src/renderer/src/themes/vscode-theme.css';

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
};

export default preview;
