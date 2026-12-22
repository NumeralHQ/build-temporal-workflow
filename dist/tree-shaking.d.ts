/**
 * Selective export preservation for workflow bundles.
 *
 * Implements smart tree-shaking that preserves workflow function exports
 * while removing unused helper code, achieving smaller bundles without
 * breaking workflow discovery.
 */
import type * as esbuild from 'esbuild';
/**
 * Options for selective export preservation.
 */
export interface PreserveExportsOptions {
    /**
     * Pattern to match exports that should be preserved.
     * Default: all exported functions
     */
    exportPattern?: RegExp;
    /**
     * Specific export names to always preserve.
     */
    preserveNames?: string[];
    /**
     * Whether to preserve the default export.
     * Default: true
     */
    preserveDefault?: boolean;
}
/**
 * Create an esbuild plugin that selectively preserves workflow exports
 * while allowing tree-shaking of unused internal code.
 *
 * This plugin works by:
 * 1. Analyzing the entry point for exported workflow functions
 * 2. Adding sideEffects annotations to enable tree-shaking
 * 3. Preserving exports that match the configured pattern
 *
 * @example
 * ```typescript
 * import { createPreserveExportsPlugin } from 'bundle-temporal-workflow';
 *
 * const plugin = createPreserveExportsPlugin({
 *   exportPattern: /Workflow$/,
 *   preserveDefault: false,
 * });
 * ```
 */
export declare function createPreserveExportsPlugin(options?: PreserveExportsOptions): esbuild.Plugin;
/**
 * Analyze which exports are actually used by the Temporal runtime.
 *
 * Returns the list of exports that should be preserved for the bundle
 * to work correctly with the Temporal Worker.
 */
export declare function analyzeRequiredExports(code: string): string[];
