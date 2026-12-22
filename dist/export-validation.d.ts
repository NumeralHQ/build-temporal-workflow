/**
 * Workflow export validation.
 *
 * Validates that workflow source files export proper workflow functions
 * at build time, catching common mistakes before deployment.
 */
import type { ExportValidationResult, ValidationOptions } from './types';
/**
 * Validate the exports of a workflow source file.
 *
 * Checks that:
 * - The file exports at least one function
 * - Exported functions are async (if required)
 * - Function names match expected patterns
 * - Functions have return types (if required)
 *
 * @example
 * ```typescript
 * import { validateWorkflowExports } from 'bundle-temporal-workflow';
 *
 * const result = validateWorkflowExports('./src/workflows.ts', {
 *   requireAsync: true,
 *   namePattern: /^[a-z][a-zA-Z]+Workflow$/,
 * });
 *
 * if (!result.valid) {
 *   for (const error of result.errors) {
 *     console.error(`${error.exportName}: ${error.message}`);
 *   }
 * }
 * ```
 */
export declare function validateWorkflowExports(workflowsPath: string, options?: ValidationOptions): ExportValidationResult;
/**
 * Validate workflow exports from source code string.
 */
export declare function validateWorkflowExportsFromSource(code: string, options?: ValidationOptions): ExportValidationResult;
