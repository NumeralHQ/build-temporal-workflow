/**
 * Main WorkflowCodeBundler class.
 *
 * Uses esbuild to bundle Temporal workflow code, replacing the Webpack-based
 * bundler in @temporalio/worker for faster builds.
 */
import * as esbuild from 'esbuild';
import type { BundleContext, BundleOptions, BundlerPlugin, InputFlavor, Logger, WatchOptions, WorkflowBundle } from './types';
/**
 * Console-based logger for development.
 */
export declare function createConsoleLogger(): Logger;
/**
 * WorkflowCodeBundler creates bundles for Temporal workflows using esbuild.
 */
export declare class WorkflowCodeBundler {
    readonly logger: Logger;
    readonly workflowsPath: string;
    readonly workflowInterceptorModules: string[];
    readonly payloadConverterPath: string | undefined;
    readonly failureConverterPath: string | undefined;
    readonly ignoreModules: string[];
    readonly mode: 'development' | 'production';
    readonly sourceMap: 'inline' | 'external' | 'none';
    readonly buildOptions: Partial<esbuild.BuildOptions> | undefined;
    readonly plugins: BundlerPlugin[];
    readonly report: boolean;
    readonly inputFlavor: InputFlavor | undefined;
    readonly denoConfigPath: string | undefined;
    readonly importMapPath: string | undefined;
    readonly tsconfigPath: string | undefined;
    readonly treeShaking: boolean;
    readonly bundler: 'esbuild' | 'bun';
    constructor(options: BundleOptions);
    /**
     * Create the workflow bundle.
     */
    createBundle(): Promise<WorkflowBundle>;
    /**
     * Module isolation settings, shared by every build from this bundler. They
     * also hold each build's conversion source maps, which `remapErrors` uses
     * to point build errors at original sources.
     */
    private readonly isolationOptions;
    /**
     * Point build errors at original sources instead of converted modules, and
     * describe them the way esbuild does.
     */
    private remapErrors;
    /**
     * The directory esbuild writes ordinary file paths relative to.
     */
    private workingDirectory;
    /**
     * Assemble the esbuild plugins for a bundle.
     *
     * Cross-runtime resolution runs first (for import maps), then tsconfig
     * paths, then the Temporal plugin, then user plugins. Every plugin's
     * `onLoad` output is converted to CommonJS, and a final fallback converts
     * source files nobody else loaded, so each module becomes a lazily required
     * factory that the Worker can isolate per workflow execution.
     */
    private createPlugins;
    /**
     * Generate a path for the synthetic entrypoint.
     */
    private makeEntrypointPath;
    /**
     * Create the esbuild options for building.
     */
    private createBuildOptions;
    /**
     * Create a reusable build context for repeated builds.
     *
     * This is useful for test suites where the same workflow bundle
     * needs to be rebuilt multiple times. Using a context avoids the
     * overhead of recreating esbuild contexts and parsing plugins.
     *
     * @example
     * ```typescript
     * const bundler = new WorkflowCodeBundler({ workflowsPath: './src/workflows' });
     * const context = await bundler.createContext();
     *
     * try {
     *   const bundle1 = await context.rebuild();
     *   // ... modify workflow files ...
     *   const bundle2 = await context.rebuild(); // Much faster
     * } finally {
     *   await context.dispose();
     * }
     * ```
     */
    createContext(): Promise<BundleContext>;
    /**
     * Watch for changes and rebuild the bundle.
     *
     * Uses esbuild's context.watch() for efficient incremental rebuilds.
     *
     * @param onChange - Callback invoked on each rebuild
     * @param watchOptions - Optional watch configuration (e.g., debounce interval)
     */
    watch(onChange: (bundle: WorkflowBundle | null, error?: Error) => void, watchOptions?: WatchOptions): Promise<{
        stop(): Promise<void>;
        readonly running: boolean;
    }>;
    /**
     * Process esbuild result into a WorkflowBundle.
     */
    private processBuildResult;
}
/**
 * Create a bundle to pass to WorkerOptions.workflowBundle.
 *
 * This is a faster alternative to @temporalio/worker's bundleWorkflowCode
 * that uses esbuild instead of Webpack.
 */
export declare function bundleWorkflowCode(options: BundleOptions): Promise<WorkflowBundle>;
/**
 * Callback invoked when a watched bundle is rebuilt.
 */
export type WatchCallback = (result: WorkflowBundle | null, error?: Error) => void;
/**
 * Handle returned by watchWorkflowCode for stopping the watcher.
 */
export interface WatchHandle {
    /**
     * Stop watching for changes.
     */
    stop(): Promise<void>;
    /**
     * Whether the watcher is currently running.
     */
    readonly running: boolean;
}
/**
 * Watch workflow code for changes and rebuild on modification.
 *
 * Uses esbuild's incremental build context for fast rebuilds.
 *
 * @example
 * ```typescript
 * const handle = await watchWorkflowCode(
 *   { workflowsPath: './src/workflows' },
 *   (bundle, error) => {
 *     if (error) {
 *       console.error('Build failed:', error);
 *     } else if (bundle) {
 *       console.log('Rebuilt!', bundle.code.length, 'bytes');
 *       // Update worker with new bundle...
 *     }
 *   }
 * );
 *
 * // Later, stop watching
 * await handle.stop();
 * ```
 */
export declare function watchWorkflowCode(options: BundleOptions, onChange: WatchCallback): Promise<WatchHandle>;
