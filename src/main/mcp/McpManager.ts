import { EventEmitter } from 'events';
import { McpServerConfig, McpTool, McpResource, McpPrompt } from '@shared/types/mcp';
import { McpServer } from './McpServer';
import { app } from 'electron';
import path from 'path';

export default class McpManager extends EventEmitter {
  private servers: Map<string, McpServer> = new Map();
  private configPath: string;

  constructor(configPath?: string) {
    super();
    // Use provided config path or default to userData directory
    this.configPath = configPath || path.join(app.getPath('userData'), 'mcp-config.json');
    this.loadConfig();
  }

  async loadConfig() {
    // 加载配置文件
    try {
      const fs = require('fs').promises;
      const configData = await fs.readFile(this.configPath, 'utf-8');
      const config = JSON.parse(configData);

      for (const [id, serverConfig] of Object.entries(config.servers || {})) {
        this.addServer({
          id,
          ...serverConfig as any,
          enabled: false,
          trusted: false
        });
      }
      console.log(`MCP configuration loaded from ${this.configPath}`);
    } catch (error) {
      console.log('No existing MCP config found, starting fresh');
      // This is not an error - it's expected when running for the first time
    }
  }

  async saveConfig() {
    const fs = require('fs').promises;
    const config = {
      servers: Object.fromEntries(
        Array.from(this.servers.entries()).map(([id, server]) => [
          id,
          server.getConfig()
        ])
      )
    };
    try {
      await fs.writeFile(this.configPath, JSON.stringify(config, null, 2));
      console.log(`MCP configuration saved to ${this.configPath}`);
    } catch (error) {
      console.error('Failed to save MCP configuration:', error);
    }
  }

  addServer(config: McpServerConfig): McpServer {
    const server = new McpServer(config, this);
    this.servers.set(config.id, server);
    this.emit('server-added', server);
    return server;
  }

  removeServer(id: string) {
    const server = this.servers.get(id);
    if (server) {
      server.stop();
      this.servers.delete(id);
      this.emit('server-removed', id);
      this.saveConfig(); // Save config after removing server
    }
  }

  getServer(id: string): McpServer | undefined {
    return this.servers.get(id);
  }

  getAllServers(): McpServer[] {
    return Array.from(this.servers.values());
  }

  async getAllTools(): Promise<McpTool[]> {
    const tools: McpTool[] = [];
    for (const server of this.servers.values()) {
      if (server.isRunning()) {
        const serverTools = await server.getTools();
        tools.push(...serverTools);
      }
    }
    return tools;
  }

  async getAllResources(): Promise<McpResource[]> {
    const resources: McpResource[] = [];
    for (const server of this.servers.values()) {
      if (server.isRunning()) {
        const serverResources = await server.getResources();
        resources.push(...serverResources);
      }
    }
    return resources;
  }

  async getAllPrompts(): Promise<McpPrompt[]> {
    const prompts: McpPrompt[] = [];
    for (const server of this.servers.values()) {
      if (server.isRunning()) {
        const serverPrompts = await server.getPrompts();
        prompts.push(...serverPrompts);
      }
    }
    return prompts;
  }
}
