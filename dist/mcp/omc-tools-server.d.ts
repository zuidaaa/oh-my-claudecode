/**
 * OMC Tools Server - In-process MCP server for custom tools
 *
 * Exposes 18 custom tools (12 LSP, 2 AST, 1 python_repl, 3 skills) as an in-process MCP
 * server in the Claude Agent SDK's `{ type: "sdk", name, instance }` shape for local Node.js
 * Agent SDK integrations. This is not a VS Code extension host or CI runner by itself.
 */
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
export { DISABLE_TOOLS_GROUP_MAP, parseDisabledGroups } from "./disable-tools.js";
export declare const omcToolsServer: {
    type: "sdk";
    name: string;
    instance: McpServer;
};
/**
 * Tool names in MCP format for allowedTools configuration.
 * Only includes tools that are enabled (not disabled via OMC_DISABLE_TOOLS).
 */
export declare const omcToolNames: string[];
interface ToolNameFilterOptions {
    includeLsp?: boolean;
    includeAst?: boolean;
    includePython?: boolean;
    includeSkills?: boolean;
    includeState?: boolean;
    includeNotepad?: boolean;
    includeMemory?: boolean;
    includeTrace?: boolean;
    includeInterop?: boolean;
    includeSharedMemory?: boolean;
    includeDeepinit?: boolean;
    includeWiki?: boolean;
}
/**
 * Get tool names filtered by category.
 * Uses category metadata instead of string heuristics.
 */
export declare function getOmcToolNames(options?: ToolNameFilterOptions): string[];
/**
 * Test-only helper for deterministic category-filter verification independent of env startup state.
 */
export declare function _getAllToolNamesForTests(options?: ToolNameFilterOptions): string[];
//# sourceMappingURL=omc-tools-server.d.ts.map