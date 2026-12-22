/**
 * Plugin composition helpers and priority system.
 *
 * Utilities for composing, ordering, and managing bundler plugins.
 */
import type { BunPlugin } from 'bun';
import type * as esbuild from 'esbuild';
import type { BundlerPlugin, ExtendedBundlerPlugin } from './types';
/**
 * Result of composing plugins from multiple sources.
 */
export interface ComposedPlugins {
    esbuild: esbuild.Plugin[];
    bun: BunPlugin[];
}
/**
 * Compose esbuild and Bun plugins from mixed arrays.
 *
 * Separates plugins by type and returns them organized for use
 * with either bundler backend.
 *
 * @example
 * ```typescript
 * import { composePlugins } from 'bundle-temporal-workflow';
 *
 * const composed = composePlugins(
 *   [myEsbuildPlugin1, myEsbuildPlugin2],
 *   [myBunPlugin],
 * );
 *
 * // Use with esbuild
 * esbuild.build({ plugins: composed.esbuild });
 *
 * // Use with Bun
 * Bun.build({ plugins: composed.bun });
 * ```
 */
export declare function composePlugins(esbuildPlugins?: esbuild.Plugin[], bunPlugins?: BunPlugin[]): ComposedPlugins;
/**
 * Sort bundler plugins by priority (lower values run first).
 *
 * Plugins without a priority are assigned a default of 100.
 *
 * @example
 * ```typescript
 * import { sortPluginsByPriority } from 'bundle-temporal-workflow';
 *
 * const sorted = sortPluginsByPriority([
 *   { name: 'last', priority: 200 },
 *   { name: 'first', priority: 10 },
 *   { name: 'middle' }, // default priority: 100
 * ]);
 * // Result: [first(10), middle(100), last(200)]
 * ```
 */
export declare function sortPluginsByPriority(plugins: ExtendedBundlerPlugin[]): ExtendedBundlerPlugin[];
/**
 * Merge multiple plugin arrays, deduplicating by name.
 *
 * When plugins share the same name, the later occurrence wins.
 */
export declare function mergePlugins(...pluginArrays: BundlerPlugin[][]): BundlerPlugin[];
/**
 * Create a simple bundler plugin from a configuration function.
 *
 * @example
 * ```typescript
 * import { createPlugin } from 'bundle-temporal-workflow';
 *
 * const myPlugin = createPlugin('my-plugin', (options) => ({
 *   ...options,
 *   mode: 'production',
 * }));
 * ```
 */
export declare function createPlugin(name: string, configureBundler?: BundlerPlugin['configureBundler'], priority?: number): ExtendedBundlerPlugin;
/**
 * Create a plugin that adds esbuild plugins to the build.
 */
export declare function createEsbuildPluginAdapter(name: string, esbuildPlugin: esbuild.Plugin, priority?: number): ExtendedBundlerPlugin;
