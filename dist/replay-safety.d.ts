/**
 * Static analysis for detecting replay-unsafe patterns in workflow code.
 *
 * Temporal workflows must be deterministic - they should produce the same
 * results when replayed. This module detects common patterns that break
 * this requirement.
 */
/**
 * A pattern that may break workflow determinism.
 */
export interface ReplayUnsafePattern {
    /**
     * Regex pattern to match in source code.
     */
    pattern: RegExp;
    /**
     * Human-readable name for this pattern.
     */
    name: string;
    /**
     * Explanation of why this pattern is unsafe.
     */
    reason: string;
    /**
     * Suggested fix or alternative.
     */
    suggestion: string;
    /**
     * Severity level.
     */
    severity: 'error' | 'warning';
}
/**
 * Built-in patterns that are known to break replay determinism.
 */
export declare const REPLAY_UNSAFE_PATTERNS: ReplayUnsafePattern[];
/**
 * A single violation found in the source code.
 */
export interface ReplayViolation {
    /**
     * The pattern that was violated.
     */
    pattern: ReplayUnsafePattern;
    /**
     * The matched text in the source.
     */
    match: string;
    /**
     * Line number (1-indexed).
     */
    line: number;
    /**
     * Column number (1-indexed).
     */
    column: number;
    /**
     * The full line of source code.
     */
    sourceLine: string;
    /**
     * File path where the violation was found.
     */
    file?: string | undefined;
}
/**
 * Result of replay safety analysis.
 */
export interface ReplaySafetyResult {
    /**
     * Whether the code is replay-safe (no errors found).
     */
    safe: boolean;
    /**
     * All violations found.
     */
    violations: ReplayViolation[];
    /**
     * Error-level violations (definitely break replay).
     */
    errors: ReplayViolation[];
    /**
     * Warning-level violations (might break replay).
     */
    warnings: ReplayViolation[];
}
/**
 * Options for replay safety analysis.
 */
export interface AnalyzeReplaySafetyOptions {
    /**
     * Additional patterns to check for (beyond built-in patterns).
     */
    additionalPatterns?: ReplayUnsafePattern[];
    /**
     * Patterns to skip (by name).
     */
    skipPatterns?: string[];
    /**
     * File path (for error reporting).
     */
    filePath?: string;
    /**
     * Whether to include only errors (not warnings).
     * Default: false
     */
    errorsOnly?: boolean;
}
/**
 * Analyze source code for replay-unsafe patterns.
 *
 * @example
 * ```typescript
 * import { analyzeReplaySafety } from 'bundle-temporal-workflow';
 *
 * const code = `
 *   export async function myWorkflow() {
 *     const now = Date.now(); // This will be flagged!
 *     return now;
 *   }
 * `;
 *
 * const result = analyzeReplaySafety(code);
 *
 * if (!result.safe) {
 *   console.error('Found replay-unsafe patterns:');
 *   for (const violation of result.violations) {
 *     console.error(`  Line ${violation.line}: ${violation.pattern.name}`);
 *     console.error(`    ${violation.pattern.suggestion}`);
 *   }
 * }
 * ```
 */
export declare function analyzeReplaySafety(code: string, options?: AnalyzeReplaySafetyOptions): ReplaySafetyResult;
/**
 * Analyze a file for replay-unsafe patterns.
 */
export declare function analyzeFileReplaySafety(filePath: string, options?: Omit<AnalyzeReplaySafetyOptions, 'filePath'>): ReplaySafetyResult;
/**
 * Format violations for display.
 */
export declare function formatReplayViolations(violations: ReplayViolation[]): string;
