/**
 * Test-specific bundling with mock support.
 *
 * Provides a test-oriented bundle configuration that supports
 * module mocking and relaxed determinism constraints.
 */
import type { TestBundleOptions, WorkflowBundle } from './types';
/**
 * Bundle workflow code with test-specific configuration.
 *
 * Supports:
 * - Module mocking (replace modules with test doubles)
 * - Relaxed determinism checks (allow Date.now, Math.random in tests)
 * - Additional test-friendly defaults
 *
 * @example
 * ```typescript
 * import { bundleForTesting } from 'bundle-temporal-workflow';
 *
 * const bundle = await bundleForTesting({
 *   workflowsPath: './src/workflows.ts',
 *   mocks: {
 *     './external-service': './test/mocks/external-service.ts',
 *     'some-package': './test/mocks/some-package.ts',
 *   },
 *   relaxedDeterminism: true,
 * });
 * ```
 */
export declare function bundleForTesting(options: TestBundleOptions): Promise<WorkflowBundle>;
