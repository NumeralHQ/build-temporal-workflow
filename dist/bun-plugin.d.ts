/**
 * Bun plugin for bundling Temporal workflow code.
 *
 * @example
 * ```ts
 * // bunfig.toml or preload script
 * import { temporalWorkflow } from 'build-temporal-workflow/bun';
 * Bun.plugin(temporalWorkflow());
 *
 * // app code
 * import bundle from './workflows?workflow';
 * const worker = await Worker.create({ workflowBundle: bundle, taskQueue: 'q' });
 * ```
 *
 * @example
 * ```ts
 * // Using with Bun.build
 * import { temporalWorkflow } from 'build-temporal-workflow/bun';
 *
 * await Bun.build({
 *   entrypoints: ['./src/index.ts'],
 *   plugins: [temporalWorkflow()],
 * });
 * ```
 *
 * @module
 */
import type { BundleOptions } from './types';
export interface TemporalWorkflowPluginOptions {
    /** Query param identifier. Default: 'workflow' */
    identifier?: string;
    /** Forwarded to bundleWorkflowCode (minus workflowsPath) */
    bundleOptions?: Omit<BundleOptions, 'workflowsPath'>;
}
/**
 * Create a Bun plugin for bundling Temporal workflow code.
 *
 * The plugin intercepts imports with the `?workflow` query parameter
 * (or custom identifier) and bundles the workflow code at build time.
 *
 * @example
 * ```ts
 * // Register as a runtime plugin
 * import { temporalWorkflow } from 'build-temporal-workflow/bun';
 * Bun.plugin(temporalWorkflow());
 *
 * // Then import workflows
 * import bundle from './workflows?workflow';
 * ```
 *
 * @example
 * ```ts
 * // Use with Bun.build
 * await Bun.build({
 *   entrypoints: ['./src/worker.ts'],
 *   plugins: [temporalWorkflow()],
 * });
 * ```
 */
export declare function temporalWorkflow(options?: TemporalWorkflowPluginOptions): import('bun').BunPlugin;
export default temporalWorkflow;
