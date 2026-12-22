/**
 * Bundle size analysis and budget enforcement.
 *
 * Provides tools for analyzing bundle composition, tracking size budgets,
 * and identifying the largest contributors to bundle size.
 */
import type { BundleSizeBudget, SizeAnalysisResult, WorkflowBundle } from './types';
/**
 * Analyze the size composition of a workflow bundle.
 *
 * @example
 * ```typescript
 * import { bundleWorkflowCode, analyzeSize } from 'bundle-temporal-workflow';
 *
 * const bundle = await bundleWorkflowCode({
 *   workflowsPath: './src/workflows.ts',
 * });
 *
 * const analysis = analyzeSize(bundle, { total: 500 * 1024 }); // 500KB budget
 *
 * console.log(`Total: ${analysis.totalSize} bytes`);
 * console.log(`Gzip: ${analysis.gzipSize} bytes`);
 * console.log('Top contributors:');
 * for (const mod of analysis.topContributors) {
 *   console.log(`  ${mod.path}: ${mod.size} bytes (${mod.percentage.toFixed(1)}%)`);
 * }
 * ```
 */
export declare function analyzeSize(bundle: WorkflowBundle, budget?: BundleSizeBudget): SizeAnalysisResult;
/**
 * Format bytes as a human-readable string.
 */
export declare function formatBytes(bytes: number): string;
/**
 * Parse a size string like "500KB" or "1MB" into bytes.
 */
export declare function parseSize(sizeStr: string): number;
