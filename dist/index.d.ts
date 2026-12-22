/**
 * Temporal Workflow Bundler
 *
 * A faster alternative to @temporalio/worker's bundleWorkflowCode that uses
 * esbuild instead of Webpack for 10-100x faster builds.
 *
 * @example
 * ```typescript
 * import { bundleWorkflowCode } from 'bundle-temporal-workflow';
 *
 * const bundle = await bundleWorkflowCode({
 *   workflowsPath: require.resolve('./workflows'),
 * });
 *
 * const worker = await Worker.create({
 *   workflowBundle: bundle,
 *   taskQueue: 'my-task-queue',
 *   // ...
 * });
 * ```
 *
 * @module
 */
export type { WatchCallback, WatchHandle } from './bundler';
export { bundleWorkflowCode, createConsoleLogger, watchWorkflowCode, WorkflowCodeBundler, } from './bundler';
export type { GetCachedBundleOptions, LoadBundleOptions, LoadBundleResult, } from './loader';
export { clearBundleCache, getBundleCacheStats, getCachedBundle, loadBundle, preloadBundles, } from './loader';
export { WorkflowBundleError } from './errors';
export type { ActivityBundle, ActivityBundleOptions, BuildMetadata, BundleComparison, BundleContext, BundleMetadata, BundleOptions, BundlerPlugin, BundleSizeBudget, ContentHashOptions, CrossRuntimeConfig, DeterminismPolicy, DiskCacheOptions, ExportValidationResult, ExtendedBundlerPlugin, ImportMap, InputFlavor, InstrumentationOptions, Logger, ModuleSizeInfo, MultiBundleOptions, PackageBoundaries, QueueConfig, SdkCompatibility, SignedBundle, SizeAnalysisResult, TestBundleOptions, TypeCheckOptions, TypeValidationResult, UrlImportCache, ValidationOptions, ValidationResult, WatchCoordinatorOptions, WatchOptions, WorkflowBundle, WorkflowBundleErrorCode, WorkflowBundleErrorContext, WorkflowInfo, WorkflowManifest, } from './types';
export type { EnhancedValidationResult, ValidateBundleOptions } from './validate';
export { validateBundle, validateBundleDetailed, validateBundleStructure, } from './validate';
export type { GenerateManifestOptions, ManifestDiff } from './manifest';
export { compareManifests, generateManifest, parseManifest, serializeManifest, } from './manifest';
export type { AnalyzeReplaySafetyOptions, ReplaySafetyResult, ReplayUnsafePattern, ReplayViolation, } from './replay-safety';
export { analyzeFileReplaySafety, analyzeReplaySafety, formatReplayViolations, REPLAY_UNSAFE_PATTERNS, } from './replay-safety';
export { ALLOWED_BUILTINS, getModuleOverridePath, isAllowedBuiltin, isForbidden, loadDeterminismPolicy, moduleMatches, normalizeSpecifier, } from './policy';
export { createTemporalPlugin } from './esbuild-plugin';
export { findAllDependencyChains, findDependencyChain, formatDependencyChain, summarizeDependencyChain, } from './dependency-chain';
export { createCrossRuntimePlugin, detectForbiddenRuntimeApis, detectInputFlavor, isNpmSpecifier, isUrlImport, isUrlPinned, loadImportMap, parseDenoConfig, parseImportMap, parseNpmSpecifier, resolveCrossRuntimeConfig, } from './cross-runtime';
export type { TsconfigPaths, TsconfigPathsPluginOptions } from './tsconfig-paths';
export { createTsconfigPathsPlugin, findTsconfig, parseTsconfigPaths, resolvePathAlias, } from './tsconfig-paths';
export { computeBundleContentHash, hashFileContent } from './content-hash';
export { createDiskCache, DiskCache } from './disk-cache';
export { bundleMultipleWorkflows, createMultiBundlers } from './multi-bundle';
export { bundleActivityCode } from './activity-bundler';
export type { CoordinatedWatchHandle } from './watch-coordinator';
export { watchTemporalCode } from './watch-coordinator';
export { analyzeSize, formatBytes, parseSize } from './size-analysis';
export { compareBundle, formatComparison } from './bundle-comparison';
export type { MappedViolation } from './violation-mapper';
export { formatMappedViolations, mapViolationsToSource } from './violation-mapper';
export type { Alternative } from './alternatives';
export { FORBIDDEN_ALTERNATIVES, formatAlternative, getAlternative, listAlternatives, } from './alternatives';
export type { HistoryAnalysisResult, HistoryWarning } from './history-analysis';
export { analyzeFileHistorySize, analyzeHistorySize } from './history-analysis';
export { validateWorkflowExports, validateWorkflowExportsFromSource, } from './export-validation';
export { validateActivityTypes, validateActivityTypesFromSource } from './activity-types';
export type { BoundaryCheckResult, BoundaryViolation } from './boundary-enforcement';
export { checkActivityBoundaries, checkBoundariesFromSource, checkWorkflowBoundaries, DEFAULT_BOUNDARIES, } from './boundary-enforcement';
export type { SourceMapRemapOptions, SourceMapUploadData, SourceMapUploadOptions, } from './sourcemap-utils';
export { remapSourceMapFile, remapSourceMapPaths, uploadSourceMap, } from './sourcemap-utils';
export type { CIReport } from './ci-output';
export { formatCIReportText, formatGitHubAnnotations, generateCIReport, } from './ci-output';
export type { DeterminismVerifyResult } from './determinism-verify';
export { verifyDeterministicBuild } from './determinism-verify';
export type { ComposedPlugins } from './plugin-utils';
export { composePlugins, createEsbuildPluginAdapter, createPlugin, mergePlugins, sortPluginsByPriority, } from './plugin-utils';
export type { PreserveExportsOptions } from './tree-shaking';
export { analyzeRequiredExports, createPreserveExportsPlugin } from './tree-shaking';
export type { TypeCheckDiagnostic, TypeCheckResult } from './typescript-check';
export { typeCheckWorkflows } from './typescript-check';
export { generateDeclarationContent, generateWorkflowDeclarations, } from './dts-generator';
export { checkSdkCompatibility, formatCompatibilityInfo } from './sdk-compat';
export { createInstrumentationPlugin, generateActivityTracing, generateWorkflowTracing, } from './instrumentation';
export { bundleForTesting } from './test-mode';
export type { SigningKeyPair } from './signing';
export { generateSigningKeyPair, signBundle, verifyBundle, verifyBundleWithKey, } from './signing';
