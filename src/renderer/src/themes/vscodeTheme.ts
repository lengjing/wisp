import { webDarkTheme, webLightTheme } from '@fluentui/react-components'
import type { Theme } from '@fluentui/react-components'

export const vscodeDarkTheme: Theme = {
  ...webDarkTheme,
  colorBrandForeground1: '#0078d4', // VS Code blue
  colorBrandForeground2: '#0078d4',
  colorBrandBackground: '#0078d4',
  colorBrandBackgroundHover: '#106ebe',
  colorBrandBackgroundPressed: '#005a9e',
  colorBrandBackgroundSelected: '#106ebe',
  colorNeutralBackground1: '#1e1e1e', // VS Code background
  colorNeutralBackground2: '#252526', // Slightly lighter
  colorNeutralBackground3: '#2d2d30', // Even lighter
  colorNeutralForeground1: '#cccccc', // VS Code text
  colorNeutralForeground2: '#aaaaaa', // Slightly dimmer text
  colorNeutralStroke1: '#3c3c3c', // Border color
  colorNeutralStroke2: '#444444'
}

export const vscodeLightTheme: Theme = {
  ...webLightTheme,
  // colorNeutralBackground1: '#ffffff', // VS Code background
  // colorNeutralBackground2: '#f3f3f3', // Slightly darker
  // colorNeutralBackground3: '#e7e7e7', // Even darker
  // colorNeutralForeground1: '#1e1e1e', // VS Code text
  // colorNeutralForeground2: '#424242' // Slightly dimmer text
}
