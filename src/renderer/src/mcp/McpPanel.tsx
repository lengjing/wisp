import React, { useState, useEffect } from 'react';
import { mcpService, ValidatePackageArgs, PackageType } from './McpService';
import Button from '../components/Button';
import Card from '../components/Card';
import Text from '../components/Text';
import Form from '../components/Form';
import Input from '../components/Input';
import Spinner from '../components/Spinner';
import Alert from '../components/Alert';
import Tabs from '../components/Tabs';
import './McpPanel.css';

interface PackageValidationForm {
  type: PackageType;
  name: string;
}

interface ServerSetupForm {
  name: string;
  command: string;
  serverArgs: string;
  inputs: string;
}

const McpPanel: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'tools' | 'commands' | 'setup'>('tools');
  const [tools, setTools] = useState<any[]>([]);
  const [commands, setCommands] = useState<any[]>([]);
  const [validationForm, setValidationForm] = useState<PackageValidationForm>({ type: 'npm', name: '' });
  const [setupForm, setSetupForm] = useState<ServerSetupForm>({
    name: '',
    command: '',
    serverArgs: '',
    inputs: ''
  });
  const [validationResult, setValidationResult] = useState<any>(null);
  const [setupResult, setSetupResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Load tools and commands on component mount
  useEffect(() => {
    loadToolsAndCommands();
  }, []);

  const loadToolsAndCommands = () => {
    setTools(mcpService.getTools());
    setCommands(mcpService.getCommands());
  };

  // Register some sample tools and commands
  useEffect(() => {
    // Register sample tools
    mcpService.registerTool({
      id: 'npm-install',
      name: 'NPM Install',
      description: 'Install npm packages',
      parameters: {
        packages: { type: 'array', description: 'List of packages to install' }
      }
    });

    mcpService.registerTool({
      id: 'docker-run',
      name: 'Docker Run',
      description: 'Run Docker containers',
      parameters: {
        image: { type: 'string', description: 'Docker image to run' },
        ports: { type: 'array', description: 'Port mappings' }
      }
    });

    // Register sample commands
    mcpService.registerCommand({
      id: 'setup-dev-container',
      name: 'Setup Dev Container',
      description: 'Setup a development container environment',
      toolId: 'docker-run',
      parameters: {
        image: 'node:16',
        ports: ['3000:3000']
      }
    });

    mcpService.registerCommand({
      id: 'install-dependencies',
      name: 'Install Dependencies',
      description: 'Install project dependencies',
      toolId: 'npm-install',
      parameters: {
        packages: ['react', 'react-dom']
      }
    });

    loadToolsAndCommands();
  }, []);

  const handleValidationSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const args: ValidatePackageArgs = {
        type: validationForm.type,
        name: validationForm.name,
        targetConfig: {} // In a real implementation, this would contain target configuration
      };

      const result = await mcpService.validatePackage(args);
      setValidationResult(result);
    } catch (err) {
      setError('Failed to validate package');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSetupSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const result = await mcpService.setupFlow({
        name: setupForm.name
      });

      setSetupResult(result);
    } catch (err) {
      setError('Failed to setup server configuration');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleExecuteTool = async (toolId: string) => {
    setLoading(true);
    setError(null);

    try {
      const result = await mcpService.executeTool(toolId, {});
      console.log('Tool execution result:', result);
      // In a real app, you might update the UI with the result
    } catch (err) {
      setError('Failed to execute tool');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleExecuteCommand = async (commandId: string) => {
    setLoading(true);
    setError(null);

    try {
      const result = await mcpService.executeCommand(commandId, {});
      console.log('Command execution result:', result);
      // In a real app, you might update the UI with the result
    } catch (err) {
      setError('Failed to execute command');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="vs-mcp-panel">
      <div className="vs-mcp__header">
        <Text variant="heading">Model Coordination Protocol</Text>
      </div>

      <div className="vs-mcp__content">
        {error && <Alert variant="error" closable onClose={() => setError(null)}>{error}</Alert>}

        <Tabs
          tabs={[
            {
              id: 'tools',
              label: 'Tools',
              content: (
                <div className="vs-mcp__tools-section">
                  <Text variant="subheading">Available Tools</Text>
                  {tools.length === 0 ? (
                    <Text variant="body">No tools registered</Text>
                  ) : (
                    <div className="vs-mcp__tools-list">
                      {tools.map((tool: any) => (
                        <Card key={tool.id} className="vs-mcp__tool-item">
                          <div className="vs-mcp__tool-header">
                            <Text variant="subheading">{tool.name}</Text>
                            <Button
                              onClick={() => handleExecuteTool(tool.id)}
                              disabled={loading}
                            >
                              {loading ? (
                                <>
                                  <Spinner size="small" /> Executing...
                                </>
                              ) : (
                                'Execute'
                              )}
                            </Button>
                          </div>
                          <Text variant="body">{tool.description}</Text>
                          <div className="vs-mcp__tool-parameters">
                            <Text variant="caption"><strong>Parameters:</strong></Text>
                            <pre>{JSON.stringify(tool.parameters, null, 2)}</pre>
                          </div>
                        </Card>
                      ))}
                    </div>
                  )}
                </div>
              )
            },
            {
              id: 'commands',
              label: 'Commands',
              content: (
                <div className="vs-mcp__commands-section">
                  <Text variant="subheading">Available Commands</Text>
                  {commands.length === 0 ? (
                    <Text variant="body">No commands registered</Text>
                  ) : (
                    <div className="vs-mcp__commands-list">
                      {commands.map((command: any) => (
                        <Card key={command.id} className="vs-mcp__command-item">
                          <div className="vs-mcp__command-header">
                            <Text variant="subheading">{command.name}</Text>
                            <Button
                              onClick={() => handleExecuteCommand(command.id)}
                              disabled={loading}
                            >
                              {loading ? (
                                <>
                                  <Spinner size="small" /> Running...
                                </>
                              ) : (
                                'Run'
                              )}
                            </Button>
                          </div>
                          <Text variant="body">{command.description}</Text>
                          <div className="vs-mcp__command-details">
                            <Text variant="caption"><strong>Tool:</strong> {command.toolId}</Text>
                            <div className="vs-mcp__command-parameters">
                              <Text variant="caption"><strong>Parameters:</strong></Text>
                              <pre>{JSON.stringify(command.parameters, null, 2)}</pre>
                            </div>
                          </div>
                        </Card>
                      ))}
                    </div>
                  )}
                </div>
              )
            },
            {
              id: 'setup',
              label: 'Setup',
              content: (
                <div className="vs-mcp__setup-section">
                  <div className="vs-mcp__setup-forms">
                    <Card className="vs-mcp__form-section">
                      <Text variant="subheading">Validate Package</Text>
                      <Form onSubmit={handleValidationSubmit}>
                        <Form.Item label="Package Type">
                          <select
                            value={validationForm.type}
                            onChange={(e) => setValidationForm({...validationForm, type: e.target.value as PackageType})}
                          >
                            <option value="npm">NPM</option>
                            <option value="pip">PyPI</option>
                            <option value="docker">Docker</option>
                            <option value="nuget">NuGet</option>
                          </select>
                        </Form.Item>
                        <Form.Item label="Package Name">
                          <Input
                            type="text"
                            value={validationForm.name}
                            onChange={(e) => setValidationForm({...validationForm, name: e.target.value})}
                            placeholder="Enter package name"
                            required
                          />
                        </Form.Item>
                        <Form.Actions>
                          <Button type="submit" disabled={loading}>
                            {loading ? (
                              <>
                                <Spinner size="small" /> Validating...
                              </>
                            ) : (
                              'Validate Package'
                            )}
                          </Button>
                        </Form.Actions>
                      </Form>

                      {validationResult && (
                        <Card className="vs-mcp__validation-result">
                          <Text variant="subheading">Validation Result</Text>
                          <pre>{JSON.stringify(validationResult, null, 2)}</pre>
                        </Card>
                      )}
                    </Card>

                    <Card className="vs-mcp__form-section">
                      <Text variant="subheading">Setup Server Configuration</Text>
                      <Form onSubmit={handleSetupSubmit}>
                        <Form.Item label="Server Name">
                          <Input
                            type="text"
                            value={setupForm.name}
                            onChange={(e) => setSetupForm({...setupForm, name: e.target.value})}
                            placeholder="Enter server name"
                            required
                          />
                        </Form.Item>
                        <Form.Item label="Command">
                          <Input
                            type="text"
                            value={setupForm.command}
                            onChange={(e) => setSetupForm({...setupForm, command: e.target.value})}
                            placeholder="e.g., npm start"
                          />
                        </Form.Item>
                        <Form.Item label="Server Arguments (comma separated)">
                          <Input
                            type="text"
                            value={setupForm.serverArgs}
                            onChange={(e) => setSetupForm({...setupForm, serverArgs: e.target.value})}
                            placeholder="e.g., --port,3000,--env,development"
                          />
                        </Form.Item>
                        <Form.Item label="Input Prompts (comma separated)">
                          <Input
                            type="text"
                            value={setupForm.inputs}
                            onChange={(e) => setSetupForm({...setupForm, inputs: e.target.value})}
                            placeholder="e.g., Database URL,API Key"
                          />
                        </Form.Item>
                        <Form.Actions>
                          <Button type="submit" disabled={loading}>
                            {loading ? (
                              <>
                                <Spinner size="small" /> Setting up...
                              </>
                            ) : (
                              'Setup Server'
                            )}
                          </Button>
                        </Form.Actions>
                      </Form>

                      {setupResult && (
                        <Card className="vs-mcp__setup-result">
                          <Text variant="subheading">Setup Result</Text>
                          <pre>{JSON.stringify(setupResult, null, 2)}</pre>
                        </Card>
                      )}
                    </Card>
                  </div>
                </div>
              )
            }
          ]}
        />
      </div>
    </div>
  );
};

export default McpPanel;
