export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: string; // Store as string for JSON serialization
  tools?: string[];
  resources?: string[];
}

export interface UIMessage {
  id: string;
  content: string;
  role: 'user' | 'assistant' | 'system';
  timestamp: Date;
  agent?: string;
  status?: 'optimizing' | 'working' | 'done';
}

export interface MessageContextMenuOption {
  label?: string;
  action?: () => void;
  separator?: boolean;
}
