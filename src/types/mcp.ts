export interface McpToolParameter {
  id: string;
  name: string;
  type: "string" | "number" | "boolean";
  required: boolean;
  description: string;
}

export interface McpTool {
  id: string;
  name: string;
  description: string;
  parameters: McpToolParameter[];
}

export interface McpResource {
  id: string;
  name: string;
  uriTemplate: string;
  description: string;
}

export interface McpServerConfig {
  serverName: string;
  serverDescription: string;
  transport: "stdio" | "streamable-http";
  language: "typescript" | "python";
}

export interface McpBuilderState {
  config: McpServerConfig;
  tools: McpTool[];
  resources: McpResource[];
}
