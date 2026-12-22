/**
 * Helpers for loading and caching workflow bundles.
 *
 * These utilities simplify Worker integration with pre-built bundles
 * and provide caching for faster test execution.
 */
import type { BundleOptions, WorkflowBundle } from './types';
/**
 * Options for loading a pre-built bundle.
 */
export interface LoadBundleOptions {
    /**
     * Path to the bundle file (.js).
     */
    path: string;
    /**
     * Path to source map file (.js.map). Optional.
     * If not provided, looks for {path}.map
     */
    sourceMapPath?: string;
    /**
     * Whether to validate the bundle structure.
     * Default: true
     */
    validate?: boolean;
    /**
     * Expected SDK version for validation.
     * If provided, warns if bundle was built with different version.
     */
    expectedSdkVersion?: string;
}
/**
 * Result of loading a bundle, including validation info.
 */
export interface LoadBundleResult {
    /**
     * The loaded bundle.
     */
    bundle: WorkflowBundle;
    /**
     * Validation warnings (if any).
     */
    warnings?: string[] | undefined;
    /**
     * Path the bundle was loaded from.
     */
    path: string;
}
/**
 * Load a pre-built workflow bundle from disk.
 *
 * Use this when you've pre-built your bundle (e.g., in CI) and want to
 * load it at worker startup time without rebuilding.
 *
 * @example
 * ```typescript
 * import { loadBundle } from 'bundle-temporal-workflow';
 *
 * const { bundle, warnings } = await loadBundle({
 *   path: './dist/workflow-bundle.js',
 *   expectedSdkVersion: '1.14.0',
 * });
 *
 * if (warnings?.length) {
 *   console.warn('Bundle warnings:', warnings);
 * }
 *
 * const worker = await Worker.create({
 *   workflowBundle: bundle,
 *   taskQueue: 'my-queue',
 * });
 * ```
 */
export declare function loadBundle(options: LoadBundleOptions): LoadBundleResult;
/**
 * Options for getCachedBundle.
 */
export interface GetCachedBundleOptions extends BundleOptions {
    /**
     * Force rebuild even if cache is valid.
     * Default: false
     */
    forceRebuild?: boolean;
    /**
     * Use content-based hashing for cache invalidation.
     * More reliable than mtime-based hashing but slightly slower.
     * Recommended for CI environments where mtime may not be reliable.
     * Default: false
     */
    useContentHash?: boolean;
}
/**
 * Get a workflow bundle, using cache when possible.
 *
 * This is particularly useful in test suites where the same workflow bundle
 * is needed for multiple tests. Without caching, each test would pay the
 * 2.5-3 second bundling cost.
 *
 * The cache is invalidated when:
 * - The workflow file's mtime changes
 * - Bundle options change
 * - forceRebuild is set to true
 *
 * @example
 * ```typescript
 * import { getCachedBundle } from 'bundle-temporal-workflow';
 *
 * describe('My Workflow Tests', () => {
 *   let bundle: WorkflowBundle;
 *
 *   beforeAll(async () => {
 *     // First call builds the bundle
 *     bundle = await getCachedBundle({
 *       workflowsPath: require.resolve('./workflows'),
 *     });
 *   });
 *
 *   it('test 1', async () => {
 *     const worker = await Worker.create({
 *       workflowBundle: bundle,
 *       taskQueue: 'test-queue-1',
 *     });
 *     // ...
 *   });
 *
 *   it('test 2', async () => {
 *     const worker = await Worker.create({
 *       workflowBundle: bundle, // Same bundle, no rebuild
 *       taskQueue: 'test-queue-2',
 *     });
 *     // ...
 *   });
 * });
 * ```
 *
 * For multiple test files sharing the same bundle:
 *
 * @example
 * ```typescript
 * // test/helpers/bundle.ts
 * import { getCachedBundle } from 'bundle-temporal-workflow';
 *
 * export async function getTestBundle() {
 *   return getCachedBundle({
 *     workflowsPath: require.resolve('../workflows'),
 *   });
 * }
 *
 * // test/workflow-a.test.ts
 * import { getTestBundle } from './helpers/bundle';
 *
 * const bundle = await getTestBundle(); // Builds on first test file
 *
 * // test/workflow-b.test.ts
 * import { getTestBundle } from './helpers/bundle';
 *
 * const bundle = await getTestBundle(); // Uses cache from first file
 * ```
 */
export declare function getCachedBundle(options: GetCachedBundleOptions): Promise<WorkflowBundle>;
/**
 * Clear the bundle cache.
 *
 * Useful for testing or when you want to force a fresh build.
 */
export declare function clearBundleCache(): void;
/**
 * Get cache statistics.
 */
export declare function getBundleCacheStats(): {
    size: number;
    entries: Array<{
        key: string;
        age: number;
        hash: string;
    }>;
};
/**
 * Preload bundles into the cache.
 *
 * Useful for warming up the cache before running tests.
 *
 * @example
 * ```typescript
 * import { preloadBundles } from 'bundle-temporal-workflow';
 *
 * // In test setup
 * await preloadBundles([
 *   { workflowsPath: './src/workflows/order.ts' },
 *   { workflowsPath: './src/workflows/user.ts' },
 *   { workflowsPath: './src/workflows/notification.ts' },
 * ]);
 * ```
 */
export declare function preloadBundles(optionsList: BundleOptions[]): Promise<WorkflowBundle[]>;
