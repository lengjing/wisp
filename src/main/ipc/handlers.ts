// src/main/ipc/handlers.ts
import { IpcMain, dialog } from 'electron';
import { McpManager } from '../mcp/McpManager';
import configManager from '../config';
import { sessionManager, ChatSession } from '../db/SessionManager';
import { ChatMessage } from '@shared/types/message';

export function setupIpcHandlers(ipcMain: IpcMain, mcpManager: McpManager): void {
  // MCP-related handlers
  ipcMain.handle('mcp:list-servers', async () => {
    return mcpManager.listServers();
  });

  ipcMain.handle('mcp:add-server', async (_event, serverConfig) => {
    return mcpManager.addServer(serverConfig);
  });

  ipcMain.handle('mcp:remove-server', async (_event, serverId) => {
    return mcpManager.removeServer(serverId);
  });

  ipcMain.handle('mcp:toggle-server', async (_event, serverId, enabled) => {
    return mcpManager.toggleServer(serverId, enabled);
  });

  ipcMain.handle('mcp:list-tools', async () => {
    return mcpManager.listTools();
  });

  ipcMain.handle('mcp:list-resources', async () => {
    return mcpManager.listResources();
  });

  ipcMain.handle('mcp:list-prompts', async () => {
    return mcpManager.listPrompts();
  });

  ipcMain.handle('mcp:execute-tool', async (_event, toolName, argumentsObj) => {
    return mcpManager.executeTool(toolName, argumentsObj);
  });

  // Session handlers (replaces chat history handlers)
  ipcMain.handle('session:get-all', async () => {
    return sessionManager.getAllSessions();
  });

  ipcMain.handle('session:get-with-messages', async (_event, sessionId: string) => {
    return sessionManager.getSessionWithMessages(sessionId);
  });

  ipcMain.handle('session:create', async (_event, session: ChatSession) => {
    sessionManager.createSession(session);
    return { success: true };
  });

  ipcMain.handle('session:update', async (_event, sessionId: string, updates: Partial<ChatSession>) => {
    sessionManager.updateSession(sessionId, updates);
    return { success: true };
  });

  ipcMain.handle('session:delete', async (_event, sessionId: string) => {
    sessionManager.deleteSession(sessionId);
    return { success: true };
  });

  ipcMain.handle('session:add-messages', async (_event, sessionId: string, messages: ChatMessage[]) => {
    sessionManager.addMessagesToSession(sessionId, messages);
    return { success: true };
  });
}
