/**
 * Bundle validation helpers for Temporal workflow bundles.
 */
import type { ValidationResult, WorkflowBundle } from './types';
/**
 * Options for detailed bundle validation.
 */
export interface ValidateBundleOptions {
    /**
     * Expected Worker SDK version.
     */
    workerVersion?: string;
    /**
     * Expected SDK version (alias for workerVersion).
     */
    expectedSdkVersion?: string;
    /**
     * Minimum required bundler version.
     */
    minBundlerVersion?: string;
    /**
     * Whether to validate bundle structure.
     * Default: true
     */
    validateStructure?: boolean;
    /**
     * Whether to treat version mismatches as errors vs warnings.
     * Default: false (warnings only)
     */
    strictVersionCheck?: boolean;
}
/**
 * Enhanced validation result with separate errors and warnings.
 */
export interface EnhancedValidationResult {
    /**
     * Whether the bundle is valid.
     */
    valid: boolean;
    /**
     * Errors that prevent the bundle from being used.
     */
    errors: string[];
    /**
     * Warnings that don't prevent usage but should be addressed.
     */
    warnings: string[];
    /**
     * Metadata extracted from the bundle.
     */
    metadata?: {
        sdkVersion?: string | undefined;
        bundlerVersion?: string | undefined;
        createdAt?: string | undefined;
        mode?: string | undefined;
    } | undefined;
}
/**
 * Validate that a bundle can be used with a given Worker.
 *
 * Checks:
 * - Bundle has metadata
 * - SDK version matches (if metadata present)
 * - Bundle structure is correct
 */
export declare function validateBundle(bundle: WorkflowBundle, context?: {
    workerVersion?: string;
}): ValidationResult;
/**
 * Perform detailed validation of a workflow bundle.
 *
 * This is an enhanced version of validateBundle that provides:
 * - Separate errors and warnings arrays
 * - Bundler version validation
 * - Optional strict mode for version checking
 * - Extracted metadata for inspection
 *
 * @example
 * ```typescript
 * import { validateBundleDetailed, loadBundle } from 'bundle-temporal-workflow';
 *
 * const { bundle } = await loadBundle({ path: './bundle.js' });
 *
 * const result = validateBundleDetailed(bundle, {
 *   expectedSdkVersion: '1.14.0',
 *   strictVersionCheck: true,
 * });
 *
 * if (!result.valid) {
 *   console.error('Bundle validation failed:', result.errors);
 *   process.exit(1);
 * }
 *
 * if (result.warnings.length > 0) {
 *   console.warn('Bundle warnings:', result.warnings);
 * }
 * ```
 */
export declare function validateBundleDetailed(bundle: WorkflowBundle, options?: ValidateBundleOptions): EnhancedValidationResult;
/**
 * Validate the structure of a bundle's code.
 *
 * Checks that the bundle has the expected global exports:
 * - globalThis.__TEMPORAL__
 * - globalThis.__webpack_module_cache__
 */
export declare function validateBundleStructure(code: string): ValidationResult;
/**
 * Get the Temporal SDK version from the installed package.
 * Result is cached after first call.
 */
export declare function getTemporalSdkVersion(): string | undefined;
/**
 * Get the installed `@temporalio/worker` version, falling back to the
 * `@temporalio/workflow` version when the worker package can't be resolved.
 *
 * The Worker compares a bundle's SDK version annotation against its own
 * package version, so this is the version the annotation must carry.
 * Result is cached after first call.
 */
export declare function getTemporalWorkerVersion(): string | undefined;
/**
 * Get the bundler version.
 * Result is cached after first call.
 */
export declare function getBundlerVersion(): string;
