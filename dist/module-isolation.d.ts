/**
 * Per-workflow module isolation for esbuild and Bun.build bundles.
 *
 * A Temporal Worker that reuses its V8 context (`reuseV8Context`, the default)
 * gives each workflow execution fresh module state through a proxy it installs
 * at `globalThis.__webpack_module_cache__`. Modules loaded while the bundle
 * first runs land in a shared cache. Modules loaded while a workflow is being
 * activated land in that workflow's own cache, so their top-level code runs
 * again for every workflow execution.
 *
 * Webpack's runtime supports this naturally: every module is a factory, and
 * `__webpack_require__` caches through that global. esbuild and Bun.build
 * instead hoist ES modules into one shared scope. To get the same behavior:
 *
 * 1. Source files resolve into the `temporal-module` namespace. esbuild decides
 *    whether a `file` module is CommonJS partly from the nearest package.json
 *    (`"type": "module"` forces ES module semantics), and a custom namespace
 *    opts out of that, so the syntax alone decides. A `.mjs` or `.mts`
 *    extension forces ES module semantics in every namespace, so those paths
 *    get a suffix there.
 * 2. Every JavaScript and TypeScript module is converted to CommonJS as it is
 *    loaded, so the bundler wraps each one in a lazily invoked `__commonJS`
 *    factory instead of hoisting it.
 * 3. The bundler's `__commonJS` helper is replaced with one that caches module
 *    records in `globalThis.__webpack_module_cache__`, read on every require.
 * 4. Paths in the output, source map, and metafile drop the namespace again.
 */
import type * as esbuild from 'esbuild';
/** The namespace converted source modules live in during a build. */
export declare const MODULE_NAMESPACE = "temporal-module";
/**
 * Options for module isolation.
 */
export interface ModuleIsolationOptions {
    /**
     * The esbuild module used for conversion. Passed in so the conversion uses
     * the same esbuild instance as the bundle.
     */
    esbuild: typeof esbuild;
    /** An explicit tsconfig path, when the bundle was given one. */
    tsconfig?: string | undefined;
    /**
     * Fail when a `file`-namespace module that needs conversion sits in an ES
     * module scope (`"type": "module"`, `.mjs`, or `.mts`). esbuild would treat
     * its converted CommonJS as an ES module, so its state would silently be
     * shared across workflow executions. It's only reachable through a relative
     * import from an ordinary package into a `"type": "module"` one. Bun.build
     * decides CommonJS from syntax alone, so it doesn't need this.
     */
    rejectForcedEsModules?: boolean;
}
/**
 * The first plugin in the list: moves source modules that esbuild would force
 * into ES module semantics into the `temporal-module` namespace, where their
 * converted CommonJS is treated as CommonJS.
 *
 * Everything else stays in the `file` namespace and resolves natively. For a
 * relative import, the target's directory is known before resolution, so most
 * imports skip `build.resolve` entirely; bare specifiers resolve once per
 * importer directory and import kind, and are cached.
 *
 * Bare specifiers that a converted module originally imported resolve as
 * imports, with the `import` export condition, as they would have without
 * conversion (see `importKindBeforeConversion`). That needs `build.resolve`,
 * which Bun.build's plugin API doesn't implement, so this plugin is esbuild
 * only.
 */
export declare function createModuleNamespacePlugin(options: ModuleIsolationOptions): esbuild.Plugin;
/**
 * Wrap plugins so every `onLoad` result they produce is converted to CommonJS.
 * Their callbacks see source file paths, not namespaced ones.
 */
export declare function wrapPluginsForModuleIsolation(plugins: esbuild.Plugin[], options: ModuleIsolationOptions): esbuild.Plugin[];
/**
 * The last plugin in the list: loads and converts source modules no other
 * plugin loaded, such as ES module dependencies in `node_modules`.
 *
 * esbuild uses two of these: one for the `temporal-module` namespace and one
 * for the `file` namespace, which holds modules outside an ES module scope.
 * Bun.build decides CommonJS from syntax alone, so it uses only the `file`
 * one.
 *
 * Every plugin of a build gets the same `options` object, which keys the
 * build's conversion records.
 */
export declare function createCommonJsFallbackPlugin(options: ModuleIsolationOptions, namespace?: typeof MODULE_NAMESPACE | 'file'): esbuild.Plugin;
/**
 * Replace `temporal-module:/absolute/path` with the path esbuild would have
 * written for an ordinary file: relative to `baseDirectory`.
 */
export declare function restoreModulePaths(text: string, baseDirectory: string): string;
/**
 * Restore module paths in bundle code: module comments in the code and the
 * `sources` of a trailing inline source map.
 */
export declare function restoreBundlePaths(code: string, baseDirectory: string): string;
/**
 * Restore module paths in a metafile: input keys and import paths.
 */
export declare function restoreMetafilePaths(metafile: esbuild.Metafile, baseDirectory: string): esbuild.Metafile;
/**
 * Replace the bundler's `__commonJS` helper with the module-cache version.
 *
 * @throws Error when modules use `__commonJS` but the helper has an unknown
 * shape, because the bundle would silently share module state.
 */
export declare function routeCommonJsThroughModuleCache(code: string): string;
/** A location in a build message: esbuild's lines are 1-based, columns 0-based. */
export interface MessageLocation {
    file: string;
    line: number;
    column: number;
    lineText?: string | undefined;
}
/**
 * Map a build message location from converted code back to the original
 * source, and rewrite its file without the internal namespace, relative to
 * `baseDirectory`. Locations outside converted modules only get the path fix.
 */
export declare function remapLocation(options: ModuleIsolationOptions, location: MessageLocation, baseDirectory: string): MessageLocation;
/**
 * Remap esbuild build messages in place, so errors thrown from a build or a
 * rebuild point at original sources.
 */
export declare function remapBuildMessages(messages: esbuild.Message[], options: ModuleIsolationOptions, baseDirectory: string): void;
/**
 * Describe esbuild errors the way esbuild's own message does
 * (`file:line:column: ERROR: text`), one per list item.
 */
export declare function describeBuildMessages(messages: esbuild.Message[]): string;
