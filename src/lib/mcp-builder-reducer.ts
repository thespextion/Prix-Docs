import type { McpBuilderState, McpServerConfig, McpTool, McpToolParameter, McpResource } from "@/types/mcp";

let nextId = 1;
export function uid(): string {
  return `_${nextId++}_${Date.now()}`;
}

// --- Actions ---

type Action =
  | { type: "SET_CONFIG"; payload: Partial<McpServerConfig> }
  | { type: "ADD_TOOL" }
  | { type: "UPDATE_TOOL"; id: string; payload: Partial<Pick<McpTool, "name" | "description">> }
  | { type: "REMOVE_TOOL"; id: string }
  | { type: "ADD_PARAMETER"; toolId: string }
  | { type: "UPDATE_PARAMETER"; toolId: string; paramId: string; payload: Partial<McpToolParameter> }
  | { type: "REMOVE_PARAMETER"; toolId: string; paramId: string }
  | { type: "ADD_RESOURCE" }
  | { type: "UPDATE_RESOURCE"; id: string; payload: Partial<Pick<McpResource, "name" | "uriTemplate" | "description">> }
  | { type: "REMOVE_RESOURCE"; id: string }
  | { type: "LOAD_TEMPLATE"; payload: McpBuilderState }
  | { type: "RESET" };

export type BuilderAction = Action;

// --- Initial state ---

export const initialState: McpBuilderState = {
  config: {
    serverName: "",
    serverDescription: "",
    transport: "stdio",
    language: "typescript",
  },
  tools: [],
  resources: [],
};

// --- Reducer ---

export function builderReducer(state: McpBuilderState, action: Action): McpBuilderState {
  switch (action.type) {
    case "SET_CONFIG":
      return { ...state, config: { ...state.config, ...action.payload } };

    case "ADD_TOOL":
      return {
        ...state,
        tools: [
          ...state.tools,
          {
            id: uid(),
            name: "",
            description: "",
            parameters: [],
          },
        ],
      };

    case "UPDATE_TOOL":
      return {
        ...state,
        tools: state.tools.map((t) =>
          t.id === action.id ? { ...t, ...action.payload } : t
        ),
      };

    case "REMOVE_TOOL":
      return {
        ...state,
        tools: state.tools.filter((t) => t.id !== action.id),
      };

    case "ADD_PARAMETER":
      return {
        ...state,
        tools: state.tools.map((t) =>
          t.id === action.toolId
            ? {
                ...t,
                parameters: [
                  ...t.parameters,
                  {
                    id: uid(),
                    name: "",
                    type: "string" as const,
                    required: true,
                    description: "",
                  },
                ],
              }
            : t
        ),
      };

    case "UPDATE_PARAMETER":
      return {
        ...state,
        tools: state.tools.map((t) =>
          t.id === action.toolId
            ? {
                ...t,
                parameters: t.parameters.map((p) =>
                  p.id === action.paramId ? { ...p, ...action.payload } : p
                ),
              }
            : t
        ),
      };

    case "REMOVE_PARAMETER":
      return {
        ...state,
        tools: state.tools.map((t) =>
          t.id === action.toolId
            ? {
                ...t,
                parameters: t.parameters.filter((p) => p.id !== action.paramId),
              }
            : t
        ),
      };

    case "ADD_RESOURCE":
      return {
        ...state,
        resources: [
          ...state.resources,
          {
            id: uid(),
            name: "",
            uriTemplate: "",
            description: "",
          },
        ],
      };

    case "UPDATE_RESOURCE":
      return {
        ...state,
        resources: state.resources.map((r) =>
          r.id === action.id ? { ...r, ...action.payload } : r
        ),
      };

    case "REMOVE_RESOURCE":
      return {
        ...state,
        resources: state.resources.filter((r) => r.id !== action.id),
      };

    case "LOAD_TEMPLATE":
      return structuredClone(action.payload);

    case "RESET":
      return structuredClone(initialState);

    default:
      return state;
  }
}
