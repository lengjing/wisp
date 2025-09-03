const { LLMServiceFactory } = require('./llm-service');
const serverManager = require('../mcp-client/server-manager');

/**
 * 智能 Agent - 集成 LLM 和 MCP 工具
 */
class Agent {
  constructor(config) {
    this.llmService = LLMServiceFactory.create(config.provider, config);
    this.maxToolCalls = config.maxToolCalls || 10;
    this.conversationHistory = [];
    this.systemPrompt = config.systemPrompt || this.getDefaultSystemPrompt();
  }

  getDefaultSystemPrompt() {
    return `You are a helpful AI assistant with access to various tools through MCP (Model Context Protocol).
You can help users by:
1. Answering questions directly when you have the knowledge
2. Using available tools to gather information or perform actions when needed
3. Combining multiple tools to accomplish complex tasks

When using tools:
- Always explain what you're doing and why
- If a tool fails, try alternative approaches
- Present results clearly to the user

Available tool categories may include:
- File system operations (reading, writing, listing files)
- Web browsing and search
- API interactions
- System commands
- Data analysis

Be proactive in suggesting and using tools that would be helpful for the user's request.`;
  }

  /**
   * 处理用户消息并生成响应
   */
  async processMessage(userMessage, options = {}) {
    try {
      // 添加用户消息到历史
      this.conversationHistory.push({
        role: 'user',
        content: userMessage,
        timestamp: new Date().toISOString()
      });

      // 获取可用工具
      const availableTools = await this.getAvailableTools();

      // 构建完整的消息历史（包含系统提示）
      const messages = this.buildMessageHistory();

      // 开始对话循环
      const response = await this.conversationLoop(messages, availableTools, options);

      // 添加助手响应到历史
      this.conversationHistory.push({
        role: 'assistant',
        content: response.content,
        timestamp: new Date().toISOString(),
        usage: response.usage
      });

      return response;
    } catch (error) {
      console.error('Agent processing error:', error);
      throw error;
    }
  }

  /**
   * 流式处理消息
   */
  async *processMessageStream(userMessage, options = {}) {
    try {
      this.conversationHistory.push({
        role: 'user',
        content: userMessage,
        timestamp: new Date().toISOString()
      });

      const availableTools = await this.getAvailableTools();
      const messages = this.buildMessageHistory();

      let fullContent = '';
      let toolCallCount = 0;

      for await (const chunk of this.conversationLoopStream(messages, availableTools, options)) {
        if (chunk.type === 'content') {
          fullContent += chunk.content;
          yield chunk;
        } else if (chunk.type === 'tool_call') {
          toolCallCount++;
          yield chunk;
        } else if (chunk.type === 'tool_result') {
          yield chunk;
        }
      }

      // 保存完整响应到历史
      this.conversationHistory.push({
        role: 'assistant',
        content: fullContent,
        timestamp: new Date().toISOString(),
        toolCallCount
      });

    } catch (error) {
      console.error('Agent streaming error:', error);
      throw error;
    }
  }

  /**
   * 对话循环 - 处理工具调用
   */
  async conversationLoop(messages, tools, options = {}) {
    let currentMessages = [...messages];
    let toolCallCount = 0;
    let finalResponse = null;

    while (toolCallCount < this.maxToolCalls) {
      const response = await this.llmService.generateResponse(currentMessages, tools, options);

      if (!response.toolCalls || response.toolCalls.length === 0) {
        // 没有工具调用，返回最终响应
        finalResponse = response;
        break;
      }

      // 添加助手的工具调用消息
      currentMessages.push({
        role: 'assistant',
        content: response.content || '',
        tool_calls: response.toolCalls
      });

      // 执行工具调用
      const toolResults = await this.executeToolCalls(response.toolCalls);

      // 添加工具结果到消息历史
      for (const result of toolResults) {
        currentMessages.push({
          role: 'tool',
          tool_call_id: result.id,
          name: result.name,
          content: JSON.stringify(result.result)
        });
      }

      toolCallCount += response.toolCalls.length;
    }

    if (!finalResponse) {
      // 如果达到最大工具调用次数，生成最终响应
      finalResponse = await this.llmService.generateResponse(currentMessages, [], options);
    }

    return finalResponse;
  }

  /**
   * 流式对话循环
   */
  async *conversationLoopStream(messages, tools, options = {}) {
    let currentMessages = [...messages];
    let toolCallCount = 0;

    while (toolCallCount < this.maxToolCalls) {
      let hasToolCalls = false;
      let accumulatedContent = '';
      let toolCalls = [];

      // 流式获取 LLM 响应
      for await (const chunk of this.llmService.streamResponse(currentMessages, tools, options)) {
        if (chunk.content) {
          accumulatedContent += chunk.content;
          yield { type: 'content', content: chunk.content };
        }

        if (chunk.toolCalls && chunk.toolCalls.length > 0) {
          toolCalls = toolCalls.concat(chunk.toolCalls);
          hasToolCalls = true;
        }
      }

      if (!hasToolCalls) {
        // 没有工具调用，结束循环
        break;
      }

      // 添加助手消息
      currentMessages.push({
        role: 'assistant',
        content: accumulatedContent,
        tool_calls: toolCalls
      });

      // 执行工具调用
      for (const toolCall of toolCalls) {
        yield {
          type: 'tool_call',
          toolCall: {
            id: toolCall.id,
            name: toolCall.function.name,
            arguments: toolCall.function.arguments
          }
        };

        const result = await this.executeToolCall(toolCall);

        yield {
          type: 'tool_result',
          toolCall: {
            id: toolCall.id,
            name: toolCall.function.name
          },
          result: result.result
        };

        currentMessages.push({
          role: 'tool',
          tool_call_id: toolCall.id,
          name: toolCall.function.name,
          content: JSON.stringify(result.result)
        });
      }

      toolCallCount += toolCalls.length;
    }

    // 如果还有剩余的对话需要处理，继续生成响应
    if (currentMessages[currentMessages.length - 1].role === 'tool') {
      for await (const chunk of this.llmService.streamResponse(currentMessages, [], options)) {
        if (chunk.content) {
          yield { type: 'content', content: chunk.content };
        }
      }
    }
  }

  /**
   * 执行工具调用
   */
  async executeToolCalls(toolCalls) {
    const results = [];

    for (const toolCall of toolCalls) {
      const result = await this.executeToolCall(toolCall);
      results.push(result);
    }

    return results;
  }

  /**
   * 执行单个工具调用
   */
  async executeToolCall(toolCall) {
    try {
      const { name, arguments: args } = toolCall.function;
      const parsedArgs = typeof args === 'string' ? JSON.parse(args) : args;

      // 查找工具对应的服务器
      const tool = await this.findTool(name);
      if (!tool) {
        throw new Error(`Tool '${name}' not found`);
      }

      // 执行工具
      const result = await serverManager.executeTool(tool.server, name, parsedArgs);

      return {
        id: toolCall.id,
        name,
        result,
        success: true
      };
    } catch (error) {
      console.error(`Tool execution failed for ${toolCall.function.name}:`, error);
      return {
        id: toolCall.id,
        name: toolCall.function.name,
        result: { error: error.message },
        success: false
      };
    }
  }

  /**
   * 查找工具
   */
  async findTool(toolName) {
    const allTools = serverManager.getAllTools();
    return allTools.find(tool => tool.name === toolName);
  }

  /**
   * 获取可用工具
   */
  async getAvailableTools() {
    return serverManager.getAllTools();
  }

  /**
   * 构建消息历史
   */
  buildMessageHistory() {
    const messages = [];

    // 添加系统提示
    messages.push({
      role: 'system',
      content: this.systemPrompt
    });

    // 添加对话历史
    messages.push(...this.conversationHistory.map(msg => ({
      role: msg.role,
      content: msg.content
    })));

    return messages;
  }

  /**
   * 清理对话历史
   */
  clearHistory() {
    this.conversationHistory = [];
  }

  /**
   * 获取对话历史
   */
  getHistory() {
    return [...this.conversationHistory];
  }

  /**
   * 设置系统提示
   */
  setSystemPrompt(prompt) {
    this.systemPrompt = prompt;
  }
}

module.exports = Agent;
