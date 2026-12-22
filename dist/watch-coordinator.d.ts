/**
 * Coordinated watch mode for workflow and activity bundles.
 *
 * Watches multiple workflow and activity source files simultaneously,
 * debouncing rebuilds and coordinating callbacks.
 */
import type { WatchCoordinatorOptions } from './types';
/**
 * Result of starting coordinated watch mode.
 */
export interface CoordinatedWatchHandle {
    /**
     * Stop all watchers.
     */
    stop(): Promise<void>;
    /**
     * Whether any watcher is running.
     */
    readonly running: boolean;
}
/**
 * Start coordinated watch mode for multiple workflow queues.
 *
 * Watches all configured workflow (and activity) paths and invokes the
 * onChange callback when any source file changes.
 *
 * @example
 * ```typescript
 * import { watchTemporalCode } from 'bundle-temporal-workflow';
 *
 * const handle = watchTemporalCode({
 *   queues: [
 *     { name: 'orders', workflowsPath: './src/workflows/orders.ts' },
 *     { name: 'users', workflowsPath: './src/workflows/users.ts' },
 *   ],
 *   debounce: 200,
 *   onChange: (queueName, type, bundle, error) => {
 *     if (error) {
 *       console.error(`${queueName} ${type} build failed:`, error);
 *     } else {
 *       console.log(`${queueName} ${type} rebuilt`);
 *     }
 *   },
 * });
 *
 * // Later: stop watching
 * await handle.stop();
 * ```
 */
export declare function watchTemporalCode(options: WatchCoordinatorOptions): CoordinatedWatchHandle;
