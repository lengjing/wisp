const { Configuration, OpenAIApi } = require('openai');
const axios = require('axios');

/**
 * LLM 服务基类
 */
class LLMService {
  constructor(config) {
    this.config = config;
    this.model = config.model;
    this.apiKey = config.apiKey;
    this.baseURL = config.baseURL;
  }

  async generateResponse(messages, tools = [], options = {}) {
    throw new Error('generateResponse must be implemented by subclass');
  }

  async streamResponse(messages, tools = [], options = {}) {
    throw new Error('streamResponse must be implemented by subclass');
  }
}

/**
 * OpenAI GPT 服务
 */
class OpenAIService extends LLMService {
  constructor(config) {
    super(config);
    this.client = new OpenAIApi(new Configuration({
      apiKey: this.apiKey,
      basePath: this.baseURL || 'https://api.openai.com/v1'
    }));
  }

  async generateResponse(messages, tools = [], options = {}) {
    try {
      const payload = {
        model: this.model || 'gpt-4',
        messages: this.formatMessages(messages),
        temperature: options.temperature || 0.7,
        max_tokens: options.maxTokens || 2048,
        stream: false
      };

      // 如果有工具，添加函数调用配置
      if (tools.length > 0) {
        payload.tools = this.formatTools(tools);
        payload.tool_choice = options.toolChoice || 'auto';
      }

      const response = await this.client.createChatCompletion(payload);
      return this.processResponse(response.data);
    } catch (error) {
      console.error('OpenAI API error:', error);
      throw new Error(`OpenAI API error: ${error.message}`);
    }
  }

  async *streamResponse(messages, tools = [], options = {}) {
    try {
      const payload = {
        model: this.model || 'gpt-4',
        messages: this.formatMessages(messages),
        temperature: options.temperature || 0.7,
        max_tokens: options.maxTokens || 2048,
        stream: true
      };

      if (tools.length > 0) {
        payload.tools = this.formatTools(tools);
        payload.tool_choice = options.toolChoice || 'auto';
      }

      const response = await this.client.createChatCompletion(payload, {
        responseType: 'stream'
      });

      for await (const chunk of response.data) {
        const lines = chunk.toString().split('\n').filter(line => line.trim() !== '');

        for (const line of lines) {
          const message = line.replace(/^data: /, '');
          if (message === '[DONE]') return;

          try {
            const parsed = JSON.parse(message);
            const delta = parsed.choices?.[0]?.delta;
            if (delta) {
              yield this.processDelta(delta);
            }
          } catch (e) {
            // 忽略解析错误
          }
        }
      }
    } catch (error) {
      console.error('OpenAI streaming error:', error);
      throw new Error(`OpenAI streaming error: ${error.message}`);
    }
  }

  formatMessages(messages) {
    return messages.map(msg => ({
      role: msg.role,
      content: msg.content,
      ...(msg.tool_calls && { tool_calls: msg.tool_calls }),
      ...(msg.tool_call_id && { tool_call_id: msg.tool_call_id })
    }));
  }

  formatTools(tools) {
    return tools.map(tool => ({
      type: 'function',
      function: {
        name: tool.name,
        description: tool.description,
        parameters: tool.inputSchema || {
          type: 'object',
          properties: {},
          required: []
        }
      }
    }));
  }

  processResponse(response) {
    const choice = response.choices[0];
    const message = choice.message;

    return {
      content: message.content,
      toolCalls: message.tool_calls?.map(call => ({
        id: call.id,
        type: call.type,
        function: {
          name: call.function.name,
          arguments: call.function.arguments
        }
      })) || [],
      finishReason: choice.finish_reason,
      usage: response.usage
    };
  }

  processDelta(delta) {
    return {
      content: delta.content || '',
      toolCalls: delta.tool_calls || [],
      role: delta.role
    };
  }
}

/**
 * Claude 服务 (Anthropic)
 */
class ClaudeService extends LLMService {
  constructor(config) {
    super(config);
    this.baseURL = this.baseURL || 'https://api.anthropic.com';
  }

  async generateResponse(messages, tools = [], options = {}) {
    try {
      const payload = {
        model: this.model || 'claude-3-sonnet-20240229',
        messages: this.formatMessages(messages),
        max_tokens: options.maxTokens || 2048,
        temperature: options.temperature || 0.7
      };

      // Claude 的工具调用格式
      if (tools.length > 0) {
        payload.tools = this.formatTools(tools);
      }

      const response = await axios.post(`${this.baseURL}/v1/messages`, payload, {
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json',
          'anthropic-version': '2023-06-01'
        }
      });

      return this.processResponse(response.data);
    } catch (error) {
      console.error('Claude API error:', error);
      throw new Error(`Claude API error: ${error.response?.data?.error?.message || error.message}`);
    }
  }

  formatMessages(messages) {
    // Claude 格式转换
    return messages
      .filter(msg => msg.role !== 'system') // Claude 系统消息需要单独处理
      .map(msg => ({
        role: msg.role === 'assistant' ? 'assistant' : 'user',
        content: msg.content
      }));
  }

  formatTools(tools) {
    return tools.map(tool => ({
      name: tool.name,
      description: tool.description,
      input_schema: tool.inputSchema || {
        type: 'object',
        properties: {},
        required: []
      }
    }));
  }

  processResponse(response) {
    return {
      content: response.content[0]?.text || '',
      toolCalls: response.tool_calls || [],
      finishReason: response.stop_reason,
      usage: response.usage
    };
  }
}

/**
 * 本地模型服务 (Ollama)
 */
class OllamaService extends LLMService {
  constructor(config) {
    super(config);
    this.baseURL = this.baseURL || 'http://localhost:11434';
  }

  async generateResponse(messages, tools = [], options = {}) {
    try {
      const payload = {
        model: this.model || 'llama2',
        messages: this.formatMessages(messages),
        stream: false,
        options: {
          temperature: options.temperature || 0.7,
          num_predict: options.maxTokens || 2048
        }
      };

      const response = await axios.post(`${this.baseURL}/api/chat`, payload);
      return this.processResponse(response.data);
    } catch (error) {
      console.error('Ollama API error:', error);
      throw new Error(`Ollama API error: ${error.message}`);
    }
  }

  async *streamResponse(messages, tools = [], options = {}) {
    try {
      const payload = {
        model: this.model || 'llama2',
        messages: this.formatMessages(messages),
        stream: true,
        options: {
          temperature: options.temperature || 0.7,
          num_predict: options.maxTokens || 2048
        }
      };

      const response = await axios.post(`${this.baseURL}/api/chat`, payload, {
        responseType: 'stream'
      });

      for await (const chunk of response.data) {
        const lines = chunk.toString().split('\n').filter(line => line.trim() !== '');

        for (const line of lines) {
          try {
            const parsed = JSON.parse(line);
            if (parsed.message?.content) {
              yield { content: parsed.message.content };
            }
          } catch (e) {
            // 忽略解析错误
          }
        }
      }
    } catch (error) {
      console.error('Ollama streaming error:', error);
      throw new Error(`Ollama streaming error: ${error.message}`);
    }
  }

  formatMessages(messages) {
    return messages.map(msg => ({
      role: msg.role,
      content: msg.content
    }));
  }

  processResponse(response) {
    return {
      content: response.message?.content || '',
      toolCalls: [],
      finishReason: response.done ? 'stop' : 'length',
      usage: {
        prompt_tokens: response.prompt_eval_count || 0,
        completion_tokens: response.eval_count || 0,
        total_tokens: (response.prompt_eval_count || 0) + (response.eval_count || 0)
      }
    };
  }
}

/**
 * LLM 服务工厂
 */
class LLMServiceFactory {
  static create(provider, config) {
    switch (provider.toLowerCase()) {
      case 'openai':
        return new OpenAIService(config);
      case 'claude':
      case 'anthropic':
        return new ClaudeService(config);
      case 'ollama':
        return new OllamaService(config);
      default:
        throw new Error(`Unsupported LLM provider: ${provider}`);
    }
  }
}

module.exports = {
  LLMService,
  OpenAIService,
  ClaudeService,
  OllamaService,
  LLMServiceFactory
};
