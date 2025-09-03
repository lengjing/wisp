import fs from 'fs';
import path from 'path';
import { app } from 'electron';

interface LLMConfig {
  provider: string;
  model: string;
  apiKey: string;
  baseURL: string;
  temperature: number;
  maxTokens: number;
  systemPrompt: string;
}

interface MCPConfig {
  maxToolCalls: number;
  confirmBeforeExecution: boolean;
  trustedServers: string[];
}

interface UIConfig {
  theme: string;
  fontSize: number;
  showTokenUsage: boolean;
}

interface Config {
  llm: LLMConfig;
  mcp: MCPConfig;
  ui: UIConfig;
}

class ConfigManager {
  private configPath: string;
  private config: Config;

  constructor() {
    this.configPath = path.join(app.getPath('userData'), 'config.json');
    this.config = this.loadConfig();
  }

  loadConfig(): Config {
    if (fs.existsSync(this.configPath)) {
      try {
        const loadedConfig = JSON.parse(fs.readFileSync(this.configPath, 'utf-8'));
        return loadedConfig;
      } catch (error) {
        console.error('Failed to load config:', error);
      }
    }

    // 默认配置
    return {
      llm: {
        provider: 'openai',
        model: 'gpt-4',
        apiKey: process.env.OPENAI_API_KEY || '',
        baseURL: '',
        temperature: 0.7,
        maxTokens: 2048,
        systemPrompt: ''
      },
      mcp: {
        maxToolCalls: 10,
        confirmBeforeExecution: true,
        trustedServers: []
      },
      ui: {
        theme: 'system',
        fontSize: 14,
        showTokenUsage: true
      }
    };
  }

  saveConfig(): void {
    try {
      fs.writeFileSync(this.configPath, JSON.stringify(this.config, null, 2));
    } catch (error) {
      console.error('Failed to save config:', error);
    }
  }

  get<T>(key: string): T | undefined {
    return key.split('.').reduce((obj: any, k) => obj?.[k], this.config);
  }

  set(key: string, value: any): void {
    const keys = key.split('.');
    const lastKey = keys.pop()!;
    const target = keys.reduce((obj: any, k) => {
      if (!obj[k]) obj[k] = {};
      return obj[k];
    }, this.config);

    target[lastKey] = value;
    this.saveConfig();
  }

  getConfig(): Config {
    return { ...this.config };
  }

  updateConfig(updates: Partial<Config>): void {
    this.config = { ...this.config, ...updates };
    this.saveConfig();
  }
}

const configManager = new ConfigManager();
export default configManager;
