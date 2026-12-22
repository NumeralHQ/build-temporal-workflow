/**
 * Activity proxy type validation.
 *
 * Validates that activity function signatures use JSON-serializable types,
 * since arguments and return values must be serializable by Temporal.
 */
import type { TypeValidationResult } from './types';
/**
 * Validate activity function signatures for JSON serializability.
 *
 * Checks that activity parameters and return types are JSON-serializable,
 * which is required by Temporal's payload converter.
 *
 * @example
 * ```typescript
 * import { validateActivityTypes } from 'bundle-temporal-workflow';
 *
 * const result = validateActivityTypes('./src/activities.ts');
 *
 * if (!result.valid) {
 *   for (const activity of result.activities) {
 *     if (!activity.valid) {
 *       console.error(`${activity.name}: ${activity.errors.join(', ')}`);
 *     }
 *   }
 * }
 * ```
 */
export declare function validateActivityTypes(activitiesPath: string): TypeValidationResult;
/**
 * Validate activity types from source code string.
 */
export declare function validateActivityTypesFromSource(code: string): TypeValidationResult;
