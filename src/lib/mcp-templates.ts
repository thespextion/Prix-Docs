import type { McpBuilderState } from "@/types/mcp";

export interface McpTemplate {
  id: string;
  name: string;
  description: string;
  icon: "cloud" | "database" | "search";
  state: McpBuilderState;
}

export const mcpTemplates: McpTemplate[] = [
  {
    id: "weather-api",
    name: "Weather API",
    description: "Fetch weather data for any city",
    icon: "cloud",
    state: {
      config: {
        serverName: "weather-server",
        serverDescription: "An MCP server that provides weather data",
        transport: "stdio",
        language: "typescript",
      },
      tools: [
        {
          id: "t1",
          name: "get_weather",
          description: "Get current weather for a city",
          parameters: [
            {
              id: "p1",
              name: "city",
              type: "string",
              required: true,
              description: "City name (e.g. San Francisco)",
            },
            {
              id: "p2",
              name: "units",
              type: "string",
              required: false,
              description: "Temperature units: celsius or fahrenheit",
            },
          ],
        },
      ],
      resources: [
        {
          id: "r1",
          name: "Current Weather",
          uriTemplate: "weather://current/{city}",
          description: "Current weather data for a city",
        },
      ],
    },
  },
  {
    id: "database-query",
    name: "Database Query",
    description: "Query and explore database schemas",
    icon: "database",
    state: {
      config: {
        serverName: "database-server",
        serverDescription: "An MCP server for querying databases",
        transport: "stdio",
        language: "typescript",
      },
      tools: [
        {
          id: "t1",
          name: "query_database",
          description: "Execute a read-only SQL query",
          parameters: [
            {
              id: "p1",
              name: "sql",
              type: "string",
              required: true,
              description: "The SQL query to execute",
            },
            {
              id: "p2",
              name: "database",
              type: "string",
              required: true,
              description: "Database name to query",
            },
          ],
        },
        {
          id: "t2",
          name: "list_tables",
          description: "List all tables in the database",
          parameters: [],
        },
      ],
      resources: [
        {
          id: "r1",
          name: "Table Schema",
          uriTemplate: "db://schema/{table_name}",
          description: "Schema definition for a database table",
        },
      ],
    },
  },
  {
    id: "file-search",
    name: "File Search",
    description: "Search and read files in a directory",
    icon: "search",
    state: {
      config: {
        serverName: "file-search-server",
        serverDescription: "An MCP server for searching and reading files",
        transport: "stdio",
        language: "typescript",
      },
      tools: [
        {
          id: "t1",
          name: "search_files",
          description: "Search for files matching a pattern",
          parameters: [
            {
              id: "p1",
              name: "pattern",
              type: "string",
              required: true,
              description: "Glob pattern to match files",
            },
            {
              id: "p2",
              name: "directory",
              type: "string",
              required: false,
              description: "Directory to search in (defaults to cwd)",
            },
            {
              id: "p3",
              name: "recursive",
              type: "boolean",
              required: false,
              description: "Search subdirectories recursively",
            },
          ],
        },
        {
          id: "t2",
          name: "read_file",
          description: "Read the contents of a file",
          parameters: [
            {
              id: "p1",
              name: "path",
              type: "string",
              required: true,
              description: "Absolute or relative file path",
            },
          ],
        },
      ],
      resources: [
        {
          id: "r1",
          name: "File Contents",
          uriTemplate: "file://contents/{path}",
          description: "Contents of a file at the given path",
        },
      ],
    },
  },
];
