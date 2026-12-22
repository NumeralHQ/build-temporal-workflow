/**
 * Workflow-centric error classes with actionable messages
 */
import type { WorkflowBundleErrorCode, WorkflowBundleErrorContext } from './types';
/**
 * Error thrown when workflow bundling fails.
 *
 * Contains structured error information including:
 * - Error code for programmatic handling
 * - Detailed message with context
 * - Actionable hint for fixing the issue
 * - Optional dependency chain showing how the problem was reached
 */
export declare class WorkflowBundleError extends Error {
    /**
     * Error code for programmatic handling
     */
    readonly code: WorkflowBundleErrorCode;
    /**
     * Additional context about the error
     */
    readonly context: WorkflowBundleErrorContext;
    constructor(code: WorkflowBundleErrorCode, context?: WorkflowBundleErrorContext);
}
