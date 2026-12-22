/**
 * SDK version compatibility matrix.
 *
 * Checks compatibility between the bundler version, the SDK version
 * used during bundling, and the SDK version of the worker at runtime.
 */
import type { SdkCompatibility } from './types';
/**
 * Check SDK version compatibility.
 *
 * @example
 * ```typescript
 * import { checkSdkCompatibility } from 'bundle-temporal-workflow';
 *
 * const compat = checkSdkCompatibility('1.14.0');
 *
 * if (!compat.compatible) {
 *   console.warn('Compatibility issues:');
 *   for (const warning of compat.warnings) {
 *     console.warn(`  - ${warning}`);
 *   }
 * }
 * ```
 */
export declare function checkSdkCompatibility(workerSdkVersion?: string): SdkCompatibility;
/**
 * Get detailed compatibility information as a formatted string.
 */
export declare function formatCompatibilityInfo(compat: SdkCompatibility): string;
