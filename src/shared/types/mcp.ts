// src/shared/types/mcp.ts
export interface McpServerConfig {
  id: string;
  name: string;
  command: string;
  args?: string[];
  env?: Record<string, string>;
  transport: 'stdio' | 'http' | 'sse';
  enabled: boolean;
  trusted: boolean;
}

export interface McpTool {
  name: string;
  description: string;
  inputSchema: any;
  serverId: string;
}

export interface McpResource {
  id: string;
  name: string;
  type: string;
  uri: string;
  serverId: string;
}

export interface McpPrompt {
  name: string;
  description: string;
  template: string;
  parameters?: any;
  serverId: string;
}
