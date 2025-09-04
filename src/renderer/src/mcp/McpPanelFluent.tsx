import React, { useState, useEffect } from 'react';
import { mcpService, ValidatePackageArgs, PackageType } from './McpService';
import {
  Button,
  Card,
  Text,
  Input,
  Spinner,
  TabList,
  Tab,
  Select,
  Field,
  makeStyles,
  shorthands
} from '@fluentui/react-components';
import {
  CheckmarkCircle20Filled,
  ErrorCircle20Filled,
  Play20Regular,
  ArrowSync20Regular
} from '@fluentui/react-icons';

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

const useStyles = makeStyles({
  panel: {
    display: 'flex',
    flexDirection: 'column',
    height: '100%',
    ...shorthands.padding('16px'),
    backgroundColor: '#1e1e1e',
    color: '#cccccc',
  },
  header: {
    ...shorthands.marginBottom('16px'),
  },
  content: {
    flex: 1,
    overflowY: 'auto',
  },
  section: {
    ...shorthands.marginBottom('24px'),
  },
  sectionTitle: {
    ...shorthands.marginBottom('12px'),
  },
  card: {
    ...shorthands.marginBottom('12px'),
  },
  itemHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    ...shorthands.marginBottom('8px'),
  },
  formSection: {
    ...shorthands.marginBottom('24px'),
  },
  formActions: {
    display: 'flex',
    ...shorthands.gap('8px'),
    ...shorthands.marginTop('16px'),
  },
  resultCard: {
    ...shorthands.marginTop('16px'),
  },
  toolsList: {
    display: 'flex',
    flexDirection: 'column',
    ...shorthands.gap('12px'),
  },
  commandsList: {
    display: 'flex',
    flexDirection: 'column',
    ...shorthands.gap('12px'),
  },
  parameters: {
    ...shorthands.marginTop('8px'),
    backgroundColor: '#2d2d30',
    ...shorthands.padding('8px'),
    ...shorthands.borderRadius('4px'),
  },
  successMessage: {
    color: '#73c991',
    display: 'flex',
    alignItems: 'center',
    ...shorthands.gap('8px'),
  },
  errorMessage: {
    color: '#f14c4c',
    display: 'flex',
    alignItems: 'center',
    ...shorthands.gap('8px'),
  },
});

const McpPanelFluent: React.FC = () => {
  const styles = useStyles();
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
  const [success, setSuccess] = useState<string | null>(null);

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
    setSuccess(null);

    try {
      const args: ValidatePackageArgs = {
        type: validationForm.type,
        name: validationForm.name,
        targetConfig: {} // In a real implementation, this would contain target configuration
      };

      const result = await mcpService.validatePackage(args);
      setValidationResult(result);
      setSuccess('Package validation completed successfully');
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
    setSuccess(null);

    try {
      const result = await mcpService.setupFlow({
        name: setupForm.name
      });

      setSetupResult(result);
      setSuccess('Server setup completed successfully');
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
    setSuccess(null);

    try {
      const result = await mcpService.executeTool(toolId, {});
      console.log('Tool execution result:', result);
      setSuccess('Tool executed successfully');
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
    setSuccess(null);

    try {
      const result = await mcpService.executeCommand(commandId, {});
      console.log('Command execution result:', result);
      setSuccess('Command executed successfully');
      // In a real app, you might update the UI with the result
    } catch (err) {
      setError('Failed to execute command');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.panel}>
      <div className={styles.header}>
        <Text size={400} weight="semibold">Model Coordination Protocol</Text>
      </div>

      <TabList
        selectedValue={activeTab}
        onTabSelect={(e, data) => setActiveTab(data.value as 'tools' | 'commands' | 'setup')}
      >
        <Tab value="tools">Tools</Tab>
        <Tab value="commands">Commands</Tab>
        <Tab value="setup">Setup</Tab>
      </TabList>

      <div className={styles.content}>
        {error && (
          <Card className={styles.card}>
            <div className={styles.errorMessage}>
              <ErrorCircle20Filled />
              <Text>{error}</Text>
            </div>
          </Card>
        )}

        {success && (
          <Card className={styles.card}>
            <div className={styles.successMessage}>
              <CheckmarkCircle20Filled />
              <Text>{success}</Text>
            </div>
          </Card>
        )}

        {activeTab === 'tools' && (
          <div className={styles.section}>
            <Text size={300} weight="semibold" className={styles.sectionTitle}>Available Tools</Text>
            {tools.length === 0 ? (
              <Text>No tools registered</Text>
            ) : (
              <div className={styles.toolsList}>
                {tools.map((tool: any) => (
                  <Card key={tool.id} className={styles.card}>
                    <div className={styles.itemHeader}>
                      <Text weight="semibold">{tool.name}</Text>
                      <Button
                        icon={loading ? <Spinner size="tiny" /> : <Play20Regular />}
                        onClick={() => handleExecuteTool(tool.id)}
                        disabled={loading}
                        appearance="primary"
                      >
                        {loading ? 'Executing...' : 'Execute'}
                      </Button>
                    </div>
                    <Text>{tool.description}</Text>
                    <div className={styles.parameters}>
                      <Text weight="semibold">Parameters:</Text>
                      <pre>{JSON.stringify(tool.parameters, null, 2)}</pre>
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'commands' && (
          <div className={styles.section}>
            <Text size={300} weight="semibold" className={styles.sectionTitle}>Available Commands</Text>
            {commands.length === 0 ? (
              <Text>No commands registered</Text>
            ) : (
              <div className={styles.commandsList}>
                {commands.map((command: any) => (
                  <Card key={command.id} className={styles.card}>
                    <div className={styles.itemHeader}>
                      <Text weight="semibold">{command.name}</Text>
                      <Button
                        icon={loading ? <Spinner size="tiny" /> : <Play20Regular />}
                        onClick={() => handleExecuteCommand(command.id)}
                        disabled={loading}
                        appearance="primary"
                      >
                        {loading ? 'Running...' : 'Run'}
                      </Button>
                    </div>
                    <Text>{command.description}</Text>
                    <div className={styles.parameters}>
                      <Text weight="semibold">Tool: {command.toolId}</Text>
                      <Text weight="semibold">Parameters:</Text>
                      <pre>{JSON.stringify(command.parameters, null, 2)}</pre>
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'setup' && (
          <div className={styles.section}>
            <div className={styles.formSection}>
              <Card className={styles.card}>
                <Text size={300} weight="semibold" className={styles.sectionTitle}>Validate Package</Text>
                <form onSubmit={handleValidationSubmit}>
                  <Field label="Package Type">
                    <Select
                      value={validationForm.type}
                      onChange={(e, data) => setValidationForm({...validationForm, type: data.value as PackageType})}
                    >
                      <option value="npm">NPM</option>
                      <option value="pip">PyPI</option>
                      <option value="docker">Docker</option>
                      <option value="nuget">NuGet</option>
                    </Select>
                  </Field>

                  <Field label="Package Name" required>
                    <Input
                      value={validationForm.name}
                      onChange={(e, data) => setValidationForm({...validationForm, name: data.value})}
                      placeholder="Enter package name"
                    />
                  </Field>

                  <div className={styles.formActions}>
                    <Button
                      type="submit"
                      disabled={loading}
                      icon={loading ? <Spinner size="tiny" /> : <ArrowSync20Regular />}
                      appearance="primary"
                    >
                      {loading ? 'Validating...' : 'Validate Package'}
                    </Button>
                  </div>
                </form>

                {validationResult && (
                  <Card className={`${styles.card} ${styles.resultCard}`}>
                    <Text weight="semibold">Validation Result</Text>
                    <div className={styles.parameters}>
                      <pre>{JSON.stringify(validationResult, null, 2)}</pre>
                    </div>
                  </Card>
                )}
              </Card>

              <Card className={styles.card}>
                <Text size={300} weight="semibold" className={styles.sectionTitle}>Setup Server Configuration</Text>
                <form onSubmit={handleSetupSubmit}>
                  <Field label="Server Name" required>
                    <Input
                      value={setupForm.name}
                      onChange={(e, data) => setSetupForm({...setupForm, name: data.value})}
                      placeholder="Enter server name"
                    />
                  </Field>

                  <Field label="Command">
                    <Input
                      value={setupForm.command}
                      onChange={(e, data) => setSetupForm({...setupForm, command: data.value})}
                      placeholder="e.g., npm start"
                    />
                  </Field>

                  <Field label="Server Arguments (comma separated)">
                    <Input
                      value={setupForm.serverArgs}
                      onChange={(e, data) => setSetupForm({...setupForm, serverArgs: data.value})}
                      placeholder="e.g., --port,3000,--env,development"
                    />
                  </Field>

                  <Field label="Input Prompts (comma separated)">
                    <Input
                      value={setupForm.inputs}
                      onChange={(e, data) => setSetupForm({...setupForm, inputs: data.value})}
                      placeholder="e.g., Database URL,API Key"
                    />
                  </Field>

                  <div className={styles.formActions}>
                    <Button
                      type="submit"
                      disabled={loading}
                      icon={loading ? <Spinner size="tiny" /> : <ArrowSync20Regular />}
                      appearance="primary"
                    >
                      {loading ? 'Setting up...' : 'Setup Server'}
                    </Button>
                  </div>
                </form>

                {setupResult && (
                  <Card className={`${styles.card} ${styles.resultCard}`}>
                    <Text weight="semibold">Setup Result</Text>
                    <div className={styles.parameters}>
                      <pre>{JSON.stringify(setupResult, null, 2)}</pre>
                    </div>
                  </Card>
                )}
              </Card>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default McpPanelFluent;
