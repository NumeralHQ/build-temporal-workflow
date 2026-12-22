/**
 * Cross-runtime input support for Deno and Bun-flavored TypeScript.
 *
 * Handles:
 * - Input flavor detection (node, deno, bun, auto)
 * - Import map parsing (deno.json, import_map.json)
 * - npm: specifier translation
 * - URL import fetching and caching
 * - Runtime-specific API detection
 */
import type * as esbuild from 'esbuild';
import type { CrossRuntimeConfig, ImportMap, InputFlavor, UrlImportCache } from './types';
/**
 * Walk the workflows directory and up to 3 parent directories to find a deno.json or deno.jsonc.
 * Returns the resolved path if found, undefined otherwise.
 */
export declare function findDenoConfig(workflowsPath: string): string | undefined;
/**
 * Detect the input flavor based on config files and project structure.
 */
export declare function detectInputFlavor(workflowsPath: string): InputFlavor;
/**
 * Parse a deno.json or deno.jsonc config file.
 */
export declare function parseDenoConfig(configPath: string): {
    importMap?: ImportMap;
    importMapPath?: string;
    compilerOptions?: Record<string, unknown>;
};
/**
 * Parse an import map file.
 */
export declare function parseImportMap(importMapPath: string): ImportMap;
/**
 * Load the effective import map from config.
 */
export declare function loadImportMap(config: CrossRuntimeConfig, workflowsPath: string): ImportMap | undefined;
/**
 * Check if a specifier is an npm: specifier.
 */
export declare function isNpmSpecifier(specifier: string): boolean;
/**
 * Parse an npm: specifier into package name and version.
 *
 * Examples:
 * - npm:lodash -> { name: 'lodash', version: undefined }
 * - npm:lodash@4.17.21 -> { name: 'lodash', version: '4.17.21' }
 * - npm:@types/node@18 -> { name: '@types/node', version: '18' }
 * - npm:@temporalio/workflow -> { name: '@temporalio/workflow', version: undefined }
 */
export declare function parseNpmSpecifier(specifier: string): {
    name: string;
    version?: string;
    subpath?: string;
};
/**
 * Check if a specifier is a URL import.
 */
export declare function isUrlImport(specifier: string): boolean;
/**
 * Check if a URL is pinned (has a specific version).
 */
export declare function isUrlPinned(url: string): boolean;
/**
 * Generate a cache key for a URL.
 */
export declare function urlToCacheKey(url: string): string;
/**
 * Fetch and cache a URL import.
 */
export declare function fetchAndCacheUrl(url: string, cacheDir: string): Promise<UrlImportCache>;
/**
 * Check for forbidden runtime-specific APIs in source code.
 */
export declare function detectForbiddenRuntimeApis(source: string, flavor: InputFlavor): Array<{
    api: string;
    line?: number;
}>;
/**
 * Create an esbuild plugin for cross-runtime support.
 */
export declare function createCrossRuntimePlugin(config: CrossRuntimeConfig, workflowsPath: string): esbuild.Plugin;
/**
 * Get the effective cross-runtime configuration.
 */
export declare function resolveCrossRuntimeConfig(workflowsPath: string, inputFlavor?: InputFlavor, denoConfigPath?: string, importMapPath?: string): CrossRuntimeConfig;
