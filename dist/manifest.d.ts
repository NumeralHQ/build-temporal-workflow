/**
 * Workflow manifest generation.
 *
 * Generates a manifest of workflow exports that provides stable names
 * and metadata for debugging and validation.
 */
import type { WorkflowManifest } from './types';
/**
 * Options for manifest generation.
 */
export interface GenerateManifestOptions {
    /**
     * Path to the workflows source file or directory.
     */
    workflowsPath: string;
    /**
     * The generated bundle code.
     */
    bundleCode: string;
    /**
     * Whether to include source hashes for each workflow.
     * Default: true
     */
    includeSourceHashes?: boolean;
}
/**
 * Generate a workflow manifest from the bundle and source.
 *
 * The manifest contains:
 * - Stable workflow names (export names from the source)
 * - Source hashes for change detection
 * - Metadata for debugging
 *
 * @example
 * ```typescript
 * const bundle = await bundleWorkflowCode({ workflowsPath: './workflows.ts' });
 * const manifest = generateManifest({
 *   workflowsPath: './workflows.ts',
 *   bundleCode: bundle.code,
 * });
 *
 * console.log('Workflows:', manifest.workflows.map(w => w.name));
 * ```
 */
export declare function generateManifest(options: GenerateManifestOptions): WorkflowManifest;
/**
 * Serialize a manifest to JSON.
 */
export declare function serializeManifest(manifest: WorkflowManifest): string;
/**
 * Parse a manifest from JSON.
 */
export declare function parseManifest(json: string): WorkflowManifest;
/**
 * Compare two manifests to detect changes.
 */
export declare function compareManifests(oldManifest: WorkflowManifest, newManifest: WorkflowManifest): ManifestDiff;
/**
 * Difference between two manifests.
 */
export interface ManifestDiff {
    /**
     * Whether the bundle code changed.
     */
    bundleChanged: boolean;
    /**
     * Workflows that were added.
     */
    workflowsAdded: string[];
    /**
     * Workflows that were removed.
     */
    workflowsRemoved: string[];
    /**
     * Workflows whose source hash changed.
     */
    workflowsModified: string[];
}
