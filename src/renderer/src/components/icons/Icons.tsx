import React from 'react';
import Icon from '../Icon';
import '../Icon.css';

interface IconProps {
  width?: number;
  height?: number;
  color?: string;
  className?: string;
}

export const SearchIcon: React.FC<IconProps> = ({ width = 16, height = 16, color = 'currentColor', className = '' }) => (
  <svg width={width} height={height} viewBox="0 0 16 16" fill={color} xmlns="http://www.w3.org/2000/svg" className={className}>
    <path d="M7.5 1a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13zm0 12a5.5 5.5 0 1 1 0-11 5.5 5.5 0 0 1 0 11z"/>
    <path d="M11.89 10.8l3.7 3.7-.7.7-3.7-3.7a6.42 6.42 0 0 1-3.7 1.2c-3.6 0-6.5-2.9-6.5-6.5S4 0 7.5 0s6.5 2.9 6.5 6.5c0 1.4-.4 2.7-1.2 3.7l-.9.6z"/>
    <path d="M10 7h-5v1h5V7z"/>
  </svg>
);

export const FileCodeIcon: React.FC<IconProps> = ({ width = 16, height = 16, color = 'currentColor', className = '' }) => (
  <svg width={width} height={height} viewBox="0 0 16 16" fill={color} xmlns="http://www.w3.org/2000/svg" className={className}>
    <path d="M9 9H4v1h5V9z"/>
    <path d="M7 12V7H6v5h1z"/>
    <path fillRule="evenodd" clipRule="evenodd" d="M5 3l1-1h7l1 1v7l-1 1h-2v2l-1 1H3l-1-1V6l1-1h2V3zm1 2h4l1 1v4h2V3H7v2zm4 1H3v7h7V9l-1-1H6V6z"/>
  </svg>
);

export const SplitViewIcon: React.FC<IconProps> = ({ width = 16, height = 16, color = 'currentColor', className = '' }) => (
  <svg width={width} height={height} viewBox="0 0 16 16" fill={color} xmlns="http://www.w3.org/2000/svg" className={className}>
    <path d="M14 1H3L2 2v11l1 1h11l1-1V2l-1-1zM8 13H3V2h5v11zm6 0H9V2h5v11z"/>
  </svg>
);

export const SettingsIcon: React.FC<IconProps> = ({ width = 16, height = 16, color = 'currentColor', className = '' }) => (
  <svg width={width} height={height} viewBox="0 0 16 16" fill="none" stroke={color} xmlns="http://www.w3.org/2000/svg" className={className}>
    <path d="M8 1.5a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13zM8 14a6 6 0 1 1 0-12 6 6 0 0 1 0 12z" fill={color}/>
    <path d="M9 9H6.5V8H9v1zm.5-2H6V6h3.5v1zM9 5H6.5V4H9v1z" fill={color}/>
  </svg>
);

export const BellIcon: React.FC<IconProps> = ({ width = 16, height = 16, color = 'currentColor', className = '' }) => (
  <svg width={width} height={height} viewBox="0 0 16 16" fill={color} xmlns="http://www.w3.org/2000/svg" className={className}>
    <path d="M8 1.5A3.5 3.5 0 0 0 4.5 5v.1c0 .91-.36 1.77-1 2.4-.34.34-.82.9-1 1.11A1.5 1.5 0 0 0 3 10.5h10a1.5 1.5 0 0 0 .5-2.89c-.19-.21-.66-.77-1-1.11a3.99 3.99 0 0 1-1-2.4V5A3.5 3.5 0 0 0 8 1.5ZM6 10.5a2 2 0 1 0 4 0h-4Z"/>
  </svg>
);

export const CommandPaletteNewIcon: React.FC<IconProps> = ({ width = 16, height = 16, color = 'currentColor', className = '' }) => (
  <svg width={width} height={height} viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <path d="M3.75 7.5h8.5a.75.75 0 0 1 0 1.5h-8.5a.75.75 0 0 1 0-1.5z" fill={color}/>
  </svg>
);

export const HistoryClockIcon: React.FC<IconProps> = ({ width = 16, height = 16, color = 'currentColor', className = '' }) => (
  <svg width={width} height={height} viewBox="0 0 16 16" fill={color} xmlns="http://www.w3.org/2000/svg" className={className}>
    <path d="M8 1a7 7 0 1 0 0 14A7 7 0 0 0 8 1zm0 13a6 6 0 1 1 0-12 6 6 0 0 1 0 12zm1-6.4V4.5h-1.5v4l3.4 2 .6-1-2.5-1.5z"/>
  </svg>
);

export const ArrowRightIcon: React.FC<IconProps> = ({ width = 16, height = 16, color = 'currentColor', className = '' }) => (
  <svg width={width} height={height} viewBox="0 0 16 16" fill={color} xmlns="http://www.w3.org/2000/svg" className={className}>
    <path d="M8.1 3.5L9.5 2.1 13.9 6.5 9.5 10.9 8.1 9.5 10.6 7 2 7 2 5 10.6 5 8.1 2.5z"/>
  </svg>
);

export const RefreshRotateIcon: React.FC<IconProps> = ({ width = 16, height = 16, color = 'currentColor', className = '' }) => (
  <svg width={width} height={height} viewBox="0 0 16 16" fill={color} xmlns="http://www.w3.org/2000/svg" className={className}>
    <path d="M11.1 4c.9.9 1.6 1.9 2.1 3.1.5 1.1.8 2.3.8 3.6 0 .7-.1 1.4-.2 2.1-.2.7-.4 1.3-.8 1.9L14.2 16c.5-.8.9-1.6 1.2-2.5.3-.9.4-1.9.4-2.9 0-1.5-.3-2.9-.8-4.2-.6-1.3-1.4-2.5-2.4-3.5L14 1.5 11.5 1 11 3.5l.1.5zM10 14.5c-1.1.7-2.5 1-4 1-2 0-3.7-.7-5.1-2.1C.7 12.1 0 10.4 0 8.3c0-1.5.3-2.9 1-4.1L0 2.5 1.5 2 2 4.5 1.5 5c-.9.9-1.6 1.9-2 3-.5 1.2-.7 2.4-.7 3.7 0 1.9.7 3.5 2 4.9 1.3 1.4 2.9 2 4.7 2 1.2 0 2.3-.3 3.3-.8l1.2.7z"/>
  </svg>
);

export const CloseXCircleIcon: React.FC<IconProps> = ({ width = 16, height = 16, color = 'currentColor', className = '' }) => (
  <svg width={width} height={height} viewBox="0 0 16 16" fill={color} xmlns="http://www.w3.org/2000/svg" className={className}>
    <path d="M8.6 1c1.6.1 3.1.9 4.2 2 1.3 1.4 2 3.1 2 5.1 0 1.6-.6 3.1-1.6 4.4-1 1.2-2.4 2.1-4 2.4-1.6.3-3.2.1-4.6-.7-1.4-.8-2.5-2-3.1-3.5C.9 9.2.8 7.5 1.3 6c.5-1.6 1.4-2.9 2.8-3.8C5.4 1.3 7 .9 8.6 1zm.5 12.9c1.3-.3 2.5-1 3.4-2.1.8-1.1 1.3-2.4 1.2-3.8 0-1.6-.6-3.2-1.7-4.3-1-1-2.2-1.6-3.6-1.7-1.3-.1-2.7.2-3.8 1-1.1.8-1.9 1.9-2.3 3.3-.4 1.3-.4 2.7.2 4 .6 1.3 1.5 2.3 2.7 3 1.2.7 2.6.9 3.9.6z"/>
    <path d="M7.9 7.5L10.3 5l.7.7-2.4 2.5 2.4 2.5-.7.7-2.4-2.5-2.4 2.5-.7-.7 2.4-2.5-2.4-2.5.7-.7 2.4 2.5z"/>
  </svg>
);

export const CloseIcon: React.FC<IconProps> = ({ width = 16, height = 16, color = 'currentColor', className = '' }) => (
  <svg width={width} height={height} viewBox="0 0 16 16" fill={color} xmlns="http://www.w3.org/2000/svg" className={className}>
    <path d="M8.707 8l3.647-3.646-.707-.708L8 7.293 4.354 3.646l-.708.708L7.293 8l-3.647 3.646.708.708L8.707 8z"/>
  </svg>
);

export const MoreDotIcon: React.FC<IconProps> = ({ width = 16, height = 16, color = 'currentColor', className = '' }) => (
  <svg width={width} height={height} viewBox="0 0 16 16" fill={color} xmlns="http://www.w3.org/2000/svg" className={className}>
    <path d="M8 4a1 1 0 1 1 0-2 1 1 0 0 1 0 2zm0 5a1 1 0 1 1 0-2 1 1 0 0 1 0 2zm0 5a1 1 0 1 1 0-2 1 1 0 0 1 0 2z"/>
  </svg>
);

export const OptimizeToolIcon: React.FC<IconProps> = ({ width = 16, height = 16, color = 'currentColor', className = '' }) => (
  <svg width={width} height={height} viewBox="0 0 16 16" fill={color} xmlns="http://www.w3.org/2000/svg" className={className}>
    <path fillRule="evenodd" clipRule="evenodd" d="M7 2.99v-.99h1v.99h7v1.02h-7v1.49h5.25v1H8v1.49h3.25v1H8v1.49h5.25v1H8v1.49h7v1.02h-7v.99h-1v-.99h-7v-1.02h7v-1.49h-5.25v-1h5.25v-1.49h-3.25v-1h3.25v-1.49h-5.25v-1h5.25v-1.49h-7v-1.02h7z"/>
  </svg>
);

export const InfoIcon: React.FC<IconProps> = ({ width = 16, height = 16, color = 'currentColor', className = '' }) => (
  <svg width={width} height={height} viewBox="0 0 16 16" fill={color} xmlns="http://www.w3.org/2000/svg" className={className}>
    <path d="M8 1a7 7 0 1 0 0 14A7 7 0 0 0 8 1zm0 13a6 6 0 1 1 0-12 6 6 0 0 1 0 12zm-1-5h2v2H7V9zm0-5h2v4H7V4z"/>
  </svg>
);

export const ChevronDownIcon: React.FC<IconProps> = ({ width = 16, height = 16, color = 'currentColor', className = '' }) => (
  <svg width={width} height={height} viewBox="0 0 16 16" fill={color} xmlns="http://www.w3.org/2000/svg" className={className}>
    <path d="M7.9 10.8L12 6.7l-.7-.7-3.4 3.4L4.7 6l-.7.7 3.9 4.1z"/>
  </svg>
);

export const DotDotsIcon: React.FC<IconProps> = ({ width = 16, height = 16, color = 'currentColor', className = '' }) => (
  <svg width={width} height={height} viewBox="0 0 16 16" fill={color} xmlns="http://www.w3.org/2000/svg" className={className}>
    <path d="M11.3 8.3H12.7V9.7H11.3V8.3Z"/>
    <path d="M9.3 8.3H10.7V9.7H9.3V8.3Z"/>
    <path d="M7.3 8.3H8.7V9.7H7.3V8.3Z"/>
    <path d="M5.3 8.3H6.7V9.7H5.3V8.3Z"/>
    <path d="M3.3 8.3H4.7V9.7H3.3V8.3Z"/>
  </svg>
);

export const SendArrowIcon: React.FC<IconProps> = ({ width = 16, height = 16, color = 'currentColor', className = '' }) => (
  <svg width={width} height={height} viewBox="0 0 16 16" fill={color} xmlns="http://www.w3.org/2000/svg" className={className}>
    <path d="M14.85 8.5l-2.66 2.83-.7-.71 1.44-1.54L1 9.02v-1l11.93-.06-1.44-1.54.7-.7 2.66 2.78z"/>
  </svg>
);

export const ChatIcon: React.FC<IconProps> = ({ width = 24, height = 24, color = 'currentColor', className = '' }) => (
  <svg width={width} height={height} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <path d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM16 13H13V16C13 16.55 12.55 17 12 17C11.45 17 11 16.55 11 16V13H8C7.45 13 7 12.55 7 12C7 11.45 7.45 11 8 11H11V8C11 7.45 11.45 7 12 7C12.55 7 13 7.45 13 8V11H16C16.55 11 17 11.45 17 12C17 12.55 16.55 13 16 13Z" fill={color}/>
  </svg>
);

export const EmptyStateIcon: React.FC<IconProps> = ({ width = 48, height = 48, color = '#8c8c8c', className = '' }) => (
  <svg width={width} height={height} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <path d="M24 4L42 15V33L24 44L6 33V15L24 4Z" stroke={color} strokeWidth="2"/>
    <path d="M24 22V30" stroke={color} strokeWidth="2"/>
    <circle cx="24" cy="18" r="2" fill={color}/>
  </svg>
);

export const MicrophoneIcon: React.FC<IconProps> = ({ width = 16, height = 16, color = 'currentColor', className = '' }) => (
  <svg width={width} height={height} viewBox="0 0 16 16" fill={color} xmlns="http://www.w3.org/2000/svg" className={className}>
    <path d="M8 10.5c1.4 0 2.5-1.1 2.5-2.5V3.5C10.5 2.1 9.4 1 8 1S5.5 2.1 5.5 3.5V8c0 1.4 1.1 2.5 2.5 2.5z"/>
    <path d="M12.5 8c0 2.2-1.6 4-3.7 4.4v1.1h2.2v1H5v-1h2.2v-1.1C5.1 12 3.5 10.2 3.5 8h1c0 1.9 1.6 3.5 3.5 3.5S11.5 9.9 11.5 8h1z"/>
  </svg>
);

export const PlayIcon: React.FC<IconProps> = ({ width = 16, height = 16, color = 'currentColor', className = '' }) => (
  <svg width={width} height={height} viewBox="0 0 16 16" fill={color} xmlns="http://www.w3.org/2000/svg" className={className}>
    <path d="M4 2.75v10.5L12 8 4 2.75z"/>
  </svg>
);

export const MicrophoneOffIcon: React.FC<IconProps> = ({ width = 16, height = 16, color = 'currentColor', className = '' }) => (
  <svg width={width} height={height} viewBox="0 0 16 16" fill={color} xmlns="http://www.w3.org/2000/svg" className={className}>
    <path d="M13.893 13.207l-1.714-1.714a6 6 0 0 1-2.18.964v1.043h-2v-1.043a6 6 0 0 1-4-3.243l1.286-.763a4.5 4.5 0 0 0 2.714 2.293V9.157L2.707 3.865l1.107-1.107 11.186 11.186-1.107 1.264zM8 11.5a3.48 3.48 0 0 0 2.5-1.05L6.157 6.107c-.057.307-.157.6-.157.893 0 2.5 2 4.5 2 4.5zM10.5 8V3.5C10.5 2.1 9.4 1 8 1 6.6 1 5.5 2.1 5.5 3.5v3.95L10.5 8z"/>
  </svg>
);

export const CommandPaletteIcon: React.FC<IconProps> = ({ width = 16, height = 16, color = 'currentColor', className = '' }) => (
  <svg width={width} height={height} viewBox="0 0 16 16" fill={color} xmlns="http://www.w3.org/2000/svg" className={className}>
    <path d="M3.75 7.5h8.5a.75.75 0 0 1 0 1.5h-8.5a.75.75 0 0 1 0-1.5z"/>
  </svg>
);

export const PageIcon: React.FC<IconProps> = ({ width = 16, height = 16, color = 'currentColor', className = '' }) => (
  <svg width={width} height={height} viewBox="0 0 16 16" fill={color} xmlns="http://www.w3.org/2000/svg" className={className}>
    <path d="M3 2h7l3 3v9H3V2zm6 1v2h2l-2-2zM4 5h8v1H4V5zm0 2h8v1H4V7zm0 2h8v1H4V9zm0 2h8v1H4v-1z"/>
  </svg>
);
