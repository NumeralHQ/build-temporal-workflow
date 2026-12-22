/**
 * Activity code bundler.
 *
 * Bundles activity implementations using the same infrastructure as workflow
 * bundling, but with different constraints — activities can use non-deterministic
 * code, network calls, file system access, etc.
 */
import type { ActivityBundle, ActivityBundleOptions } from './types';
/**
 * Bundle activity code for deployment alongside workflow bundles.
 *
 * Unlike workflow bundles, activity bundles:
 * - Can use any Node.js module (no determinism restrictions)
 * - Support ESM output format
 * - Allow minification and tree-shaking
 * - Can externalize dependencies
 *
 * @example
 * ```typescript
 * import { bundleActivityCode } from 'bundle-temporal-workflow';
 *
 * const activityBundle = await bundleActivityCode({
 *   activitiesPath: './src/activities.ts',
 *   format: 'esm',
 *   external: ['pg', 'redis'],
 * });
 *
 * console.log('Activities:', activityBundle.activityNames);
 * ```
 */
export declare function bundleActivityCode(options: ActivityBundleOptions): Promise<ActivityBundle>;
