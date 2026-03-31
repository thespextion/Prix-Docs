import type { McpBuilderState, McpTool, McpResource, McpToolParameter } from "@/types/mcp";

// --- String escaping utilities ---

function escapeTs(str: string): string {
  return str
    .replace(/\\/g, "\\\\")
    .replace(/`/g, "\\`")
    .replace(/\$/g, "\\$")
    .replace(/"/g, '\\"');
}

function escapePy(str: string): string {
  return str
    .replace(/\\/g, "\\\\")
    .replace(/"/g, '\\"');
}

function escapePyDocstring(str: string): string {
  return str.replace(/\\/g, "\\\\").replace(/"""/g, '\\"\\"\\"');
}

function toIdentifier(str: string): string {
  let id = str
    .replace(/[^a-zA-Z0-9_]/g, "_")
    .replace(/_+/g, "_")
    .replace(/^_|_$/g, "");
  if (/^[0-9]/.test(id)) {
    id = "_" + id;
  }
  return id || "unnamed";
}

function toKebab(str: string): string {
  return str
    .replace(/[^a-zA-Z0-9-]/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "")
    .toLowerCase() || "unnamed";
}

function toSnakeCase(str: string): string {
  return toIdentifier(str).toLowerCase();
}

// --- Zod type mapping ---

function zodType(param: McpToolParameter): string {
  const desc = param.description ? `.describe("${escapeTs(param.description)}")` : "";
  let base: string;
  switch (param.type) {
    case "number":
      base = `z.number()${desc}`;
      break;
    case "boolean":
      base = `z.boolean()${desc}`;
      break;
    default:
      base = `z.string()${desc}`;
  }
  return param.required ? base : `${base}.optional()`;
}

// --- Python type mapping ---

function pyType(paramType: string): string {
  switch (paramType) {
    case "number":
      return "float";
    case "boolean":
      return "bool";
    default:
      return "str";
  }
}

function pyParamSignature(param: McpToolParameter): string {
  const name = toSnakeCase(param.name);
  const type = pyType(param.type);
  if (param.required) {
    return `${name}: ${type}`;
  }
  return `${name}: ${type} | None = None`;
}

// --- TypeScript server generation ---

export function generateTypeScriptServer(state: McpBuilderState): string {
  const { config, tools, resources } = state;
  const serverName = escapeTs(config.serverName || "my-mcp-server");
  const hasResources = resources.length > 0;
  const hasResourceTemplates = resources.some((r) => r.uriTemplate.includes("{"));

  const imports = [
    `import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";`,
  ];

  if (config.transport === "stdio") {
    imports.push(
      `import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";`
    );
  }

  if (hasResourceTemplates) {
    imports.push(
      `import { ResourceTemplate } from "@modelcontextprotocol/sdk/server/mcp.js";`
    );
  }

  if (tools.length > 0) {
    imports.push(`import { z } from "zod";`);
  }

  let code = `#!/usr/bin/env node\n`;
  code += imports.join("\n") + "\n";
  code += `\nconst server = new McpServer({\n`;
  code += `  name: "${serverName}",\n`;
  code += `  version: "1.0.0",\n`;
  code += `});\n`;

  // Tools
  for (const tool of tools) {
    code += "\n" + generateTsTool(tool);
  }

  // Resources
  for (const resource of resources) {
    code += "\n" + generateTsResource(resource);
  }

  // Main function
  code += "\n";
  if (config.transport === "stdio") {
    code += `async function main() {\n`;
    code += `  const transport = new StdioServerTransport();\n`;
    code += `  await server.connect(transport);\n`;
    code += `  console.error("${serverName} MCP server running on stdio");\n`;
    code += `}\n`;
    code += `\nmain().catch((error) => {\n`;
    code += `  console.error("Fatal error in main():", error);\n`;
    code += `  process.exit(1);\n`;
    code += `});\n`;
  } else {
    code += `// Streamable HTTP transport requires an HTTP framework.\n`;
    code += `// See: https://modelcontextprotocol.io/docs/develop/build-server\n`;
    code += `//\n`;
    code += `// Example with Express:\n`;
    code += `//\n`;
    code += `// import express from "express";\n`;
    code += `// import { StreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/streamableHttp.js";\n`;
    code += `//\n`;
    code += `// const app = express();\n`;
    code += `// app.post("/mcp", async (req, res) => {\n`;
    code += `//   const transport = new StreamableHTTPServerTransport({ sessionIdGenerator: undefined });\n`;
    code += `//   await server.connect(transport);\n`;
    code += `//   await transport.handleRequest(req, res, req.body);\n`;
    code += `// });\n`;
    code += `//\n`;
    code += `// app.listen(3000, () => console.error("MCP server listening on port 3000"));\n`;
    code += `\n`;
    code += `// For now, fall back to stdio transport:\n`;
    code += `import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";\n`;
    code += `\nasync function main() {\n`;
    code += `  const transport = new StdioServerTransport();\n`;
    code += `  await server.connect(transport);\n`;
    code += `  console.error("${serverName} MCP server running on stdio");\n`;
    code += `}\n`;
    code += `\nmain().catch((error) => {\n`;
    code += `  console.error("Fatal error in main():", error);\n`;
    code += `  process.exit(1);\n`;
    code += `});\n`;
  }

  return code;
}

function generateTsTool(tool: McpTool): string {
  const name = toKebab(tool.name);
  const desc = escapeTs(tool.description);
  const params = tool.parameters;

  let code = `server.registerTool(\n`;
  code += `  "${name}",\n`;
  code += `  {\n`;
  if (tool.name) {
    code += `    title: "${escapeTs(tool.name)}",\n`;
  }
  code += `    description: "${desc}",\n`;

  if (params.length > 0) {
    code += `    inputSchema: {\n`;
    for (const p of params) {
      const paramId = toIdentifier(p.name);
      code += `      ${paramId}: ${zodType(p)},\n`;
    }
    code += `    },\n`;
  }

  code += `  },\n`;

  // Handler
  if (params.length > 0) {
    const paramNames = params.map((p) => toIdentifier(p.name)).join(", ");
    code += `  async ({ ${paramNames} }) => {\n`;
  } else {
    code += `  async () => {\n`;
  }
  code += `    // TODO: Implement ${name} logic\n`;
  code += `    return {\n`;
  code += `      content: [{ type: "text" as const, text: "Result from ${escapeTs(name)}" }],\n`;
  code += `    };\n`;
  code += `  },\n`;
  code += `);\n`;

  return code;
}

function generateTsResource(resource: McpResource): string {
  const name = toKebab(resource.name);
  const desc = escapeTs(resource.description);
  const uri = escapeTs(resource.uriTemplate);
  const isTemplate = resource.uriTemplate.includes("{");

  let code = `server.registerResource(\n`;
  code += `  "${name}",\n`;

  if (isTemplate) {
    // Extract URI params for the list callback
    const uriParams = [...resource.uriTemplate.matchAll(/\{(\w+)\}/g)].map((m) => m[1]);
    code += `  new ResourceTemplate("${uri}", {\n`;
    code += `    list: async () => ({\n`;
    code += `      resources: [\n`;
    code += `        { uri: "${uri.replace(/\{[^}]+\}/g, "example")}", name: "Example ${escapeTs(resource.name)}" },\n`;
    code += `      ],\n`;
    code += `    }),\n`;
    code += `  }),\n`;
    code += `  {\n`;
    code += `    title: "${escapeTs(resource.name)}",\n`;
    code += `    description: "${desc}",\n`;
    code += `    mimeType: "application/json",\n`;
    code += `  },\n`;
    code += `  async (uri, { ${uriParams.join(", ")} }) => ({\n`;
    code += `    contents: [\n`;
    code += `      {\n`;
    code += `        uri: uri.href,\n`;
    code += `        text: JSON.stringify({ ${uriParams.join(", ")} }),\n`;
    code += `      },\n`;
    code += `    ],\n`;
    code += `  }),\n`;
  } else {
    code += `  "${uri}",\n`;
    code += `  {\n`;
    code += `    title: "${escapeTs(resource.name)}",\n`;
    code += `    description: "${desc}",\n`;
    code += `    mimeType: "text/plain",\n`;
    code += `  },\n`;
    code += `  async (uri) => ({\n`;
    code += `    contents: [{ uri: uri.href, text: "Resource content for ${name}" }],\n`;
    code += `  }),\n`;
  }

  code += `);\n`;
  return code;
}

// --- Python server generation ---

export function generatePythonServer(state: McpBuilderState): string {
  const { config, tools, resources } = state;
  const serverName = escapePy(config.serverName || "my-mcp-server");

  let code = `from mcp.server.fastmcp import FastMCP\n\n`;
  code += `mcp = FastMCP("${serverName}")\n`;

  // Tools
  for (const tool of tools) {
    code += "\n\n" + generatePyTool(tool);
  }

  // Resources
  for (const resource of resources) {
    code += "\n\n" + generatePyResource(resource);
  }

  // Entry point
  code += `\n\ndef main():\n`;
  if (config.transport === "stdio") {
    code += `    mcp.run(transport="stdio")\n`;
  } else {
    code += `    mcp.run(transport="streamable-http")\n`;
  }
  code += `\n\nif __name__ == "__main__":\n`;
  code += `    main()\n`;

  return code;
}

function generatePyTool(tool: McpTool): string {
  const funcName = toSnakeCase(tool.name);
  const params = tool.parameters;
  const desc = escapePyDocstring(tool.description);

  let code = `@mcp.tool()\n`;

  // Function signature
  const paramSigs = params.map(pyParamSignature);
  code += `def ${funcName}(${paramSigs.join(", ")}) -> str:\n`;

  // Docstring
  code += `    """${desc}`;
  if (params.length > 0) {
    code += `\n\n    Args:\n`;
    for (const p of params) {
      const paramName = toSnakeCase(p.name);
      const paramDesc = escapePyDocstring(p.description);
      code += `        ${paramName}: ${paramDesc}\n`;
    }
    code += `    """`;
  } else {
    code += `"""`;
  }

  code += `\n    # TODO: Implement ${funcName} logic\n`;
  code += `    return "Result from ${escapePy(funcName)}"`;

  return code;
}

function generatePyResource(resource: McpResource): string {
  const funcName = toSnakeCase(resource.name);
  const desc = escapePyDocstring(resource.description);
  const uri = escapePy(resource.uriTemplate);
  const isTemplate = resource.uriTemplate.includes("{");

  let code = `@mcp.resource("${uri}")\n`;

  if (isTemplate) {
    const uriParams = [...resource.uriTemplate.matchAll(/\{(\w+)\}/g)].map((m) => m[1]);
    const paramSigs = uriParams.map((p) => `${p}: str`);
    code += `def ${funcName}(${paramSigs.join(", ")}) -> str:\n`;
  } else {
    code += `def ${funcName}() -> str:\n`;
  }

  code += `    """${desc}"""\n`;
  code += `    return "Resource content for ${escapePy(funcName)}"`;

  return code;
}

// --- Config file generation ---

export function generatePackageJson(state: McpBuilderState): string {
  const name = toKebab(state.config.serverName || "my-mcp-server");
  const desc = state.config.serverDescription || "An MCP server";

  const pkg = {
    name,
    version: "1.0.0",
    description: desc,
    type: "module",
    bin: { [name]: "./build/index.js" },
    scripts: {
      build: "tsc",
      start: "node build/index.js",
    },
    files: ["build"],
    dependencies: {
      "@modelcontextprotocol/sdk": "^1.12.0",
      ...(state.tools.length > 0 ? { zod: "^3.24.0" } : {}),
    },
    devDependencies: {
      "@types/node": "^22.0.0",
      typescript: "^5.8.0",
    },
  };

  return JSON.stringify(pkg, null, 2) + "\n";
}

export function generateTsConfig(): string {
  const config = {
    compilerOptions: {
      target: "ES2022",
      module: "Node16",
      moduleResolution: "Node16",
      outDir: "./build",
      rootDir: "./src",
      strict: true,
      esModuleInterop: true,
      skipLibCheck: true,
      forceConsistentCasingInFileNames: true,
    },
    include: ["src/**/*"],
    exclude: ["node_modules"],
  };

  return JSON.stringify(config, null, 2) + "\n";
}

export function generatePyprojectToml(state: McpBuilderState): string {
  const name = toKebab(state.config.serverName || "my-mcp-server");
  const desc = escapePy(state.config.serverDescription || "An MCP server");
  const moduleName = toSnakeCase(state.config.serverName || "my_mcp_server");

  return `[project]
name = "${name}"
version = "1.0.0"
description = "${desc}"
requires-python = ">=3.10"
dependencies = ["mcp[cli]>=1.2.0"]

[build-system]
requires = ["hatchling"]
build-backend = "hatchling.build"

[project.scripts]
${name} = "${moduleName}:main"
`;
}

export function generateReadme(state: McpBuilderState): string {
  const { config, tools, resources } = state;
  const name = config.serverName || "my-mcp-server";
  const desc = config.serverDescription || "An MCP server";
  const isTs = config.language === "typescript";
  const kebab = toKebab(name);

  let md = `# ${name}\n\n${desc}\n\n`;

  md += `## Install (one-liner)\n\n`;
  if (isTs) {
    md += `\`\`\`bash\n# macOS / Linux\ncurl -fsSL https://raw.githubusercontent.com/YOUR_USER/${kebab}/main/install.sh | bash\n\`\`\`\n\n`;
    md += `\`\`\`powershell\n# Windows (PowerShell)\npowershell -c "irm https://raw.githubusercontent.com/YOUR_USER/${kebab}/main/install.ps1 | iex"\n\`\`\`\n\n`;
    md += `Or install locally:\n\n`;
    md += `\`\`\`bash\nnpm install && npm run build && node build/index.js\n\`\`\`\n\n`;
  } else {
    md += `\`\`\`bash\n# macOS / Linux\ncurl -fsSL https://raw.githubusercontent.com/YOUR_USER/${kebab}/main/install.sh | bash\n\`\`\`\n\n`;
    md += `\`\`\`powershell\n# Windows (PowerShell)\npowershell -c "irm https://raw.githubusercontent.com/YOUR_USER/${kebab}/main/install.ps1 | iex"\n\`\`\`\n\n`;
    md += `Or install locally:\n\n`;
    md += `\`\`\`bash\nuv venv && source .venv/bin/activate && uv add "mcp[cli]" && python server.py\n\`\`\`\n\n`;
  }

  md += `## Setup\n\n`;

  if (isTs) {
    md += `\`\`\`bash\nnpm install\nnpm run build\n\`\`\`\n\n`;
    md += `## Run\n\n`;
    md += `\`\`\`bash\nnode build/index.js\n\`\`\`\n\n`;
  } else {
    md += `\`\`\`bash\nuv venv\nsource .venv/bin/activate  # or .venv\\Scripts\\activate on Windows\nuv add "mcp[cli]"\n\`\`\`\n\n`;
    md += `## Run\n\n`;
    md += `\`\`\`bash\npython server.py\n\`\`\`\n\n`;
  }

  md += `## Configure with Claude Desktop\n\n`;
  md += `Add to your \`claude_desktop_config.json\`:\n\n`;

  if (isTs) {
    md += `\`\`\`json\n{\n  "mcpServers": {\n    "${kebab}": {\n      "command": "node",\n      "args": ["/ABSOLUTE/PATH/TO/${kebab}/build/index.js"]\n    }\n  }\n}\n\`\`\`\n\n`;
  } else {
    md += `\`\`\`json\n{\n  "mcpServers": {\n    "${kebab}": {\n      "command": "uv",\n      "args": ["--directory", "/ABSOLUTE/PATH/TO/${kebab}", "run", "server.py"]\n    }\n  }\n}\n\`\`\`\n\n`;
  }

  if (tools.length > 0) {
    md += `## Tools\n\n`;
    for (const tool of tools) {
      md += `### ${tool.name}\n\n${tool.description}\n\n`;
      if (tool.parameters.length > 0) {
        md += `| Parameter | Type | Required | Description |\n`;
        md += `|-----------|------|----------|-------------|\n`;
        for (const p of tool.parameters) {
          md += `| \`${p.name}\` | ${p.type} | ${p.required ? "Yes" : "No"} | ${p.description} |\n`;
        }
        md += `\n`;
      }
    }
  }

  if (resources.length > 0) {
    md += `## Resources\n\n`;
    for (const resource of resources) {
      md += `- \`${resource.uriTemplate}\` — ${resource.description}\n`;
    }
    md += `\n`;
  }

  return md;
}

export function generateMcpJson(state: McpBuilderState): string {
  const name = toKebab(state.config.serverName || "my-mcp-server");
  const isTs = state.config.language === "typescript";

  const config = {
    mcpServers: {
      [name]: isTs
        ? {
            command: "node",
            args: [`./build/index.js`],
          }
        : {
            command: "uv",
            args: ["run", "server.py"],
          },
    },
  };

  return JSON.stringify(config, null, 2) + "\n";
}

// --- Aggregate all files ---

export function generateAllFiles(state: McpBuilderState): Record<string, string> {
  const isTs = state.config.language === "typescript";

  if (isTs) {
    return {
      "src/index.ts": generateTypeScriptServer(state),
      "package.json": generatePackageJson(state),
      "tsconfig.json": generateTsConfig(),
      "README.md": generateReadme(state),
      ".mcp.json": generateMcpJson(state),
    };
  }

  return {
    "server.py": generatePythonServer(state),
    "pyproject.toml": generatePyprojectToml(state),
    "README.md": generateReadme(state),
    ".mcp.json": generateMcpJson(state),
  };
}
