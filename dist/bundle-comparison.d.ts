/**
 * Bundle comparison for tracking size changes between builds.
 *
 * Compares two workflow bundles to identify what changed, what was added
 * or removed, and the overall size delta.
 */
import type { BundleComparison, WorkflowBundle } from './types';
/**
 * Compare two workflow bundles to identify size changes.
 *
 * @example
 * ```typescript
 * import { compareBundle } from 'bundle-temporal-workflow';
 *
 * const comparison = compareBundle(previousBundle, currentBundle);
 *
 * console.log(`Size change: ${comparison.delta > 0 ? '+' : ''}${comparison.delta} bytes`);
 * console.log(`Change: ${comparison.deltaPercentage.toFixed(1)}%`);
 *
 * if (comparison.added.length > 0) {
 *   console.log('New modules:', comparison.added.map(m => m.path));
 * }
 * ```
 */
export declare function compareBundle(prev: WorkflowBundle, current: WorkflowBundle): BundleComparison;
/**
 * Format a bundle comparison as a human-readable report.
 */
export declare function formatComparison(comparison: BundleComparison): string;
