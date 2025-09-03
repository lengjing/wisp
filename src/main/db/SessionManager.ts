import Database from 'better-sqlite3';
import path from 'path';
import { app } from 'electron';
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

export class SessionManager {
  private db: Database.Database;
  private dbPath: string;

  constructor() {
    // Create database file in user data directory
    this.dbPath = path.join(app.getPath('userData'), 'sessions.db');
    this.db = new Database(this.dbPath);

    // Initialize database tables
    this.initializeDatabase();
  }

  private initializeDatabase(): void {
    // Create sessions table
    this.db.exec(`
      CREATE TABLE IF NOT EXISTS sessions (
        id TEXT PRIMARY KEY,
        title TEXT NOT NULL,
        created_at TEXT NOT NULL,
        updated_at TEXT NOT NULL
      )
    `);

    // Create messages table
    this.db.exec(`
      CREATE TABLE IF NOT EXISTS messages (
        id TEXT PRIMARY KEY,
        session_id TEXT NOT NULL,
        role TEXT NOT NULL,
        content TEXT NOT NULL,
        timestamp TEXT NOT NULL,
        tools TEXT,
        resources TEXT,
        FOREIGN KEY (session_id) REFERENCES sessions (id) ON DELETE CASCADE
      )
    `);

    // Create indexes for better performance
    this.db.exec(`
      CREATE INDEX IF NOT EXISTS idx_messages_session_id ON messages(session_id);
      CREATE INDEX IF NOT EXISTS idx_sessions_updated_at ON sessions(updated_at);
    `);
  }

  // Create a new chat session
  createSession(session: ChatSession): void {
    const stmt = this.db.prepare(`
      INSERT INTO sessions (id, title, created_at, updated_at)
      VALUES (?, ?, ?, ?)
    `);

    stmt.run(session.id, session.title, session.createdAt, session.updatedAt);
  }

  // Get all chat sessions (without messages)
  getAllSessions(): ChatSession[] {
    const stmt = this.db.prepare(`
      SELECT id, title, created_at, updated_at
      FROM sessions
      ORDER BY updated_at DESC
    `);

    return stmt.all() as ChatSession[];
  }

  // Get a specific session with its messages
  getSessionWithMessages(sessionId: string): ChatSessionWithMessages | null {
    // Get session
    const sessionStmt = this.db.prepare(`
      SELECT id, title, created_at, updated_at
      FROM sessions
      WHERE id = ?
    `);

    const session = sessionStmt.get(sessionId) as ChatSession | undefined;

    if (!session) {
      return null;
    }

    // Get messages
    const messagesStmt = this.db.prepare(`
      SELECT id, role, content, timestamp, tools, resources
      FROM messages
      WHERE session_id = ?
      ORDER BY timestamp ASC
    `);

    const messages = messagesStmt.all(sessionId) as ChatMessage[];

    return {
      ...session,
      messages
    };
  }

  // Add messages to a session
  addMessagesToSession(sessionId: string, messages: ChatMessage[]): void {
    const insertStmt = this.db.prepare(`
      INSERT INTO messages (id, session_id, role, content, timestamp, tools, resources)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `);

    const transaction = this.db.transaction((msgs: ChatMessage[]) => {
      for (const message of msgs) {
        insertStmt.run(
          message.id,
          sessionId,
          message.role,
          message.content,
          message.timestamp,
          message.tools ? JSON.stringify(message.tools) : null,
          message.resources ? JSON.stringify(message.resources) : null
        );
      }
    });

    transaction(messages);
  }

  // Update session title and timestamp
  updateSession(sessionId: string, updates: Partial<ChatSession>): void {
    const fields: string[] = [];
    const values: any[] = [];

    if (updates.title !== undefined) {
      fields.push('title = ?');
      values.push(updates.title);
    }

    if (updates.updatedAt !== undefined) {
      fields.push('updated_at = ?');
      values.push(updates.updatedAt);
    }

    if (fields.length === 0) {
      return;
    }

    values.push(sessionId);

    const stmt = this.db.prepare(`
      UPDATE sessions
      SET ${fields.join(', ')}
      WHERE id = ?
    `);

    stmt.run(...values);
  }

  // Delete a session and its messages
  deleteSession(sessionId: string): void {
    const stmt = this.db.prepare(`
      DELETE FROM sessions
      WHERE id = ?
    `);

    stmt.run(sessionId);
  }

  // Close the database connection
  close(): void {
    this.db.close();
  }
}

// Export singleton instance
export const sessionManager = new SessionManager();
