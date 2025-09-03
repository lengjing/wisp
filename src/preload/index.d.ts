import { ElectronAPI } from '@electron-toolkit/preload';
import { McpServerConfig, McpTool, McpResource, McpPrompt } from '@shared/types/mcp';
import { ChatMessage } from '@shared/types/message';

interface ChatSession {
  id: string;
  title: string;
  createdAt: string;
  updatedAt: string;
}

interface ChatSessionWithMessages extends ChatSession {
  messages: ChatMessage[];
}

interface Api {
  ipcRenderer: {
    send: (channel: string, ...args: any[]) => void;
    on: (channel: string, callback: (...args: any[]) => void) => (() => void);
    once: (channel: string, callback: (...args: any[]) => void) => void;
    invoke: (channel: string, ...args: any[]) => Promise<any>;
  };
}

declare global {
  interface Window {
    electron: ElectronAPI;
    api: Api;
  }
}
