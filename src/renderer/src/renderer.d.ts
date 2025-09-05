interface ElectronAPI {
  ipcRenderer: {
    send: (channel: string, ...args: any[]) => void;
    on: (channel: string, callback: (...args: any[]) => void) => () => void;
    once: (channel: string, callback: (...args: any[]) => void) => void;
  };
}

// Define the response types for our database operations
interface SaveMessageResponse {
  success: boolean;
  error?: string;
}

interface GetMessagesResponse {
  success: boolean;
  messages?: any[];
  error?: string;
}

interface ClearMessagesResponse {
  success: boolean;
  error?: string;
}

declare global {
  interface Window {
    electron?: ElectronAPI;
    api?: {
      ipcRenderer: {
        send: (channel: string, ...args: any[]) => void;
        on: (channel: string, callback: (...args: any[]) => void) => () => void;
        once: (channel: string, callback: (...args: any[]) => void) => void;
        invoke: (channel: string, ...args: any[]) => Promise<SaveMessageResponse | GetMessagesResponse | ClearMessagesResponse | any>;
      };
    };
  }
}

export {};
