/**
 * Vite plugin for bundling Temporal workflow code.
 *
 * @example
 * ```ts
 * // vite.config.ts
 * import { temporalWorkflow } from 'build-temporal-workflow/vite';
 * export default { plugins: [temporalWorkflow()] };
 *
 * // app code
 * import bundle from './workflows?workflow';
 * const worker = await Worker.create({ workflowBundle: bundle, taskQueue: 'q' });
 * ```
 *
 * @module
 */
import type { BundleOptions } from './types';
/** Minimal Vite plugin interface to avoid requiring vite as a dependency at build time. */
interface VitePlugin {
    name: string;
    enforce?: 'pre' | 'post';
    configResolved?(config: {
        command: 'serve' | 'build';
    }): void;
    resolveId?(source: string, importer: string | undefined, options: Record<string, unknown>): string | null;
    load?(id: string): Promise<string | null> | string | null;
    handleHotUpdate?(ctx: {
        file: string;
        server: {
            moduleGraph: {
                getModuleById(id: string): {
                    id: string;
                } | undefined;
                invalidateModule(mod: {
                    id: string;
                }): void;
            };
            ws: {
                send(payload: {
                    type: string;
                }): void;
            };
        };
    }): void | unknown[];
}
export interface TemporalWorkflowPluginOptions {
    /** Query param / import attribute identifier. Default: 'workflow' */
    identifier?: string;
    /** Forwarded to bundleWorkflowCode (minus workflowsPath) */
    bundleOptions?: Omit<BundleOptions, 'workflowsPath'>;
}
export declare function temporalWorkflow(options?: TemporalWorkflowPluginOptions): VitePlugin;
export {};
