// Chat Agent Service
// This service manages different chat agents similar to vscode-copilot-chat

export interface ChatAgent {
  id: string;
  name: string;
  description: string;
  icon?: string;
  capabilities: string[];
}

export interface ConversationOptions {
  maxResponseTokens: number | undefined;
  temperature: number;
  topP: number;
  rejectionMessage: string;
}

export class ChatAgentService {
  private agents: ChatAgent[] = [];
  private conversationOptions: ConversationOptions;

  constructor() {
    // Default conversation options
    this.conversationOptions = {
      maxResponseTokens: 1000,
      temperature: 0.7,
      topP: 0.9,
      rejectionMessage: "I'm sorry, I don't understand that request."
    };

    // Register default agents
    this.registerDefaultAgents();
  }

  // Register default agents similar to vscode-copilot-chat
  private registerDefaultAgents() {
    this.agents.push({
      id: 'agent',
      name: 'Agent',
      description: 'General coding assistance with enhanced agent capabilities',
      capabilities: ['code-generation', 'explanation', 'debugging', 'tool-use']
    });

    this.agents.push({
      id: 'ask',
      name: 'Ask',
      description: 'Question answering without tool use',
      capabilities: ['explanation', 'code-examples', 'documentation']
    });

    this.agents.push({
      id: 'edit',
      name: 'Edit',
      description: 'Code editing and refactoring',
      capabilities: ['code-generation', 'refactoring', 'code-review']
    });

    this.agents.push({
      id: 'terminal',
      name: 'Terminal',
      description: 'Terminal command assistance',
      capabilities: ['command-explanation', 'command-generation', 'terminal-fix']
    });

    this.agents.push({
      id: 'vscode',
      name: 'VS Code',
      description: 'VS Code specific assistance',
      capabilities: ['extension-help', 'settings', 'shortcuts']
    });
  }

  // Register a new agent
  registerAgent(agent: ChatAgent): void {
    this.agents.push(agent);
  }

  // Get all registered agents
  getAgents(): ChatAgent[] {
    return [...this.agents];
  }

  // Get agent by ID
  getAgentById(id: string): ChatAgent | undefined {
    return this.agents.find(agent => agent.id === id);
  }

  // Get conversation options
  getConversationOptions(): ConversationOptions {
    return { ...this.conversationOptions };
  }

  // Update conversation options
  updateConversationOptions(options: Partial<ConversationOptions>): void {
    this.conversationOptions = { ...this.conversationOptions, ...options };
  }

  // Simulate sending a message to an agent
  async sendMessage(agentId: string, message: string): Promise<string> {
    const agent = this.getAgentById(agentId);
    if (!agent) {
      throw new Error(`Agent with ID ${agentId} not found`);
    }

    console.log(`Sending message to ${agent.name}: ${message}`);

    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Return simulated response based on agent type
    switch (agentId) {
      case 'agent':
        return `I'm the Agent mode with full capabilities. I can help with your query "${message}" by using tools and generating code as needed.`;
      case 'ask':
        return `I'm in Ask mode. For your query "${message}", I can provide explanations and documentation without using tools.`;
      case 'edit':
        return `I'm in Edit mode. For your query "${message}", I can help refactor and improve your code.`;
      case 'terminal':
        return `I can help you with terminal commands. For your query "${message}", you might want to try: \`ls -la\` to list all files in detail.`;
      case 'vscode':
        return `I can help with VS Code. For your query "${message}", the shortcut for this is Ctrl+Shift+P to open the command palette.`;
      default:
        return `I'm GitHub Copilot, your AI pair programmer. For your query "${message}", I can help you with code generation, explanation, and debugging.`;
    }
  }

  // Simulate getting agent suggestions based on context
  async getSuggestions(agentId: string, _context: string): Promise<string[]> {
    const agent = this.getAgentById(agentId);
    if (!agent) {
      return [];
    }

    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 500));

    // Return simulated suggestions based on agent type
    switch (agentId) {
      case 'agent':
        return [
          "Use tools to find issues",
          "Generate a complete function",
          "Analyze this repository"
        ];
      case 'ask':
        return [
          "Explain this concept",
          "How does this library work?",
          "What are the best practices?"
        ];
      case 'edit':
        return [
          "Refactor this code",
          "Add type annotations",
          "Optimize performance"
        ];
      case 'terminal':
        return [
          "Explain this command",
          "How to pipe commands",
          "Find files with specific extension"
        ];
      case 'vscode':
        return [
          "VS Code shortcuts",
          "Extension recommendations",
          "Settings configuration"
        ];
      default:
        return [
          "Explain this code",
          "Generate unit tests",
          "Fix potential bugs"
        ];
    }
  }
}

// Create a singleton instance
export const chatAgentService = new ChatAgentService();
