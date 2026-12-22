/**
 * Deep content hashing for all bundle input files.
 *
 * Computes a composite hash of all source files that contribute to a bundle,
 * not just the entrypoint. This provides reliable cache invalidation even when
 * transitive dependencies change.
 */
import type { ContentHashOptions } from './types';
/**
 * Compute a composite hash of all source files under a given path.
 *
 * The hash is computed by:
 * 1. Recursively finding all source files matching the configured extensions
 * 2. Sorting file paths for determinism
 * 3. Hashing each file's content and combining into a single hash
 *
 * @param workflowsPath - Path to the workflow file or directory
 * @param options - Hashing configuration
 * @returns Hex-encoded hash string
 */
export declare function computeBundleContentHash(workflowsPath: string, options?: ContentHashOptions): string;
/**
 * Compute a quick hash of a single file's content.
 */
export declare function hashFileContent(filePath: string): string;
