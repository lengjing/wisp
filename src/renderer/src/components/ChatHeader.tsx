import React, { useRef, useState } from 'react';
import {
  SearchIcon,
  FileCodeIcon,
  SplitViewIcon,
  HistoryClockIcon,
  SettingsIcon,
  BellIcon
} from './icons/Icons';
import Button from './Button';
import Tooltip from './Tooltip';
import './ChatHeader.css';

const ChatHeader: React.FC = () => {
  const searchButtonRef = useRef<HTMLButtonElement>(null);
  const fileButtonRef = useRef<HTMLButtonElement>(null);
  const splitViewButtonRef = useRef<HTMLButtonElement>(null);
  const historyButtonRef = useRef<HTMLButtonElement>(null);
  const settingsButtonRef = useRef<HTMLButtonElement>(null);
  const notificationsButtonRef = useRef<HTMLButtonElement>(null);

  const [activeButton, setActiveButton] = useState<string | null>(null);

  // Handle keyboard navigation between action buttons
  const handleKeyDown = (e: React.KeyboardEvent, currentIndex: number) => {
    const buttons = [
      searchButtonRef,
      fileButtonRef,
      splitViewButtonRef,
      historyButtonRef,
      settingsButtonRef,
      notificationsButtonRef
    ];

    let nextIndex = currentIndex;

    if (e.key === 'ArrowRight') {
      e.preventDefault();
      nextIndex = (currentIndex + 1) % buttons.length;
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      nextIndex = (currentIndex - 1 + buttons.length) % buttons.length;
    }

    buttons[nextIndex].current?.focus();
  };

  // Handle button click with visual feedback
  const handleButtonClick = (buttonName: string) => {
    setActiveButton(buttonName);
    // Simulate action
    console.log(`${buttonName} button clicked`);

    // Reset active state after a short delay
    setTimeout(() => setActiveButton(null), 150);
  };

  return (
    <div className="vs-chat-header">
      <h2 className="vs-chat-header-title">CHAT</h2>
      <div className="vs-chat-header-actions">
        <Tooltip content="Search">
          <Button
            variant="icon"
            className={`vs-chat-header-action-button ${activeButton === 'search' ? 'active' : ''}`}
            aria-label="Search"
            ref={searchButtonRef}
            onKeyDown={(e) => handleKeyDown(e, 0)}
            onClick={() => handleButtonClick('search')}
            tabIndex={0}
          >
            <SearchIcon />
          </Button>
        </Tooltip>
        <Tooltip content="Files">
          <Button
            variant="icon"
            className={`vs-chat-header-action-button ${activeButton === 'files' ? 'active' : ''}`}
            aria-label="Files"
            ref={fileButtonRef}
            onKeyDown={(e) => handleKeyDown(e, 1)}
            onClick={() => handleButtonClick('files')}
            tabIndex={0}
          >
            <FileCodeIcon />
          </Button>
        </Tooltip>
        <Tooltip content="Split View">
          <Button
            variant="icon"
            className={`vs-chat-header-action-button ${activeButton === 'split' ? 'active' : ''}`}
            aria-label="Split view"
            ref={splitViewButtonRef}
            onKeyDown={(e) => handleKeyDown(e, 2)}
            onClick={() => handleButtonClick('split')}
            tabIndex={0}
          >
            <SplitViewIcon />
          </Button>
        </Tooltip>
        <Tooltip content="History">
          <Button
            variant="icon"
            className={`vs-chat-header-action-button ${activeButton === 'history' ? 'active' : ''}`}
            aria-label="History"
            ref={historyButtonRef}
            onKeyDown={(e) => handleKeyDown(e, 3)}
            onClick={() => handleButtonClick('history')}
            tabIndex={0}
          >
            <HistoryClockIcon />
          </Button>
        </Tooltip>
        <Tooltip content="Settings">
          <Button
            variant="icon"
            className={`vs-chat-header-action-button ${activeButton === 'settings' ? 'active' : ''}`}
            aria-label="Settings"
            ref={settingsButtonRef}
            onKeyDown={(e) => handleKeyDown(e, 4)}
            onClick={() => handleButtonClick('settings')}
            tabIndex={0}
          >
            <SettingsIcon />
          </Button>
        </Tooltip>
        <Tooltip content="Notifications">
          <Button
            variant="icon"
            className={`vs-chat-header-action-button ${activeButton === 'notifications' ? 'active' : ''}`}
            aria-label="Notifications"
            ref={notificationsButtonRef}
            onKeyDown={(e) => handleKeyDown(e, 5)}
            onClick={() => handleButtonClick('notifications')}
            tabIndex={0}
          >
            <BellIcon />
          </Button>
        </Tooltip>
      </div>
    </div>
  );
};

export default ChatHeader;
