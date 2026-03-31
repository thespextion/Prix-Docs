import type { Metadata } from "next";
import { McpBuilderPage } from "@/components/mcp-builder/McpBuilderPage";

export const metadata: Metadata = {
  title: "MCP Server Builder — Prix",
  description:
    "Visually design MCP (Model Context Protocol) servers and export ready-to-run TypeScript or Python project code.",
};

export default function Page() {
  return <McpBuilderPage />;
}
