import React, { useState, useRef } from 'react';
import { ChatIcon } from './icons/Icons';
import './Sidebar.css';

interface SidebarProps {
  activePage: string;
  onPageChange: (page: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activePage, onPageChange }) => {
  const menuItems = [
    { id: 'chat', label: 'Chat', icon: <ChatIcon /> }
  ];

  const itemRefs = useRef<HTMLDivElement[]>([]);

  // Handle keyboard navigation
  const handleKeyDown = (e: React.KeyboardEvent, index: number) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      const nextIndex = (index + 1) % menuItems.length;
      itemRefs.current[nextIndex]?.focus();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      const prevIndex = (index - 1 + menuItems.length) % menuItems.length;
      itemRefs.current[prevIndex]?.focus();
    }
  };

  return (
    <div className="sidebar">
      <div className="sidebar-content">
        {menuItems.map((item, index) => (
          <div
            key={item.id}
            ref={(el) => {
              if (el) {
                itemRefs.current[index] = el;
              }
            }}
            className={`sidebar-item ${activePage === item.id ? 'active' : ''}`}
            onClick={() => onPageChange(item.id)}
            onKeyDown={(e) => handleKeyDown(e, index)}
            tabIndex={0}
            role="button"
            aria-label={item.label}
            aria-pressed={activePage === item.id}
          >
            <div className="sidebar-icon">{item.icon}</div>
            <div className="sidebar-label">{item.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Sidebar;
