/**
 * Dependency chain analysis using esbuild's metafile.
 *
 * Provides utilities to find the shortest path from the entrypoint
 * to a problematic module, enabling better error messages.
 */
import type * as esbuild from 'esbuild';
/**
 * Build a dependency graph from esbuild's metafile.
 *
 * Returns a map where keys are module paths and values are arrays
 * of modules that import that module (reverse edges for BFS from target).
 */
export declare function buildDependencyGraph(metafile: esbuild.Metafile): Map<string, string[]>;
/**
 * Find the entrypoint in the metafile.
 *
 * The entrypoint is typically the module with no importers,
 * or explicitly marked as an entry point.
 */
export declare function findEntrypoint(metafile: esbuild.Metafile): string | undefined;
/**
 * Find the shortest dependency chain from entrypoint to a target module.
 *
 * Uses BFS to find the shortest path. Returns the chain as an array
 * of module paths from entrypoint to target.
 *
 * @param metafile - esbuild's metafile output
 * @param targetModule - The module to find (can be a partial match)
 * @returns Array of module paths, or undefined if no path found
 */
export declare function findDependencyChain(metafile: esbuild.Metafile, targetModule: string): string[] | undefined;
/**
 * Find dependency chains for multiple target modules.
 *
 * @param metafile - esbuild's metafile output
 * @param targetModules - Map of module name -> importer path
 * @returns Map of module name -> dependency chain (or undefined if not found)
 */
export declare function findAllDependencyChains(metafile: esbuild.Metafile, targetModules: Map<string, string>): Map<string, string[] | undefined>;
/**
 * Format a dependency chain for display.
 *
 * Simplifies paths for readability:
 * - Removes common prefixes
 * - Shortens node_modules paths
 * - Adds arrows between steps
 */
export declare function formatDependencyChain(chain: string[]): string[];
/**
 * Get a human-readable summary of the dependency chain.
 */
export declare function summarizeDependencyChain(chain: string[]): string;
