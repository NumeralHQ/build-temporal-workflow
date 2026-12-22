/**
 * Deterministic build verification.
 *
 * Verifies that repeated builds of the same source code produce identical
 * output, ensuring reproducible builds.
 */
import type { BundleOptions } from './types';
/**
 * Result of a determinism verification check.
 */
export interface DeterminismVerifyResult {
    /**
     * Whether the builds are deterministic.
     */
    deterministic: boolean;
    /**
     * Number of builds performed.
     */
    buildCount: number;
    /**
     * Hash of the first build.
     */
    referenceHash: string;
    /**
     * Hashes of all builds.
     */
    hashes: string[];
    /**
     * Differences found between builds (if any).
     */
    differences?: string[];
}
/**
 * Verify that a workflow bundle produces deterministic output.
 *
 * Builds the bundle multiple times and compares the output to ensure
 * reproducibility. This is important for CI/CD pipelines where builds
 * should be identical regardless of build host.
 *
 * @example
 * ```typescript
 * import { verifyDeterministicBuild } from 'bundle-temporal-workflow';
 *
 * const result = await verifyDeterministicBuild(
 *   { workflowsPath: './src/workflows.ts' },
 *   3, // Build 3 times
 * );
 *
 * if (!result.deterministic) {
 *   console.error('Non-deterministic build detected!');
 *   console.error('Differences:', result.differences);
 * }
 * ```
 */
export declare function verifyDeterministicBuild(options: BundleOptions, buildCount?: number): Promise<DeterminismVerifyResult>;
