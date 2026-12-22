/**
 * esbuild plugin for Temporal workflow bundling.
 *
 * Handles:
 * - Module resolution for allowed builtins (assert, url, util)
 * - Converter aliasing (__temporal_custom_payload_converter, etc.)
 * - Forbidden module detection and blocking
 * - OpenTelemetry module replacement
 * - Ignored modules (with runtime-throwing stubs)
 * - Import type detection to reduce false positives
 */
import type * as esbuild from 'esbuild';
import type { DeterminismPolicy } from './types';
export interface TemporalPluginOptions {
    /**
     * Modules to ignore (will throw at runtime if used)
     */
    ignoreModules: string[];
    /**
     * Path to custom payload converter
     */
    payloadConverterPath?: string | undefined;
    /**
     * Path to custom failure converter
     */
    failureConverterPath?: string | undefined;
    /**
     * The determinism policy to use
     */
    policy?: DeterminismPolicy | undefined;
}
/**
 * State object returned by createTemporalPlugin for post-build validation.
 */
export interface TemporalPluginState {
    /**
     * Map of forbidden modules found -> importer path
     */
    foundProblematicModules: Map<string, string>;
    /**
     * Map of forbidden modules imported transitively from node_modules -> importer path.
     * These are warnings, not errors, since they are unlikely to be reached at runtime.
     */
    transitiveForbiddenModules: Map<string, string>;
    /**
     * List of files with dynamic imports (break replay determinism)
     */
    dynamicImports: Array<{
        file: string;
        line: number;
        column: number;
    }>;
}
/**
 * Result of createTemporalPlugin.
 */
export interface TemporalPluginResult {
    plugin: esbuild.Plugin;
    state: TemporalPluginState;
}
/**
 * Create the Temporal workflow esbuild plugin.
 * Returns both the plugin and a state object for post-build validation.
 */
export declare function createTemporalPlugin(options: TemporalPluginOptions): TemporalPluginResult;
