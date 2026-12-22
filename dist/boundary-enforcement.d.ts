/**
 * Package boundary enforcement for workflow/activity separation.
 *
 * Enforces that certain packages are only used in workflow code,
 * others only in activity code, and some are allowed in both.
 */
import type { PackageBoundaries } from './types';
/**
 * Default package boundaries for Temporal applications.
 */
export declare const DEFAULT_BOUNDARIES: PackageBoundaries;
/**
 * Result of boundary enforcement checking.
 */
export interface BoundaryViolation {
    /**
     * The import that violates boundaries.
     */
    importPath: string;
    /**
     * The file where the violation was found.
     */
    file: string;
    /**
     * Line number of the violation.
     */
    line: number;
    /**
     * The boundary category that was violated.
     */
    category: 'workflowOnly' | 'activityOnly';
    /**
     * Description of the violation.
     */
    message: string;
}
/**
 * Result of boundary enforcement analysis.
 */
export interface BoundaryCheckResult {
    /**
     * Whether all boundaries are respected.
     */
    valid: boolean;
    /**
     * List of violations found.
     */
    violations: BoundaryViolation[];
}
/**
 * Check workflow source code for package boundary violations.
 *
 * Ensures workflow code doesn't import activity-only packages.
 *
 * @example
 * ```typescript
 * import { checkWorkflowBoundaries } from 'bundle-temporal-workflow';
 *
 * const result = checkWorkflowBoundaries('./src/workflows.ts');
 *
 * if (!result.valid) {
 *   for (const v of result.violations) {
 *     console.error(`${v.file}:${v.line} - ${v.message}`);
 *   }
 * }
 * ```
 */
export declare function checkWorkflowBoundaries(filePath: string, boundaries?: PackageBoundaries): BoundaryCheckResult;
/**
 * Check activity source code for package boundary violations.
 *
 * Ensures activity code doesn't import workflow-only packages.
 */
export declare function checkActivityBoundaries(filePath: string, boundaries?: PackageBoundaries): BoundaryCheckResult;
/**
 * Check source code for boundary violations.
 */
export declare function checkBoundariesFromSource(code: string, filePath: string, context: 'workflow' | 'activity', boundaries?: PackageBoundaries): BoundaryCheckResult;
