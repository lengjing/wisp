import React from 'react';
import './Notification.css';

interface NotificationProps {
  /**
   * The content of the notification
   */
  children: React.ReactNode;
  /**
   * The type of notification
   */
  type?: 'info' | 'warning' | 'error' | 'success';
  /**
   * Whether the notification can be closed
   */
  closable?: boolean;
  /**
   * Whether to show a settings button
   */
  showSettings?: boolean;
  /**
   * Callback when the notification is closed
   */
  onClose?: () => void;
  /**
   * Callback when the settings button is clicked
   */
  onSettingsClick?: () => void;
  /**
   * Additional CSS class name
   */
  className?: string;
}

const Notification: React.FC<NotificationProps> = ({
  children,
  type = 'info',
  closable = true,
  showSettings = false,
  onClose,
  onSettingsClick,
  className = '',
}) => {
  const baseClasses = `vs-notification vs-notification--${type}`;
  const combinedClasses = `${baseClasses} ${className}`.trim();

  return (
    <div className={combinedClasses} role="alert">
      <div className="vs-notification__icon">
        {type === 'warning' && (
          <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
            <path fillRule="evenodd" clipRule="evenodd" d="M7.56 1h.88l6.54 12.26-.44.74H1.44L1 13.26 7.56 1zM8 2.28L2.28 13H13.7L8 2.28zM8.625 12v-1h-1.25v1h1.25zm-1.25-2V6h1.25v4h-1.25z" />
          </svg>
        )}
        {type === 'error' && (
          <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
            <path fillRule="evenodd" clipRule="evenodd" d="M8 1C4.13 1 1 4.13 1 8C1 11.87 4.13 15 8 15C11.87 15 15 11.87 15 8C15 4.13 11.87 1 8 1ZM8 2.5C11.04 2.5 13.5 4.96 13.5 8C13.5 11.04 11.04 13.5 8 13.5C4.96 13.5 2.5 11.04 2.5 8C2.5 4.96 4.96 2.5 8 2.5ZM4 8.05L4.65 7.4L7.5 10.25L11.35 6.4L12 7.05L7.5 11.55L4 8.05Z" />
          </svg>
        )}
        {type === 'info' && (
          <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
            <path fillRule="evenodd" clipRule="evenodd" d="M8 15C11.866 15 15 11.866 15 8C15 4.13401 11.866 1 8 1C4.13401 1 1 4.13401 1 8C1 11.866 4.13401 15 8 15ZM8 13.5C11.0376 13.5 13.5 11.0376 13.5 8C13.5 4.96243 11.0376 2.5 8 2.5C4.96243 2.5 2.5 4.96243 2.5 8C2.5 11.0376 4.96243 13.5 8 13.5ZM7.25 11H8.75V5H7.25V11ZM8 4C8.41421 4 8.75 3.66421 8.75 3.25C8.75 2.83579 8.41421 2.5 8 2.5C7.58579 2.5 7.25 2.83579 7.25 3.25C7.25 3.66421 7.58579 4 8 4Z" />
          </svg>
        )}
        {type === 'success' && (
          <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
            <path fillRule="evenodd" clipRule="evenodd" d="M8 16C12.4183 16 16 12.4183 16 8C16 3.58172 12.4183 0 8 0C3.58172 0 0 3.58172 0 8C0 12.4183 3.58172 16 8 16ZM8 14C11.3137 14 14 11.3137 14 8C14 4.68629 11.3137 2 8 2C4.68629 2 2 4.68629 2 8C2 11.3137 4.68629 14 8 14ZM11.7071 6.70711C12.0976 6.31658 12.0976 5.68342 11.7071 5.29289C11.3166 4.90237 10.6834 4.90237 10.2929 5.29289L7 8.58579L5.70711 7.29289C5.31658 6.90237 4.68342 6.90237 4.29289 7.29289C3.90237 7.68342 3.90237 8.31658 4.29289 8.70711L6.29289 10.7071C6.68342 11.0976 7.31658 11.0976 7.70711 10.7071L11.7071 6.70711Z" />
          </svg>
        )}
      </div>
      <div className="vs-notification__content">{children}</div>
      <div className="vs-notification__actions">
        {showSettings && (
          <button
            className="vs-notification__action-button vs-notification__settings-button"
            onClick={onSettingsClick}
            aria-label="Settings"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
              <path fillRule="evenodd" clipRule="evenodd" d="M9.1 4.4L8.6 2H7.4l-.5 2.4-.7.3-2-1.3-.9.8 1.3 2-.2.7-2.4.5v1.2l2.4.5.3.8-1.3 2 .8.8 2-1.3.8.3.4 2.3h1.2l.5-2.4.8-.3 2 1.3.8-.8-1.3-2 .3-.8 2.3-.4V7.4l-2.4-.5-.3-.8 1.3-2-.8-.8-2 1.3-.7-.2zM9.4 1l.5 2.4L12 2.1l2 2-1.4 2.1 2.4.5v2.8l-2.4.5 1.4 2.1-2 2-2.1-1.4-.5 2.4H6.6l-.5-2.4-2.1 1.4-2-2 1.4-2.1L1 9.4V6.6l2.4-.5L2.1 4 4 2l2.1 1.4.5-2.4h2.8zm.6 7c0 1.1-.9 2-2 2s-2-.9-2-2 .9-2 2-2 2 .9 2 2zM8 9c.6 0 1-.4 1-1s-.4-1-1-1-1 .4-1 1 .4 1 1 1z" />
            </svg>
          </button>
        )}
        {closable && (
          <button
            className="vs-notification__action-button vs-notification__close-button"
            onClick={onClose}
            aria-label="Close"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
              <path d="M8.707 8l3.647-3.646-.707-.708L8 7.293 4.354 3.646l-.708.708L7.293 8l-3.647 3.646.708.708L8 8.707l3.646 3.647.708-.708L8.707 8z" />
            </svg>
          </button>
        )}
      </div>
    </div>
  );
};

export default Notification;
