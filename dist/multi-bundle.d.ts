/**
 * Multi-queue workflow bundling.
 *
 * Bundles multiple workflow entry points across different task queues,
 * sharing tsconfig, plugins, and build context for efficiency.
 */
import { WorkflowCodeBundler } from './bundler';
import type { MultiBundleOptions, WorkflowBundle } from './types';
/**
 * Bundle workflows for multiple task queues, sharing configuration.
 *
 * This is more efficient than calling bundleWorkflowCode() multiple times
 * because it shares the tsconfig resolution, plugin initialization, and
 * other setup work across builds.
 *
 * @example
 * ```typescript
 * const results = await bundleMultipleWorkflows({
 *   queues: [
 *     { name: 'orders', workflowsPath: './src/workflows/orders.ts' },
 *     { name: 'users', workflowsPath: './src/workflows/users.ts' },
 *     { name: 'notifications', workflowsPath: './src/workflows/notifications.ts' },
 *   ],
 *   shared: {
 *     tsconfigPath: './tsconfig.json',
 *     mode: 'production',
 *   },
 * });
 *
 * for (const [name, bundle] of results) {
 *   console.log(`${name}: ${bundle.code.length} bytes`);
 * }
 * ```
 */
export declare function bundleMultipleWorkflows(options: MultiBundleOptions): Promise<Map<string, WorkflowBundle>>;
/**
 * Create bundler instances for multiple queues that share configuration.
 *
 * Returns a map of queue name to WorkflowCodeBundler instances that can be
 * used for creating build contexts or watch mode.
 */
export declare function createMultiBundlers(options: MultiBundleOptions): Map<string, WorkflowCodeBundler>;
