/**
 * Bun.build backend for Temporal workflow bundling.
 *
 * Uses Bun's native bundler instead of esbuild for faster builds
 * when running under the Bun runtime.
 */
import * as esbuild from 'esbuild';
import type { InputFlavor, Logger, WorkflowBundle } from './types';
/**
 * Check if the Bun.build API is available.
 */
export declare function isBunBuildAvailable(): boolean;
/**
 * Resolve which bundler backend to use.
 */
export declare function resolveBundlerBackend(preference?: 'esbuild' | 'bun' | 'auto', logger?: Logger): 'esbuild' | 'bun';
/**
 * Bundle workflow code using Bun.build.
 */
export declare function bunBuildBundle(options: {
    workflowsPath: string;
    workflowInterceptorModules: string[];
    payloadConverterPath: string | undefined;
    failureConverterPath: string | undefined;
    ignoreModules: string[];
    mode: 'development' | 'production';
    sourceMap: 'inline' | 'external' | 'none';
    report: boolean;
    inputFlavor: InputFlavor | undefined;
    denoConfigPath: string | undefined;
    importMapPath: string | undefined;
    tsconfigPath: string | undefined;
    logger: Logger;
    buildOptions?: Partial<esbuild.BuildOptions>;
}): Promise<WorkflowBundle>;
/**
 * Create a fresh temporary output directory for one Bun.build run.
 *
 * Each build needs its own directory. Builds used to share
 * `temporal-bun-out-<Date.now()>`, so parallel builds started in the same
 * millisecond wrote to one directory and the first to finish deleted the
 * other's output.
 */
export declare function createBuildOutputDirectory(): string;
