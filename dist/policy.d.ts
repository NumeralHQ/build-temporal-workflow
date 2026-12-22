/**
 * Determinism policy engine for Temporal workflows.
 *
 * Loads forbidden/allowed module lists from the installed SDK when possible,
 * falling back to bundled defaults for SDK 1.14.x.
 */
import type { DeterminismPolicy } from './types';
/**
 * Node.js builtins that are allowed in workflows with Temporal stubs
 */
export declare const ALLOWED_BUILTINS: readonly ["assert", "url", "util"];
/**
 * Default forbidden modules for SDK 1.14.x
 */
export declare function getDefaultForbiddenModules(): string[];
export declare function loadDeterminismPolicy(): DeterminismPolicy;
/**
 * Normalize a module specifier by stripping the 'node:' prefix if present.
 */
export declare function normalizeSpecifier(spec: string): string;
export declare function moduleMatches(userModule: string, modules: string[]): boolean;
/**
 * Check if a module is an allowed builtin.
 */
export declare function isAllowedBuiltin(module: string): boolean;
/**
 * Check if a module is forbidden according to the policy.
 */
export declare function isForbidden(module: string, policy: DeterminismPolicy): boolean;
/**
 * Get the path to a module override stub from the installed Temporal SDK.
 *
 * @param moduleName - The builtin module name (e.g., 'assert', 'url', 'util')
 * @returns The resolved path to the stub module
 * @throws If the stub cannot be found
 */
export declare function getModuleOverridePath(moduleName: string): string;
