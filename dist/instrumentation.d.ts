/**
 * Development-mode instrumentation for workflow debugging.
 *
 * Adds tracing and debugging hooks to workflow and activity calls
 * during development. Instrumentation is tree-shaken in production builds.
 */
import type * as esbuild from 'esbuild';
import type { InstrumentationOptions } from './types';
/**
 * Create an esbuild plugin that injects development instrumentation.
 *
 * In development mode, adds console.log tracing for:
 * - Workflow function entry/exit
 * - Activity proxy calls
 * - Signal and query handlers
 *
 * In production mode (when treeShakeInProduction is true), the
 * instrumentation code is removed entirely.
 *
 * @example
 * ```typescript
 * import { createInstrumentationPlugin } from 'bundle-temporal-workflow';
 *
 * const plugin = createInstrumentationPlugin({
 *   traceWorkflowCalls: true,
 *   traceActivityCalls: true,
 * });
 *
 * const bundle = await bundleWorkflowCode({
 *   workflowsPath: './src/workflows.ts',
 *   buildOptions: { plugins: [plugin] },
 * });
 * ```
 */
export declare function createInstrumentationPlugin(options?: InstrumentationOptions): esbuild.Plugin;
/**
 * Generate instrumentation wrapper code for a workflow function.
 */
export declare function generateWorkflowTracing(functionName: string): string;
/**
 * Generate instrumentation wrapper code for activity tracing.
 */
export declare function generateActivityTracing(): string;
