/**
 * Source map-aware violation tracing.
 *
 * Maps determinism violations back to their original source locations
 * using source maps, providing actionable error messages that point
 * to the exact line in the original TypeScript file.
 */
import type { ReplayViolation } from './replay-safety';
/**
 * A violation with source-mapped location information.
 */
export interface MappedViolation extends ReplayViolation {
    /**
     * Original source file path (from source map).
     */
    originalFile?: string;
    /**
     * Original line number (from source map).
     */
    originalLine?: number;
    /**
     * Original column number (from source map).
     */
    originalColumn?: number;
    /**
     * Original source line content.
     */
    originalSourceLine?: string;
}
/**
 * Map violations to their original source locations using a source map.
 *
 * @example
 * ```typescript
 * import { analyzeReplaySafety, mapViolationsToSource } from 'bundle-temporal-workflow';
 *
 * const result = analyzeReplaySafety(bundleCode);
 * const mapped = mapViolationsToSource(result.violations, sourceMapJson);
 *
 * for (const v of mapped) {
 *   const file = v.originalFile ?? v.file;
 *   const line = v.originalLine ?? v.line;
 *   console.log(`${file}:${line} - ${v.pattern.name}`);
 * }
 * ```
 */
export declare function mapViolationsToSource(violations: ReplayViolation[], sourceMapJson: string): MappedViolation[];
/**
 * Format mapped violations for display.
 */
export declare function formatMappedViolations(violations: MappedViolation[]): string;
