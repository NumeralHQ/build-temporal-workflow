/**
 * Synthetic entrypoint generator for Temporal workflow bundles.
 *
 * Creates the entrypoint that:
 * 1. Loads the Temporal workflow API
 * 2. Calls overrideGlobals() for determinism
 * 3. Exports importWorkflows() and importInterceptors() functions
 */
export interface EntrypointOptions {
    /**
     * Path to the user's workflow module
     */
    workflowsPath: string;
    /**
     * Paths to interceptor modules
     */
    workflowInterceptorModules: string[];
    /**
     * Path to custom payload converter module
     */
    payloadConverterPath?: string | undefined;
    /**
     * Path to custom failure converter module
     */
    failureConverterPath?: string | undefined;
}
/**
 * Generate the synthetic entrypoint code for the workflow bundle.
 *
 * The entrypoint:
 * - Loads @temporalio/workflow/lib/worker-interface
 * - Calls overrideGlobals() to install deterministic replacements
 * - Exports api, importWorkflows(), and importInterceptors()
 * - Stabilizes workflow function names to survive minification
 *
 * User code is NOT executed at bundle time - only when Worker calls the import functions.
 */
export declare function generateEntrypoint(options: EntrypointOptions): string;
/**
 * Generate a hash of the entrypoint content for cache invalidation.
 */
export declare function hashEntrypoint(options: EntrypointOptions): string;
