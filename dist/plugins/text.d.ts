/**
 * Text loader plugin for importing text files as strings.
 *
 * @example
 * ```typescript
 * import { textLoader } from 'build-temporal-workflow/plugins/text';
 *
 * const bundle = await bundleWorkflowCode({
 *   workflowsPath: './src/workflows.ts',
 *   buildOptions: {
 *     plugins: [textLoader()],
 *   },
 * });
 * ```
 *
 * @example
 * ```typescript
 * // Custom extensions
 * textLoader({ extensions: ['.txt', '.md', '.html'] })
 * ```
 *
 * @module
 */
import type * as esbuild from 'esbuild';
/**
 * Options for the text loader plugin.
 */
export interface TextLoaderOptions {
    /**
     * File extensions to handle.
     * @default ['.txt', '.md']
     */
    extensions?: string[];
}
/**
 * Default extensions for the text loader.
 */
export declare const DEFAULT_TEXT_EXTENSIONS: readonly [".txt", ".md"];
/**
 * Create an esbuild plugin that loads text files as strings.
 *
 * @example
 * ```typescript
 * // In workflow code:
 * import readme from './README.md';
 * import notes from './notes.txt';
 * // readme and notes are strings
 * ```
 */
export declare function textLoader(options?: TextLoaderOptions): esbuild.Plugin;
export default textLoader;
