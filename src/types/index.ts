export interface CommandOption {
  name: string;
  alias: string;
  type: string;
  default: string;
  description: string;
}

export interface CommandArgument {
  name: string;
  default: string;
  description: string;
}

export interface Command {
  name: string;
  slug: string;
  alias?: string;
  description: string;
  options: CommandOption[];
  arguments: CommandArgument[];
  examples: string[];
  notes?: string[];
}

export interface GitHubRepo {
  stargazers_count: number;
  forks_count: number;
  open_issues_count: number;
  license: { spdx_id: string } | null;
  language: string;
}

export interface GitHubRelease {
  tag_name: string;
  name: string;
  published_at: string;
}

export type {
  McpToolParameter,
  McpTool,
  McpResource,
  McpServerConfig,
  McpBuilderState,
} from "./mcp";
