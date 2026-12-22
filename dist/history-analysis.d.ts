/**
 * Workflow history size estimation through static analysis.
 *
 * Analyzes workflow source code to detect patterns that could lead to
 * unbounded history growth, such as infinite loops with activity calls
 * or unbounded signal handlers.
 */
/**
 * A potential history growth issue found in workflow code.
 */
export interface HistoryWarning {
    /**
     * Type of issue detected.
     */
    type: 'unbounded-loop' | 'unbounded-signal' | 'large-payload' | 'deep-recursion';
    /**
     * Human-readable description of the issue.
     */
    message: string;
    /**
     * File where the issue was found.
     */
    file?: string;
    /**
     * Line number where the issue starts.
     */
    line?: number;
    /**
     * Severity of the issue.
     */
    severity: 'error' | 'warning';
    /**
     * Suggested fix.
     */
    suggestion: string;
}
/**
 * Result of history size analysis.
 */
export interface HistoryAnalysisResult {
    /**
     * Whether any issues were found.
     */
    clean: boolean;
    /**
     * List of warnings found.
     */
    warnings: HistoryWarning[];
}
/**
 * Analyze workflow source code for patterns that could cause unbounded history growth.
 *
 * @example
 * ```typescript
 * import { analyzeHistorySize } from 'bundle-temporal-workflow';
 *
 * const result = analyzeHistorySize(workflowCode);
 *
 * if (!result.clean) {
 *   for (const warning of result.warnings) {
 *     console.warn(`[${warning.severity}] ${warning.message}`);
 *     console.warn(`  Fix: ${warning.suggestion}`);
 *   }
 * }
 * ```
 */
export declare function analyzeHistorySize(code: string, filePath?: string): HistoryAnalysisResult;
/**
 * Analyze a file for history size issues.
 */
export declare function analyzeFileHistorySize(filePath: string): HistoryAnalysisResult;
