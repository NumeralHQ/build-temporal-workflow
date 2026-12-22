/**
 * TypeScript path alias support for workflow bundling.
 *
 * Parses tsconfig.json paths configuration and creates an esbuild plugin
 * that resolves import aliases like `@/utils` to their actual paths.
 *
 * @module
 */
import type * as esbuild from 'esbuild';
/**
 * Parsed tsconfig paths configuration.
 */
export interface TsconfigPaths {
    /**
     * Base URL for resolving non-relative imports.
     */
    baseUrl?: string;
    /**
     * Path mappings from tsconfig.json compilerOptions.paths.
     * Keys are patterns like "@/*", values are arrays of replacement patterns.
     */
    paths?: Record<string, string[]>;
}
/**
 * Options for the tsconfig paths plugin.
 */
export interface TsconfigPathsPluginOptions {
    /**
     * Path to tsconfig.json file.
     * If not provided, will search for tsconfig.json near the workflowsPath.
     */
    tsconfigPath?: string;
    /**
     * Base directory for resolving paths.
     * Defaults to the directory containing tsconfig.json.
     */
    baseDir?: string;
}
/**
 * Find tsconfig.json by searching the given directory and up to 5 parent directories.
 *
 * @param startPath - Starting path (file or directory) to search from
 * @returns Path to tsconfig.json if found, undefined otherwise
 */
export declare function findTsconfig(startPath: string): string | undefined;
/**
 * Parse tsconfig.json and extract paths configuration.
 *
 * Handles:
 * - Direct tsconfig.json files
 * - The "extends" field for inheritance
 * - Comments in JSONC format
 *
 * @param tsconfigPath - Path to tsconfig.json
 * @returns Parsed paths configuration
 */
export declare function parseTsconfigPaths(tsconfigPath: string): TsconfigPaths;
/**
 * Resolve an import path using tsconfig paths configuration.
 *
 * @param importPath - The import path to resolve (e.g., "@/utils/helper")
 * @param paths - The tsconfig paths configuration
 * @param baseUrl - The base URL for resolution
 * @returns Array of possible resolved paths, or empty array if no match
 */
export declare function resolvePathAlias(importPath: string, paths: Record<string, string[]>, baseUrl: string): string[];
/**
 * Create an esbuild plugin that resolves TypeScript path aliases.
 *
 * The plugin reads tsconfig.json paths configuration and resolves
 * imports like `@/utils` to their actual paths.
 *
 * @example
 * ```typescript
 * import { createTsconfigPathsPlugin } from 'build-temporal-workflow';
 *
 * const plugin = createTsconfigPathsPlugin({
 *   tsconfigPath: './tsconfig.json',
 * });
 *
 * await bundleWorkflowCode({
 *   workflowsPath: './src/workflows.ts',
 *   buildOptions: {
 *     plugins: [plugin],
 *   },
 * });
 * ```
 */
export declare function createTsconfigPathsPlugin(options?: TsconfigPathsPluginOptions): esbuild.Plugin;
export default createTsconfigPathsPlugin;
