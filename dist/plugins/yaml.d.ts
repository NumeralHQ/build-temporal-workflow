/**
 * YAML loader plugin for importing YAML files as parsed objects.
 *
 * @example
 * ```typescript
 * import { yamlLoader } from 'build-temporal-workflow/plugins/yaml';
 *
 * const bundle = await bundleWorkflowCode({
 *   workflowsPath: './src/workflows.ts',
 *   buildOptions: {
 *     plugins: [yamlLoader()],
 *   },
 * });
 * ```
 *
 * @example
 * ```typescript
 * // Custom extensions
 * yamlLoader({ extensions: ['.yaml', '.yml', '.eyaml'] })
 * ```
 *
 * @module
 */
import type * as esbuild from 'esbuild';
/**
 * Options for the YAML loader plugin.
 */
export interface YamlLoaderOptions {
    /**
     * File extensions to handle.
     * @default ['.yaml', '.yml']
     */
    extensions?: string[];
}
/**
 * Default extensions for the YAML loader.
 */
export declare const DEFAULT_YAML_EXTENSIONS: readonly [".yaml", ".yml"];
/**
 * Create an esbuild plugin that loads and parses YAML files.
 *
 * @example
 * ```typescript
 * // In workflow code:
 * import data from './data.yaml';
 * import config from './config.yml';
 * // data and config are parsed objects
 * ```
 */
export declare function yamlLoader(options?: YamlLoaderOptions): esbuild.Plugin;
export default yamlLoader;
