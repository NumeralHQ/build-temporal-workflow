/**
 * esbuild output shim for Temporal workflow bundles.
 *
 * esbuild produces CJS output with its own module cache. We apply a minimal
 * transformation to:
 * 1. Annotate the bundle with the Temporal SDK version it was built against
 * 2. Route every module through globalThis.__webpack_module_cache__, so the
 *    Worker can give each workflow execution fresh module state
 * 3. Expose the bundle exports as globalThis.__TEMPORAL__
 *
 * Every line the shim adds above the esbuild output shifts the generated code
 * down, so source maps are offset by the same number of lines.
 */
/**
 * Options for the shim.
 */
export interface ShimOptions {
    /**
     * The `@temporalio/worker` version the bundle is built for.
     *
     * Recent Workers refuse a bundle whose first line is not
     * `/* @temporalio/workflow-bundle {"sdkVersion":"…"} *\/` with their own
     * version. When omitted, no annotation is written.
     */
    sdkVersion?: string | undefined;
}
/**
 * Build the SDK version annotation the Temporal Worker expects on line one.
 * Matches `makeWorkflowBundleVersionAnnotation` in `@temporalio/worker`.
 */
export declare function makeWorkflowBundleVersionAnnotation(sdkVersion: string): string;
/**
 * Number of lines the shim inserts above the esbuild output.
 */
export declare function getShimLineOffset(options?: ShimOptions): number;
/**
 * Apply the shim to esbuild output.
 *
 * The shim:
 * - Writes the SDK version annotation on line one (when `sdkVersion` is set)
 * - Wraps the bundle in an IIFE
 * - Initializes the shared global module cache
 * - Exposes exports as globalThis.__TEMPORAL__
 * - Shifts an inline source map so it still points at the original code
 *
 * @param code - The raw esbuild output
 * @param options - Shim options
 * @returns The shimmed bundle code
 */
export declare function shimEsbuildOutput(code: string, options?: ShimOptions): string;
/**
 * Shift an external source map to match the shimmed bundle.
 *
 * @param sourceMapText - The source map JSON esbuild produced
 * @param options - The same options passed to `shimEsbuildOutput`
 * @returns The adjusted source map JSON
 */
export declare function shimSourceMap(sourceMapText: string, options?: ShimOptions): string;
/**
 * The `file` written into source maps that don't name one. The Worker resolves
 * `sourceMap.file` when a bundle is passed as `{ code }`, and fails if it's
 * missing. esbuild leaves it out; Webpack writes it.
 */
export declare const DEFAULT_SOURCE_MAP_FILE = "workflow-bundle.js";
/**
 * Prepend `lineOffset` empty generated lines to a source map's mappings, and
 * set `file` when it's missing. In the VLQ mappings string, each `;` starts a
 * new generated line.
 */
export declare function adjustSourceMap(sourceMapText: string, lineOffset: number): string;
/**
 * Validate that the shimmed output has the expected structure.
 */
export declare function validateShimmedOutput(code: string): {
    valid: boolean;
    error?: string;
};
