import { ChatMessage } from '@shared/types/message';

export interface ChatSession {
  id: string;
  title: string;
  createdAt: string;
  updatedAt: string;
}

export interface ChatSessionWithMessages extends ChatSession {
  messages: ChatMessage[];
}

class SessionService {
  // Generate a title from the first user message
  generateTitleFromMessages(messages: ChatMessage[]): string {
    const firstUserMessage = messages.find(msg => msg.role === 'user');
    if (firstUserMessage) {
      // Take the first 30 characters and add ellipsis if needed
      const content = firstUserMessage.content;
      return content.length > 30 ? content.substring(0, 30) + '...' : content;
    }
    return 'New Chat';
  }

  // Create a new session
  async createSession(messages: ChatMessage[]): Promise<ChatSession> {
    const id = Date.now().toString();
    const title = this.generateTitleFromMessages(messages);
    const now = new Date().toISOString();

    const session: ChatSession = {
      id,
      title,
      createdAt: now,
      updatedAt: now
    };

    // Create session in database
    if (window.api?.ipcRenderer?.invoke) {
      await window.api.ipcRenderer.invoke('session:create', session);

      // Add initial messages if any
      if (messages.length > 0) {
        await window.api.ipcRenderer.invoke('session:add-messages', id, messages);
      }
    }

    return session;
  }

  // Update session title
  async updateSession(sessionId: string, title: string): Promise<void> {
    if (window.api?.ipcRenderer?.invoke) {
      const updatedAt = new Date().toISOString();
      await window.api.ipcRenderer.invoke('session:update', sessionId, { title, updatedAt });
    }
  }

  // Add messages to session
  async addMessagesToSession(sessionId: string, messages: ChatMessage[]): Promise<void> {
    if (window.api?.ipcRenderer?.invoke) {
      await window.api.ipcRenderer.invoke('session:add-messages', sessionId, messages);
    }
  }

  // Get all sessions
  async getAllSessions(): Promise<ChatSession[]> {
    if (window.api?.ipcRenderer?.invoke) {
      return await window.api.ipcRenderer.invoke('session:get-all');
    }
    return [];
  }

  // Get session with messages
  async getSessionWithMessages(sessionId: string): Promise<ChatSessionWithMessages | null> {
    if (window.api?.ipcRenderer?.invoke) {
      return await window.api.ipcRenderer.invoke('session:get-with-messages', sessionId);
    }
    return null;
  }

  // Delete session
  async deleteSession(sessionId: string): Promise<void> {
    if (window.api?.ipcRenderer?.invoke) {
      await window.api.ipcRenderer.invoke('session:delete', sessionId);
    }
  }
}

export const sessionService = new SessionService();
