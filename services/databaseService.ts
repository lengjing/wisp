import Database from 'better-sqlite3';
import { app } from 'electron';
import path from 'path';
import { UIMessage } from '../types/message';

// Define the database service interface
export interface DatabaseService {
  initialize(): void;
  saveMessage(message: UIMessage): void;
  getMessages(): UIMessage[];
  clearMessages(): void;
  close(): void;
}

// Database service implementation
class SqliteDatabaseService implements DatabaseService {
  private db: Database.Database | null = null;
  private dbPath: string;

  constructor() {
    // Set the database path in the user's data directory
    const userDataPath = app ? app.getPath('userData') : path.join(__dirname, '../../..');
    this.dbPath = path.join(userDataPath, 'chat-history.db');
  }

  initialize(): void {
    try {
      this.db = new Database(this.dbPath);

      // Create the messages table if it doesn't exist
      this.db.exec(`
        CREATE TABLE IF NOT EXISTS messages (
          id TEXT PRIMARY KEY,
          content TEXT NOT NULL,
          role TEXT NOT NULL,
          timestamp TEXT NOT NULL,
          agent TEXT,
          status TEXT
        )
      `);

      console.log('Database initialized successfully');
    } catch (error) {
      console.error('Failed to initialize database:', error);
      throw error;
    }
  }

  saveMessage(message: UIMessage): void {
    if (!this.db) {
      throw new Error('Database not initialized');
    }

    try {
      const stmt = this.db.prepare(`
        INSERT OR REPLACE INTO messages (id, content, role, timestamp, agent, status)
        VALUES (?, ?, ?, ?, ?, ?)
      `);

      stmt.run(
        message.id,
        message.content,
        message.role,
        message.timestamp.toISOString(),
        message.agent || null,
        message.status || null
      );
    } catch (error) {
      console.error('Failed to save message:', error);
      throw error;
    }
  }

  getMessages(): UIMessage[] {
    if (!this.db) {
      throw new Error('Database not initialized');
    }

    try {
      const stmt = this.db.prepare('SELECT * FROM messages ORDER BY timestamp ASC');
      const rows = stmt.all() as any[];

      return rows.map(row => ({
        id: row.id,
        content: row.content,
        role: row.role as 'user' | 'assistant' | 'system',
        timestamp: new Date(row.timestamp),
        agent: row.agent || undefined,
        status: row.status as 'optimizing' | 'working' | 'done' | undefined
      }));
    } catch (error) {
      console.error('Failed to retrieve messages:', error);
      throw error;
    }
  }

  clearMessages(): void {
    if (!this.db) {
      throw new Error('Database not initialized');
    }

    try {
      const stmt = this.db.prepare('DELETE FROM messages');
      stmt.run();
    } catch (error) {
      console.error('Failed to clear messages:', error);
      throw error;
    }
  }

  close(): void {
    if (this.db) {
      this.db.close();
      this.db = null;
    }
  }
}

// Export a singleton instance
export const databaseService = new SqliteDatabaseService();
