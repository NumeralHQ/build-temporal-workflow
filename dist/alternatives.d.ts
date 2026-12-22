/**
 * Suggested alternatives for forbidden/non-deterministic patterns.
 *
 * Provides a mapping from forbidden APIs to their Temporal-safe replacements,
 * with descriptions and import paths.
 */
/**
 * A suggested alternative for a forbidden pattern.
 */
export interface Alternative {
    /**
     * The forbidden pattern or API.
     */
    forbidden: string;
    /**
     * The suggested replacement.
     */
    replacement: string;
    /**
     * Import path for the replacement.
     */
    importFrom: string;
    /**
     * Description of why this alternative should be used.
     */
    reason: string;
    /**
     * Example usage of the replacement.
     */
    example?: string;
}
/**
 * Map of forbidden patterns/modules to their Temporal-safe alternatives.
 */
export declare const FORBIDDEN_ALTERNATIVES: Record<string, Alternative>;
/**
 * Look up an alternative for a forbidden module or pattern.
 *
 * @param pattern - The forbidden pattern or module name
 * @returns The alternative if found, undefined otherwise
 */
export declare function getAlternative(pattern: string): Alternative | undefined;
/**
 * Format an alternative as a helpful error message suffix.
 */
export declare function formatAlternative(alt: Alternative): string;
/**
 * Get all known alternatives as a formatted list.
 */
export declare function listAlternatives(): string;
