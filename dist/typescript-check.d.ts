/**
 * TypeScript type checking integration for workflow builds.
 *
 * Provides type checking during the build process with
 * workflow-specific rules for catching common mistakes.
 */
import type { TypeCheckOptions } from './types';
/**
 * Result of TypeScript type checking.
 */
export interface TypeCheckResult {
    /**
     * Whether type checking passed.
     */
    success: boolean;
    /**
     * Type errors found.
     */
    errors: TypeCheckDiagnostic[];
    /**
     * Type warnings found.
     */
    warnings: TypeCheckDiagnostic[];
}
/**
 * A single type check diagnostic.
 */
export interface TypeCheckDiagnostic {
    /**
     * File path.
     */
    file: string;
    /**
     * Line number.
     */
    line: number;
    /**
     * Column number.
     */
    column: number;
    /**
     * Diagnostic message.
     */
    message: string;
    /**
     * TypeScript error code.
     */
    code?: number;
}
/**
 * Run TypeScript type checking on workflow source files.
 *
 * Uses the TypeScript compiler API to check types without emitting output.
 * Optionally enforces workflow-specific rules.
 *
 * @example
 * ```typescript
 * import { typeCheckWorkflows } from 'bundle-temporal-workflow';
 *
 * const result = await typeCheckWorkflows('./src/workflows.ts', {
 *   strict: true,
 *   workflowRules: true,
 * });
 *
 * if (!result.success) {
 *   for (const error of result.errors) {
 *     console.error(`${error.file}:${error.line}:${error.column} - ${error.message}`);
 *   }
 * }
 * ```
 */
export declare function typeCheckWorkflows(workflowsPath: string, options?: TypeCheckOptions): Promise<TypeCheckResult>;
