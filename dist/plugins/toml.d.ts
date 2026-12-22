/**
 * TOML loader plugin for importing TOML files as parsed objects.
 *
 * @example
 * ```typescript
 * import { tomlLoader } from 'build-temporal-workflow/plugins/toml';
 *
 * const bundle = await bundleWorkflowCode({
 *   workflowsPath: './src/workflows.ts',
 *   buildOptions: {
 *     plugins: [tomlLoader()],
 *   },
 * });
 * ```
 *
 * @example
 * ```typescript
 * // Custom extensions
 * tomlLoader({ extensions: ['.toml', '.tml'] })
 * ```
 *
 * @module
 */
import type * as esbuild from 'esbuild';
/**
 * Options for the TOML loader plugin.
 */
export interface TomlLoaderOptions {
    /**
     * File extensions to handle.
     * @default ['.toml']
     */
    extensions?: string[];
}
/**
 * Default extensions for the TOML loader.
 */
export declare const DEFAULT_TOML_EXTENSIONS: readonly [".toml"];
/**
 * Create an esbuild plugin that loads and parses TOML files.
 *
 * @example
 * ```typescript
 * // In workflow code:
 * import config from './config.toml';
 * // config is a parsed object
 * ```
 */
export declare function tomlLoader(options?: TomlLoaderOptions): esbuild.Plugin;
export default tomlLoader;
