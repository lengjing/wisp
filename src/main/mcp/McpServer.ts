import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { StdioClientTransport } from '@modelcontextprotocol/sdk/client/stdio.js';
import { spawn } from 'child_process';
import { EventEmitter } from 'events';
import { McpServerConfig, McpTool, McpResource, McpPrompt } from '@shared/types/mcp';
import { v4 as uuidv4 } from 'uuid';
import McpManager from './McpManager';

export class McpServer {
  private config: McpServerConfig;
  private client?: Client;
  private process?: ChildProcess;
  private manager: McpManager;
  private running: boolean = false;
  private tools: McpTool[] = [];
  private resources: McpResource[] = [];
  private prompts: McpPrompt[] = [];

  constructor(config: McpServerConfig, manager: McpManager) {
    this.config = config;
    this.manager = manager;
  }

  getConfig(): McpServerConfig {
    return this.config;
  }

  isRunning(): boolean {
    return this.running;
  }

  async start(): Promise<void> {
    if (this.running) return;

    if (!this.config.trusted) {
      throw new Error('Server not trusted. Please trust the server first.');
    }

    try {
      if (this.config.transport === 'stdio') {
        await this.startStdio();
      } else if (this.config.transport === 'http') {
        await this.startHttp();
      } else {
        throw new Error(`Unsupported transport: ${this.config.transport}`);
      }

      this.running = true;
      await this.discoverCapabilities();
      this.manager.emit('server-started', this.config.id);
    } catch (error) {
      console.error(`Failed to start server ${this.config.name}:`, error);
      throw error;
    }
  }

  private async startStdio() {
    this.process = spawn(this.config.command, this.config.args || [], {
      env: { ...process.env, ...this.config.env }
    });

    const transport = new StdioClientTransport({
      command: this.config.command,
      args: this.config.args,
      env: this.config.env
    });

    this.client = new Client({
      name: 'mcp-chat-desktop',
      version: '1.0.0'
    }, {
      capabilities: {}
    });

    await this.client.connect(transport);
  }

  private async startHttp() {
    // HTTP transport implementation
    throw new Error('HTTP transport not yet implemented');
  }

  async stop() {
    if (!this.running) return;

    try {
      if (this.client) {
        await this.client.close();
      }
      if (this.process) {
        this.process.kill();
      }
      this.running = false;
      this.manager.emit('server-stopped', this.config.id);
    } catch (error) {
      console.error(`Failed to stop server ${this.config.name}:`, error);
    }
  }

  async trust() {
    this.config.trusted = true;
    await this.manager.saveConfig();
  }

  private async discoverCapabilities() {
    if (!this.client) return;

    // 发现工具
    try {
      const toolsResponse = await this.client.listTools();
      this.tools = toolsResponse.tools.map(tool => ({
        name: tool.name,
        description: tool.description,
        inputSchema: tool.inputSchema,
        serverId: this.config.id
      }));
    } catch (error) {
      console.error('Failed to discover tools:', error);
    }

    // 发现资源
    try {
      const resourcesResponse = await this.client.listResources();
      this.resources = resourcesResponse.resources.map(resource => ({
        id: uuidv4(),
        name: resource.name,
        type: resource.mimeType || 'text/plain',
        uri: resource.uri,
        serverId: this.config.id
      }));
    } catch (error) {
      console.error('Failed to discover resources:', error);
    }

    // 发现提示
    try {
      const promptsResponse = await this.client.listPrompts();
      this.prompts = promptsResponse.prompts.map(prompt => ({
        name: prompt.name,
        description: prompt.description || '',
        template: '',
        parameters: prompt.arguments,
        serverId: this.config.id
      }));
    } catch (error) {
      console.error('Failed to discover prompts:', error);
    }
  }

  async executeTool(toolName: string, params: any): Promise<any> {
    if (!this.client) {
      throw new Error('Server not running');
    }

    const tool = this.tools.find(t => t.name === toolName);
    if (!tool) {
      throw new Error(`Tool ${toolName} not found`);
    }

    const result = await this.client.callTool(toolName, params);
    return result;
  }

  async getResource(uri: string): Promise<any> {
    if (!this.client) {
      throw new Error('Server not running');
    }

    const result = await this.client.readResource(uri);
    return result;
  }

  async executePrompt(promptName: string, params: any): Promise<string> {
    if (!this.client) {
      throw new Error('Server not running');
    }

    const result = await this.client.getPrompt(promptName, params);
    return result.messages.map(m => m.content.text).join('\n');
  }

  getTools(): McpTool[] {
    return this.tools;
  }

  getResources(): McpResource[] {
    return this.resources;
  }

  getPrompts(): McpPrompt[] {
    return this.prompts;
  }
}
