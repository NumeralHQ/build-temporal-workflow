/**
 * CI-friendly output modes for build results.
 *
 * Provides structured JSON output and text reports suitable for
 * CI/CD pipelines, GitHub Actions annotations, and other automation.
 */
import type { BundleComparison, SizeAnalysisResult, WorkflowBundle } from './types';
/**
 * CI report structure for JSON output.
 */
export interface CIReport {
    /**
     * Whether the build succeeded.
     */
    success: boolean;
    /**
     * Build result summary.
     */
    build?: {
        size: number;
        gzipSize?: number;
        moduleCount?: number;
        mode: string;
        bundlerVersion?: string;
        sdkVersion?: string;
    };
    /**
     * Size budget results.
     */
    budget?: {
        status: 'pass' | 'warn' | 'fail';
        message: string;
        overBudget?: number;
    };
    /**
     * Comparison with previous build.
     */
    comparison?: {
        previousSize: number;
        currentSize: number;
        delta: number;
        deltaPercentage: number;
    };
    /**
     * Validation errors.
     */
    errors?: string[];
    /**
     * Warnings.
     */
    warnings?: string[];
}
/**
 * Generate a CI-friendly JSON report from a build result.
 *
 * @example
 * ```bash
 * bundle-temporal-workflow build ./workflows --ci --json > report.json
 * ```
 */
export declare function generateCIReport(bundle: WorkflowBundle, options?: {
    sizeAnalysis?: SizeAnalysisResult;
    comparison?: BundleComparison;
    errors?: string[];
    warnings?: string[];
}): CIReport;
/**
 * Format a CI report as a text summary suitable for PR comments.
 */
export declare function formatCIReportText(report: CIReport): string;
/**
 * Format a CI report as GitHub Actions annotations.
 */
export declare function formatGitHubAnnotations(report: CIReport): string;
