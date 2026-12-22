/**
 * Markdown loader plugin for importing markdown files as strings.
 *
 * @example
 * ```typescript
 * import { markdownLoader } from 'build-temporal-workflow/plugins/markdown';
 *
 * const bundle = await bundleWorkflowCode({
 *   workflowsPath: './src/workflows.ts',
 *   buildOptions: {
 *     plugins: [markdownLoader()],
 *   },
 * });
 * ```
 *
 * @example
 * ```typescript
 * // Custom extensions
 * markdownLoader({ extensions: ['.md', '.mdx', '.markdown'] })
 * ```
 *
 * @module
 */
import type * as esbuild from 'esbuild';
/**
 * Options for the markdown loader plugin.
 */
export interface MarkdownLoaderOptions {
    /**
     * File extensions to handle.
     * @default ['.md']
     */
    extensions?: string[];
}
/**
 * Default extensions for the markdown loader.
 */
export declare const DEFAULT_MARKDOWN_EXTENSIONS: readonly [".md"];
/**
 * Create an esbuild plugin that loads markdown files as strings.
 *
 * @example
 * ```typescript
 * // In workflow code:
 * import readme from './README.md';
 * // readme is a string containing the markdown content
 * ```
 */
export declare function markdownLoader(options?: MarkdownLoaderOptions): esbuild.Plugin;
export default markdownLoader;
