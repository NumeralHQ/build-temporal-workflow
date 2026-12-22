/**
 * Declaration file generation for workflow exports.
 *
 * Generates .d.ts files that describe the workflow functions exported
 * by a bundle, enabling type-safe workflow client usage.
 */
/**
 * Generate TypeScript declaration files for workflow exports.
 *
 * Creates a .d.ts file that re-exports workflow function types,
 * enabling type-safe usage with Temporal's WorkflowClient.
 *
 * @example
 * ```typescript
 * import { generateWorkflowDeclarations } from 'bundle-temporal-workflow';
 *
 * await generateWorkflowDeclarations(
 *   './src/workflows.ts',
 *   './dist/workflows.d.ts',
 * );
 *
 * // Now you can import types:
 * // import type { myWorkflow } from './dist/workflows';
 * // const handle = await client.start(myWorkflow, { ... });
 * ```
 */
export declare function generateWorkflowDeclarations(workflowsPath: string, outputPath: string): void;
/**
 * Generate declaration content from workflow source code.
 */
export declare function generateDeclarationContent(code: string, sourcePath?: string): string;
