import { webDarkTheme, webLightTheme, type Theme } from '@fluentui/react-components';

// Custom VS Code dark theme based on Fluent UI
export const vsCodeDarkTheme: Theme = {
  ...webDarkTheme,
  colorBrandBackground: '#0e639c',
  colorBrandBackgroundHover: '#1177bb',
  colorBrandBackgroundPressed: '#0e639c',
  colorBrandBackgroundSelected: '#0e639c',
  colorBrandForeground1: '#ffffff',
  colorBrandForeground2: '#ffffff',
  colorBrandForegroundLink: '#3794ff',
  colorBrandForegroundLinkHover: '#3794ff',
  colorBrandForegroundLinkPressed: '#3794ff',
  colorBrandForegroundLinkSelected: '#3794ff',
  colorNeutralBackground1: '#1e1e1e',
  colorNeutralBackground2: '#252526',
  colorNeutralBackground3: '#2d2d30',
  colorNeutralBackground4: '#3c3c3c',
  colorNeutralBackground5: '#3c3c3c',
  colorNeutralBackground6: '#3c3c3c',
  colorNeutralForeground1: '#cccccc',
  colorNeutralForeground2: '#cccccc',
  colorNeutralForeground3: '#cccccc',
  colorNeutralForeground4: '#cccccc',
  colorNeutralForegroundInverted: '#ffffff',
  colorNeutralForegroundOnBrand: '#ffffff',
  colorNeutralForegroundStatic: '#ffffff',
  colorNeutralStroke1: '#3c3c3c',
  colorNeutralStroke2: '#3c3c3c',
  colorNeutralStroke3: '#3c3c3c',
  colorNeutralStrokeOnBrand: '#0e639c',
  colorNeutralStrokeOnBrand2: '#0e639c',
  colorNeutralStrokeOnBrand3: '#0e639c',
  colorNeutralStrokeAccessible: '#0078d4',
  colorNeutralStrokeAccessibleHover: '#0078d4',
  colorNeutralStrokeAccessiblePressed: '#0078d4',
  colorNeutralStrokeAccessibleSelected: '#0078d4',
};

// Custom VS Code light theme based on Fluent UI
export const vsCodeLightTheme: Theme = {
  ...webLightTheme,
  colorBrandBackground: '#007acc',
  colorBrandBackgroundHover: '#0062a3',
  colorBrandBackgroundPressed: '#007acc',
  colorBrandBackgroundSelected: '#007acc',
  colorNeutralBackground1: '#ffffff',
  colorNeutralBackground2: '#f3f3f3',
  colorNeutralBackground3: '#f3f3f3',
  colorNeutralBackground4: '#e0e0e0',
  colorNeutralBackground5: '#e0e0e0',
  colorNeutralBackground6: '#e0e0e0',
  colorNeutralForeground1: '#000000',
  colorNeutralForeground2: '#000000',
  colorNeutralForeground3: '#000000',
  colorNeutralForeground4: '#000000',
  colorNeutralStroke1: '#e0e0e0',
  colorNeutralStroke2: '#e0e0e0',
  colorNeutralStroke3: '#e0e0e0',
  colorNeutralStrokeAccessible: '#007acc',
  colorNeutralStrokeAccessibleHover: '#007acc',
  colorNeutralStrokeAccessiblePressed: '#007acc',
  colorNeutralStrokeAccessibleSelected: '#007acc',
};

// Function to get the appropriate theme based on the theme name
export const getFluentTheme = (theme: 'dark' | 'light'): Theme => {
  return theme === 'dark' ? vsCodeDarkTheme : vsCodeLightTheme;
};
