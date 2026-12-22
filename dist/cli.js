#!/usr/bin/env bun
// @bun
import { createRequire } from "node:module";
var __commonJS = (cb, mod) => () => (mod || cb((mod = { exports: {} }).exports, mod), mod.exports);
var __require = /* @__PURE__ */ createRequire(import.meta.url);

// package.json
var require_package = __commonJS(function(exports, module) {
  module.exports = {
    name: "build-temporal-workflow",
    version: "0.5.0",
    repository: {
      type: "git",
      url: "https://github.com/stevekinney/build-temporal-workflow"
    },
    license: "MIT",
    type: "module",
    exports: {
      ".": {
        types: "./dist/index.d.ts",
        import: "./dist/index.js",
        default: "./dist/index.js"
      },
      "./vite": {
        types: "./dist/vite-plugin.d.ts",
        import: "./dist/vite-plugin.js",
        default: "./dist/vite-plugin.js"
      },
      "./bun": {
        types: "./dist/bun-plugin.d.ts",
        import: "./dist/bun-plugin.js",
        default: "./dist/bun-plugin.js"
      },
      "./types": {
        types: "./dist/types.d.ts"
      },
      "./plugins": {
        types: "./dist/plugins/index.d.ts",
        import: "./dist/plugins/index.js",
        default: "./dist/plugins/index.js"
      },
      "./plugins/text": {
        types: "./dist/plugins/text.d.ts",
        import: "./dist/plugins/text.js",
        default: "./dist/plugins/text.js"
      },
      "./plugins/markdown": {
        types: "./dist/plugins/markdown.d.ts",
        import: "./dist/plugins/markdown.js",
        default: "./dist/plugins/markdown.js"
      },
      "./plugins/toml": {
        types: "./dist/plugins/toml.d.ts",
        import: "./dist/plugins/toml.js",
        default: "./dist/plugins/toml.js"
      },
      "./plugins/yaml": {
        types: "./dist/plugins/yaml.d.ts",
        import: "./dist/plugins/yaml.js",
        default: "./dist/plugins/yaml.js"
      }
    },
    types: "./dist/index.d.ts",
    bin: {
      "bundle-temporal-workflow": "dist/cli.js"
    },
    files: [
      "dist",
      "README.md"
    ],
    scripts: {
      benchmark: "node --expose-gc --import tsx/esm bench/cli.ts",
      "benchmark:bun": "bun bench/cli.ts -b esbuild,bun",
      "benchmark:full": "node --expose-gc --import tsx/esm bench/cli.ts -r 10 -w 3",
      "benchmark:quick": "node --expose-gc --import tsx/esm bench/cli.ts -r 3 -w 1 -f small",
      build: "bun run scripts/build.ts",
      clean: "rm -rf dist coverage tsconfig.tsbuildinfo",
      dev: "bun --watch run src/index.ts",
      format: 'prettier --write "**/*.{ts,tsx,js,jsx,json,md}"',
      "format:check": 'prettier --check "**/*.{ts,tsx,js,jsx,json,md}"',
      lint: "eslint .",
      "lint:fix": "eslint . --fix",
      prepack: "bun run clean && bun run build",
      prepare: "husky",
      prepublishOnly: "bun run clean && bun run build",
      "samples:prepare": "bun run scripts/test-samples.ts prepare",
      start: "bun run src/index.ts",
      test: "bun test",
      "test:coverage": "bun test --coverage",
      "test:samples": "bun test ./test/samples-compatibility.test.ts --timeout 300000",
      typecheck: "tsc --noEmit",
      validate: "bun run lint && bun run typecheck && bun run test"
    },
    "lint-staged": {
      "src/**/*.{js,ts,tsx,jsx,mjs,cjs}": [
        "eslint --fix",
        "prettier --write"
      ],
      "scripts/**/*.{js,ts,tsx,jsx,mjs,cjs}": [
        "eslint --fix",
        "prettier --write"
      ],
      "**/*.{json,md,css,scss}": [
        "prettier --write"
      ],
      "package.json": [
        "sort-package-json"
      ]
    },
    dependencies: {
      "@jridgewell/sourcemap-codec": "^1.5.0",
      "@jridgewell/trace-mapping": "^0.3.31",
      "es-module-lexer": "^1.7.0",
      esbuild: "^0.28.0",
      "prose-writer": "^0.2.3",
      "smol-toml": "^1.4.0",
      yaml: "^2.4.0"
    },
    devDependencies: {
      "@eslint/eslintrc": "^3.3.3",
      "@eslint/js": "^9.39.2",
      "@eslint/markdown": "^7.5.1",
      "@temporalio/activity": "^1.27.0",
      "@temporalio/client": "^1.27.0",
      "@temporalio/common": "^1.27.0",
      "@temporalio/worker": "^1.27.0",
      "@temporalio/workflow": "^1.27.0",
      "@types/bun": "^1.3.5",
      "@types/degit": "^2.8.6",
      "@types/mdast": "^4.0.4",
      "@typescript-eslint/eslint-plugin": "^8.50.0",
      "@typescript-eslint/parser": "^8.50.0",
      chalk: "^5.6.2",
      "change-case": "^5.4.4",
      degit: "^2.8.4",
      eslint: "^9.39.2",
      "eslint-config-prettier": "^10.1.8",
      "eslint-import-resolver-typescript": "^4.4.4",
      "eslint-plugin-eslint-comments": "^3.2.0",
      "eslint-plugin-import": "^2.32.0",
      "eslint-plugin-prettier": "^5.5.4",
      "eslint-plugin-promise": "^7.2.1",
      "eslint-plugin-regexp": "^2.10.0",
      "eslint-plugin-simple-import-sort": "^12.1.1",
      "eslint-plugin-unicorn": "^62.0.0",
      "eslint-plugin-unused-imports": "^4.3.0",
      "expect-type": "^1.3.0",
      globals: "^16.5.0",
      husky: "^9.1.7",
      "lint-staged": "^16.2.7",
      prettier: "^3.7.4",
      remark: "^15.0.1",
      "remark-parse": "^11.0.0",
      "remark-stringify": "^11.0.0",
      "sort-package-json": "^3.6.0",
      tsx: "^4.21.0",
      "typescript-eslint": "^8.50.0",
      unified: "^11.0.5",
      "unist-util-remove": "^4.0.0"
    },
    peerDependencies: {
      vite: ">=5.0.0"
    },
    peerDependenciesMeta: {
      vite: {
        optional: true
      }
    },
    engines: {
      bun: ">=1.3.0"
    },
    publishConfig: {
      access: "public",
      registry: "https://registry.npmjs.org"
    }
  };
});

// src/cli.ts
import { existsSync as existsSync7, mkdirSync as mkdirSync2, readFileSync as readFileSync6, writeFileSync as writeFileSync2 } from "fs";
import { dirname as dirname7, resolve as resolve6 } from "path";
import * as esbuild4 from "esbuild";

// src/bundler.ts
import { existsSync as existsSync5, statSync as statSync4 } from "node:fs";
import { dirname as dirname5, join as join5, parse as parse3 } from "node:path";
import * as esbuild2 from "esbuild";

// src/bun-bundler.ts
import { existsSync as existsSync4, mkdtempSync, statSync as statSync3 } from "node:fs";
import { tmpdir } from "node:os";
import { dirname as dirname4, join as join4 } from "node:path";
import * as esbuild from "esbuild";

// src/cross-runtime.ts
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
var DEFAULT_CACHE_DIR = "node_modules/.cache/temporal-bundler/url-imports";
var BUN_FORBIDDEN_BUILTINS = ["bun:sqlite", "bun:ffi", "bun:jsc", "bun:test"];
function findDenoConfig(workflowsPath) {
  const dir = dirname(resolve(workflowsPath));
  for (const name of ["deno.json", "deno.jsonc"]) {
    const candidate = join(dir, name);
    if (existsSync(candidate))
      return candidate;
  }
  let currentDir = dir;
  for (let i = 0;i < 3; i++) {
    const parentDir = dirname(currentDir);
    if (parentDir === currentDir)
      break;
    currentDir = parentDir;
    for (const name of ["deno.json", "deno.jsonc"]) {
      const candidate = join(currentDir, name);
      if (existsSync(candidate))
        return candidate;
    }
  }
  return;
}
function detectInputFlavor(workflowsPath) {
  const dir = dirname(resolve(workflowsPath));
  if (findDenoConfig(workflowsPath) || existsSync(join(dir, "import_map.json"))) {
    return "deno";
  }
  if (existsSync(join(dir, "bunfig.toml"))) {
    return "bun";
  }
  let currentDir = dir;
  for (let i = 0;i < 3; i++) {
    const parentDir = dirname(currentDir);
    if (parentDir === currentDir)
      break;
    currentDir = parentDir;
    if (existsSync(join(currentDir, "bunfig.toml"))) {
      return "bun";
    }
  }
  return "node";
}
function parseDenoConfig(configPath) {
  if (!existsSync(configPath)) {
    throw new Error(`Deno config file not found: ${configPath}`);
  }
  const content = readFileSync(configPath, "utf-8");
  const jsonContent = content.replace(/\/\/.*$/gm, "").replace(/\/\*[\s\S]*?\*\//g, "");
  const config = JSON.parse(jsonContent);
  const result = {};
  if (config.imports || config.scopes) {
    const importMap = {};
    if (config.imports) {
      importMap.imports = config.imports;
    }
    if (config.scopes) {
      importMap.scopes = config.scopes;
    }
    result.importMap = importMap;
  }
  if (config.importMap) {
    result.importMapPath = resolve(dirname(configPath), config.importMap);
  }
  if (config.compilerOptions) {
    result.compilerOptions = config.compilerOptions;
  }
  return result;
}
function parseImportMap(importMapPath) {
  if (!existsSync(importMapPath)) {
    throw new Error(`Import map file not found: ${importMapPath}`);
  }
  const content = readFileSync(importMapPath, "utf-8");
  const importMap = JSON.parse(content);
  return {
    imports: importMap.imports ?? {},
    scopes: importMap.scopes ?? {}
  };
}
function loadImportMap(config, workflowsPath) {
  if (config.importMapPath) {
    return parseImportMap(config.importMapPath);
  }
  if (config.denoConfigPath) {
    const denoConfig = parseDenoConfig(config.denoConfigPath);
    if (denoConfig.importMapPath) {
      return parseImportMap(denoConfig.importMapPath);
    }
    if (denoConfig.importMap) {
      return denoConfig.importMap;
    }
  }
  const dir = dirname(resolve(workflowsPath));
  const denoJsonPath = join(dir, "deno.json");
  const denoJsoncPath = join(dir, "deno.jsonc");
  if (existsSync(denoJsonPath)) {
    const denoConfig = parseDenoConfig(denoJsonPath);
    if (denoConfig.importMapPath) {
      return parseImportMap(denoConfig.importMapPath);
    }
    return denoConfig.importMap;
  }
  if (existsSync(denoJsoncPath)) {
    const denoConfig = parseDenoConfig(denoJsoncPath);
    if (denoConfig.importMapPath) {
      return parseImportMap(denoConfig.importMapPath);
    }
    return denoConfig.importMap;
  }
  return;
}
function isNpmSpecifier(specifier) {
  return specifier.startsWith("npm:");
}
function parseNpmSpecifier(specifier) {
  if (!specifier.startsWith("npm:")) {
    throw new Error(`Not an npm specifier: ${specifier}`);
  }
  const withoutPrefix = specifier.slice(4);
  let name;
  let version;
  let subpath;
  if (withoutPrefix.startsWith("@")) {
    const firstSlash = withoutPrefix.indexOf("/");
    if (firstSlash === -1) {
      name = withoutPrefix;
      return { name };
    }
    const afterScope = withoutPrefix.slice(firstSlash + 1);
    const versionIndex = afterScope.indexOf("@");
    const subpathIndex = afterScope.indexOf("/");
    if (versionIndex === -1 && subpathIndex === -1) {
      name = withoutPrefix;
    } else if (versionIndex === -1) {
      name = withoutPrefix.slice(0, firstSlash + 1 + subpathIndex);
      subpath = afterScope.slice(subpathIndex);
    } else if (subpathIndex === -1 || versionIndex < subpathIndex) {
      name = withoutPrefix.slice(0, firstSlash + 1 + versionIndex);
      const afterVersion = afterScope.slice(versionIndex + 1);
      const versionSlash = afterVersion.indexOf("/");
      if (versionSlash === -1) {
        version = afterVersion;
      } else {
        version = afterVersion.slice(0, versionSlash);
        subpath = afterVersion.slice(versionSlash);
      }
    } else {
      name = withoutPrefix.slice(0, firstSlash + 1 + subpathIndex);
      subpath = afterScope.slice(subpathIndex);
    }
  } else {
    const versionIndex = withoutPrefix.indexOf("@");
    const subpathIndex = withoutPrefix.indexOf("/");
    if (versionIndex === -1 && subpathIndex === -1) {
      name = withoutPrefix;
    } else if (versionIndex === -1) {
      name = withoutPrefix.slice(0, subpathIndex);
      subpath = withoutPrefix.slice(subpathIndex);
    } else if (subpathIndex === -1 || versionIndex < subpathIndex) {
      name = withoutPrefix.slice(0, versionIndex);
      const afterVersion = withoutPrefix.slice(versionIndex + 1);
      const versionSlash = afterVersion.indexOf("/");
      if (versionSlash === -1) {
        version = afterVersion;
      } else {
        version = afterVersion.slice(0, versionSlash);
        subpath = afterVersion.slice(versionSlash);
      }
    } else {
      name = withoutPrefix.slice(0, subpathIndex);
      subpath = withoutPrefix.slice(subpathIndex);
    }
  }
  const result = { name };
  if (version) {
    result.version = version;
  }
  if (subpath) {
    result.subpath = subpath;
  }
  return result;
}
function isUrlImport(specifier) {
  return specifier.startsWith("https://") || specifier.startsWith("http://");
}
function isUrlPinned(url) {
  const patterns = [
    /@\d+\.\d+\.\d+/,
    /@v\d+\.\d+\.\d+/,
    /\/v\d+\.\d+\.\d+\//,
    /\/\d+\.\d+\.\d+\//,
    /[?&]v=\d+/,
    /[?&]version=\d+/
  ];
  return patterns.some((pattern) => pattern.test(url));
}
function urlToCacheKey(url) {
  const hash = createHash("sha256").update(url).digest("hex").slice(0, 16);
  const urlObj = new URL(url);
  const safePath = urlObj.pathname.replace(/[^a-zA-Z0-9.-]/g, "_");
  return `${urlObj.hostname}${safePath}_${hash}`;
}
async function fetchAndCacheUrl(url, cacheDir) {
  if (!existsSync(cacheDir)) {
    mkdirSync(cacheDir, { recursive: true });
  }
  const cacheKey = urlToCacheKey(url);
  const cachePath = join(cacheDir, cacheKey);
  const metaPath = join(cacheDir, `${cacheKey}.meta.json`);
  if (existsSync(cachePath) && existsSync(metaPath)) {
    const meta = JSON.parse(readFileSync(metaPath, "utf-8"));
    const content = readFileSync(cachePath, "utf-8");
    const hash = createHash("sha256").update(content).digest("hex");
    if (hash === meta.integrity) {
      return meta;
    }
  }
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Failed to fetch ${url}: ${response.status} ${response.statusText}`);
  }
  const content = await response.text();
  const contentType = response.headers.get("content-type") ?? undefined;
  const integrity = createHash("sha256").update(content).digest("hex");
  writeFileSync(cachePath, content);
  const meta = {
    url,
    localPath: cachePath,
    integrity,
    fetchedAt: new Date().toISOString(),
    contentType
  };
  writeFileSync(metaPath, JSON.stringify(meta, null, 2));
  return meta;
}
function createCrossRuntimePlugin(config, workflowsPath) {
  const flavor = config.inputFlavor ?? detectInputFlavor(workflowsPath);
  const importMap = loadImportMap(config, workflowsPath);
  const cacheDir = config.urlCacheDir ?? DEFAULT_CACHE_DIR;
  const allowUrlImports = config.allowUrlImports ?? flavor === "deno";
  const requirePinned = config.requirePinnedUrls ?? true;
  return {
    name: "temporal-cross-runtime",
    setup(build) {
      const baseDir = dirname(config.importMapPath ?? workflowsPath);
      if (importMap?.imports) {
        const imports = importMap.imports;
        build.onResolve({ filter: /.*/ }, (args) => {
          const mapped = imports[args.path];
          if (mapped !== undefined) {
            if (isNpmSpecifier(mapped)) {
              const { name, subpath } = parseNpmSpecifier(mapped);
              return { path: subpath ? `${name}${subpath}` : name, external: false };
            }
            if (isUrlImport(mapped)) {
              return { path: mapped, namespace: "url-import" };
            }
            if (mapped.startsWith("./") || mapped.startsWith("../") || mapped.startsWith("/")) {
              return {
                path: resolve(baseDir, mapped)
              };
            }
            return { path: mapped };
          }
          for (const [prefix, target] of Object.entries(imports)) {
            if (prefix.endsWith("/") && args.path.startsWith(prefix)) {
              const suffix = args.path.slice(prefix.length);
              const prefixMapped = target + suffix;
              if (isNpmSpecifier(prefixMapped)) {
                const { name, subpath } = parseNpmSpecifier(prefixMapped);
                return { path: subpath ? `${name}${subpath}` : name, external: false };
              }
              return { path: prefixMapped };
            }
          }
          return null;
        });
      }
      build.onResolve({ filter: /^npm:/ }, (args) => {
        const { name, subpath } = parseNpmSpecifier(args.path);
        return { path: subpath ? `${name}${subpath}` : name, external: false };
      });
      build.onResolve({ filter: /^https?:\/\// }, (args) => {
        if (!allowUrlImports) {
          return {
            errors: [
              {
                text: `URL imports are not allowed. Set allowUrlImports: true to enable.`,
                detail: args.path
              }
            ]
          };
        }
        if (requirePinned && !isUrlPinned(args.path)) {
          return {
            errors: [
              {
                text: `URL import must be pinned to a specific version for reproducibility: ${args.path}`,
                detail: "Add a version number to the URL (e.g., @1.2.3) or set requirePinnedUrls: false"
              }
            ]
          };
        }
        return { path: args.path, namespace: "url-import" };
      });
      build.onLoad({ filter: /.*/, namespace: "url-import" }, async (args) => {
        const cache = await fetchAndCacheUrl(args.path, cacheDir);
        let loader = "js";
        if (args.path.endsWith(".tsx")) {
          loader = "tsx";
        } else if (args.path.endsWith(".jsx")) {
          loader = "jsx";
        } else if (args.path.endsWith(".ts")) {
          loader = "ts";
        } else if (cache.contentType?.includes("typescript")) {
          loader = "ts";
        }
        const content = readFileSync(cache.localPath, "utf-8");
        return {
          contents: content,
          loader,
          resolveDir: cacheDir
        };
      });
      build.onResolve({ filter: /^bun:/ }, (args) => {
        if (BUN_FORBIDDEN_BUILTINS.includes(args.path)) {
          return {
            errors: [
              {
                text: `Bun builtin '${args.path}' cannot be used in workflow code as it breaks determinism.`,
                detail: "Move this code to an Activity."
              }
            ]
          };
        }
        return null;
      });
    }
  };
}
function resolveCrossRuntimeConfig(workflowsPath, inputFlavor, denoConfigPath, importMapPath) {
  const resolvedFlavor = inputFlavor === "auto" || !inputFlavor ? detectInputFlavor(workflowsPath) : inputFlavor;
  const resolvedDenoConfigPath = denoConfigPath ?? (resolvedFlavor === "deno" ? findDenoConfig(workflowsPath) : undefined);
  return {
    inputFlavor: resolvedFlavor,
    denoConfigPath: resolvedDenoConfigPath,
    importMapPath,
    allowUrlImports: resolvedFlavor === "deno",
    requirePinnedUrls: true
  };
}

// src/entrypoint.ts
import { createHash as createHash2 } from "node:crypto";
function generateEntrypoint(options) {
  const { workflowsPath, workflowInterceptorModules } = options;
  const uniqueInterceptors = [...new Set(workflowInterceptorModules)];
  const interceptorRequires = uniqueInterceptors.map((mod) => `    require(${JSON.stringify(mod)}),`).join(`
`);
  return `// Auto-generated entrypoint for Temporal workflow bundle
const api = require('@temporalio/workflow/lib/worker-interface');
exports.api = api;

const { overrideGlobals } = require('@temporalio/workflow/lib/global-overrides');
overrideGlobals();

/**
 * Stabilize workflow function names to survive minification.
 * Sets fn.name from the export key for all function exports.
 */
function stabilizeWorkflowNames(workflows) {
  var stabilized = {};
  for (var [name, value] of Object.entries(workflows)) {
    if (typeof value === 'function') {
      // Define the name property to match the export key
      // This ensures workflow type names survive minification
      Object.defineProperty(value, "name", {
        value: name,
        writable: false,
        configurable: true,
      });
    }
    stabilized[name] = value;
  }
  return stabilized;
}

exports.importWorkflows = function importWorkflows() {
  var workflows = require(${JSON.stringify(workflowsPath)});
  return stabilizeWorkflowNames(workflows);
};

exports.importInterceptors = function importInterceptors() {
  return [
${interceptorRequires}
  ];
};
`;
}
function hashEntrypoint(options) {
  const content = JSON.stringify({
    workflowsPath: options.workflowsPath,
    workflowInterceptorModules: options.workflowInterceptorModules,
    payloadConverterPath: options.payloadConverterPath,
    failureConverterPath: options.failureConverterPath
  });
  if (typeof globalThis.Bun?.hash === "function") {
    return Bun.hash(content).toString(16).slice(0, 16);
  }
  return createHash2("sha256").update(content).digest("hex").slice(0, 16);
}

// src/errors.ts
class WorkflowBundleError extends Error {
  code;
  context;
  constructor(code, context = {}) {
    const message = formatErrorMessage(code, context);
    super(message);
    this.name = "WorkflowBundleError";
    this.code = code;
    this.context = context;
    Object.setPrototypeOf(this, WorkflowBundleError.prototype);
  }
}
function formatErrorMessage(code, context) {
  const parts = [];
  switch (code) {
    case "FORBIDDEN_MODULES":
      parts.push("Your Workflow code (or a library used by your Workflow code) is importing disallowed modules:");
      if (context.modules) {
        parts.push(context.modules.map((m) => `  - '${m}'`).join(`
`));
      }
      if (context.details) {
        parts.push("", context.details);
      }
      parts.push("", "These modules can't be used in workflow context as they might break determinism.");
      break;
    case "DYNAMIC_IMPORT":
      parts.push("Dynamic imports are not supported in workflow code.", "", "Workflow code must have static imports so that all dependencies can be bundled.");
      if (context.details) {
        parts.push("", context.details);
      }
      break;
    case "RESOLUTION_FAILED":
      parts.push("Failed to resolve module import.");
      if (context.modules && context.modules.length > 0) {
        parts.push(`  Module: '${context.modules[0]}'`);
      }
      if (context.details) {
        parts.push("", context.details);
      }
      break;
    case "IGNORED_MODULE_USED":
      parts.push("A module that was marked as ignored was executed at runtime.");
      if (context.modules && context.modules.length > 0) {
        parts.push(`  Module: '${context.modules[0]}'`);
      }
      parts.push("", "This indicates the module is actually used in workflow code.");
      break;
    case "CONFIG_INVALID":
      parts.push("Invalid bundler configuration:");
      if (context.violations) {
        parts.push(context.violations.map((v) => `  - ${v}`).join(`
`));
      }
      break;
    case "BUILD_FAILED":
      parts.push("Bundle build failed.");
      if (context.details) {
        parts.push("", context.details);
      }
      break;
    case "ENTRYPOINT_NOT_FOUND":
      parts.push("Workflow entrypoint not found.");
      if (context.details) {
        parts.push("", context.details);
      }
      break;
  }
  if (context.dependencyChain && context.dependencyChain.length > 0) {
    parts.push("", "Dependency chain:");
    parts.push(context.dependencyChain.map((dep, i) => `  ${" ".repeat(i * 2)}→ ${dep}`).join(`
`));
  }
  if (context.hint) {
    parts.push("", `HINT: ${context.hint}`);
  } else {
    const defaultHint = getDefaultHint(code);
    if (defaultHint) {
      parts.push("", `HINT: ${defaultHint}`);
    }
  }
  return parts.join(`
`);
}
function getDefaultHint(code) {
  switch (code) {
    case "FORBIDDEN_MODULES":
      return `Consider the following options:
` + " • Make sure that activity code is not imported from workflow code. Use `import type` to import activity function signatures.\n" + ` • Move code that has non-deterministic behaviour to activities.
` + ` • If you know for sure that a disallowed module will not be used at runtime, add its name to 'ignoreModules'.
` + "See also: https://docs.temporal.io/typescript/determinism";
    case "DYNAMIC_IMPORT":
      return "Replace dynamic imports (import() or require with variables) with static imports.";
    case "RESOLUTION_FAILED":
      return "Check that the module is installed and the import path is correct.";
    case "IGNORED_MODULE_USED":
      return "Move this usage to an Activity or remove it from 'ignoreModules'.";
    case "CONFIG_INVALID":
      return "Review the bundler configuration and fix the listed violations.";
    case "BUILD_FAILED":
      return "Check the error details above for more information.";
    case "ENTRYPOINT_NOT_FOUND":
      return "Verify that workflowsPath points to a valid file or directory.";
    default:
      return;
  }
}

// src/esbuild-plugin.ts
import { readFileSync as readFileSync2 } from "node:fs";
import { builtinModules as builtinModules2 } from "node:module";

// src/alternatives.ts
var FORBIDDEN_ALTERNATIVES = {
  "crypto.randomUUID": {
    forbidden: "crypto.randomUUID()",
    replacement: "workflow.uuid4()",
    importFrom: "@temporalio/workflow",
    reason: "crypto.randomUUID() generates random UUIDs that differ between replays.",
    example: `import { uuid4 } from '@temporalio/workflow';
const id = uuid4();`
  },
  "Date.now": {
    forbidden: "Date.now()",
    replacement: "workflow.currentTime()",
    importFrom: "@temporalio/workflow",
    reason: "Date.now() returns current time which changes between replays."
  },
  "new Date()": {
    forbidden: "new Date()",
    replacement: "new Date(workflow.currentTime())",
    importFrom: "@temporalio/workflow",
    reason: "new Date() uses current time which changes between replays."
  },
  "Math.random": {
    forbidden: "Math.random()",
    replacement: "workflow.random()",
    importFrom: "@temporalio/workflow",
    reason: "Math.random() generates different values on each replay."
  },
  setTimeout: {
    forbidden: "setTimeout()",
    replacement: "workflow.sleep()",
    importFrom: "@temporalio/workflow",
    reason: "Native timers are not replay-safe.",
    example: `import { sleep } from '@temporalio/workflow';
await sleep('1 second');`
  },
  setInterval: {
    forbidden: "setInterval()",
    replacement: "workflow.sleep() in a loop",
    importFrom: "@temporalio/workflow",
    reason: "Native intervals are not replay-safe."
  },
  fetch: {
    forbidden: "fetch()",
    replacement: "Activity",
    importFrom: "@temporalio/workflow",
    reason: "Network requests may return different results on replay.",
    example: "Move fetch calls to an Activity function and call via proxyActivities()."
  },
  "crypto.randomBytes": {
    forbidden: "crypto.randomBytes()",
    replacement: "Activity or workflow.random()",
    importFrom: "@temporalio/workflow",
    reason: "Generates random data that differs between replays."
  },
  fs: {
    forbidden: "fs (file system)",
    replacement: "Activity",
    importFrom: "@temporalio/workflow",
    reason: "File system operations are side effects that break replay."
  },
  child_process: {
    forbidden: "child_process",
    replacement: "Activity",
    importFrom: "@temporalio/workflow",
    reason: "Spawning processes is a side effect that breaks replay."
  }
};
function getAlternative(pattern) {
  if (FORBIDDEN_ALTERNATIVES[pattern]) {
    return FORBIDDEN_ALTERNATIVES[pattern];
  }
  for (const [key, alt] of Object.entries(FORBIDDEN_ALTERNATIVES)) {
    if (pattern.includes(key) || key.includes(pattern)) {
      return alt;
    }
  }
  return;
}
function formatAlternative(alt) {
  let message = `Use ${alt.replacement} from ${alt.importFrom} instead.`;
  if (alt.example) {
    message += `

Example:
${alt.example}`;
  }
  return message;
}

// src/policy.ts
import { builtinModules } from "node:module";
var ALLOWED_BUILTINS = ["assert", "url", "util"];
function getDefaultForbiddenModules() {
  const disallowedBuiltins = builtinModules.filter((m) => !ALLOWED_BUILTINS.includes(m));
  return [
    ...disallowedBuiltins,
    "@temporalio/activity",
    "@temporalio/client",
    "@temporalio/worker",
    "@temporalio/common/lib/internal-non-workflow",
    "@temporalio/interceptors-opentelemetry/lib/client",
    "@temporalio/interceptors-opentelemetry/lib/worker",
    "@temporalio/testing",
    "@temporalio/core-bridge"
  ];
}
var cachedPolicy;
function loadDeterminismPolicy() {
  if (cachedPolicy)
    return cachedPolicy;
  try {
    const bundlerModule = __require("@temporalio/worker/lib/workflow/bundler");
    const { disallowedModules, allowedBuiltinModules } = bundlerModule;
    if (Array.isArray(disallowedModules) && Array.isArray(allowedBuiltinModules) && disallowedModules.every((m) => typeof m === "string") && allowedBuiltinModules.every((m) => typeof m === "string")) {
      cachedPolicy = {
        allowed: allowedBuiltinModules,
        forbidden: disallowedModules
      };
      return cachedPolicy;
    }
  } catch {}
  cachedPolicy = {
    allowed: [...ALLOWED_BUILTINS],
    forbidden: getDefaultForbiddenModules()
  };
  return cachedPolicy;
}
function normalizeSpecifier(spec) {
  return spec.startsWith("node:") ? spec.slice(5) : spec;
}
var moduleSetCache = new WeakMap;
function getModuleSet(modules) {
  let set = moduleSetCache.get(modules);
  if (!set) {
    set = new Set(modules);
    moduleSetCache.set(modules, set);
  }
  return set;
}
function moduleMatches(userModule, modules) {
  const normalized = normalizeSpecifier(userModule);
  const exactSet = getModuleSet(modules);
  if (exactSet.has(normalized))
    return true;
  const slashIndex = normalized.indexOf("/");
  if (slashIndex === -1)
    return false;
  if (normalized[0] === "@") {
    const secondSlash = normalized.indexOf("/", slashIndex + 1);
    if (secondSlash !== -1) {
      return exactSet.has(normalized.slice(0, secondSlash));
    }
    return false;
  }
  return exactSet.has(normalized.slice(0, slashIndex));
}
function isAllowedBuiltin(module) {
  const normalized = normalizeSpecifier(module);
  return ALLOWED_BUILTINS.some((allowed) => normalized === allowed || normalized.startsWith(`${allowed}/`));
}
function isForbidden(module, policy) {
  return moduleMatches(module, policy.forbidden);
}
var MODULE_OVERRIDE_PATHS = new Map;
function initModuleOverridePaths() {
  for (const mod of ALLOWED_BUILTINS) {
    try {
      const path = __require.resolve(`@temporalio/worker/lib/workflow/module-overrides/${mod}.js`);
      MODULE_OVERRIDE_PATHS.set(mod, path);
    } catch {}
  }
}
initModuleOverridePaths();
function getModuleOverridePath(moduleName) {
  const normalized = normalizeSpecifier(moduleName);
  if (!ALLOWED_BUILTINS.includes(normalized)) {
    throw new Error(`No module override available for '${moduleName}'`);
  }
  const cached = MODULE_OVERRIDE_PATHS.get(normalized);
  if (cached) {
    return cached;
  }
  try {
    const path = __require.resolve(`@temporalio/worker/lib/workflow/module-overrides/${normalized}.js`);
    MODULE_OVERRIDE_PATHS.set(normalized, path);
    return path;
  } catch {
    throw new Error(`Could not find Temporal module override for '${moduleName}'. ` + "Ensure @temporalio/worker is installed and is version 1.14.0 or later.");
  }
}

// src/esbuild-plugin.ts
function createBuiltinPattern() {
  const escaped = builtinModules2.map((m) => m.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  return new RegExp(`^(node:)?(${escaped.join("|")})(/.*)?$`);
}
var BUILTIN_PATTERN = createBuiltinPattern();
function isIgnored(module, ignoreModules) {
  const normalized = normalizeSpecifier(module);
  return ignoreModules.some((m) => normalized === m || normalized.startsWith(`${m}/`));
}
var typeImportPatternCache = new Map;
var namedImportPatternCache = new Map;
var valueImportPatternCache = new Map;
var requirePatternCache = new Map;
function getOrCreatePattern(cache, key, factory) {
  let pattern = cache.get(key);
  if (!pattern) {
    pattern = factory();
    cache.set(key, pattern);
  }
  return pattern;
}
function isTypeOnlyImport(modulePath, importerPath, importerContentsCache) {
  if (!importerPath.match(/\.[mc]?tsx?$/)) {
    return false;
  }
  try {
    let contents = importerContentsCache.get(importerPath);
    if (!contents) {
      contents = readFileSync2(importerPath, "utf-8");
      importerContentsCache.set(importerPath, contents);
    }
    const escapedPath = modulePath.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const typeImportPattern = getOrCreatePattern(typeImportPatternCache, escapedPath, () => new RegExp(`import\\s+type\\s+(?:\\{[^}]*\\}|\\*\\s+as\\s+\\w+)\\s+from\\s+['"]${escapedPath}['"]`));
    const namedImportPattern = getOrCreatePattern(namedImportPatternCache, escapedPath, () => new RegExp(`import\\s+\\{([^}]*)\\}\\s+from\\s+['"]${escapedPath}['"]`, "g"));
    namedImportPattern.lastIndex = 0;
    if (typeImportPattern.test(contents)) {
      return true;
    }
    let match;
    while ((match = namedImportPattern.exec(contents)) !== null) {
      const imports = match[1];
      const importNames = imports.split(",").map((s) => s.trim()).filter(Boolean);
      if (importNames.length === 0) {
        continue;
      }
      const allTypePrefixed = importNames.every((imp) => {
        return imp.startsWith("type ") || imp.startsWith("type\t");
      });
      if (!allTypePrefixed) {
        return false;
      }
    }
    if (typeImportPattern.test(contents)) {
      return true;
    }
    const valueImportPattern = getOrCreatePattern(valueImportPatternCache, escapedPath, () => new RegExp(`import\\s+(?!type\\s)[^'"]*['"]${escapedPath}['"]`));
    const requirePattern = getOrCreatePattern(requirePatternCache, escapedPath, () => new RegExp(`require\\s*\\(\\s*['"]${escapedPath}['"]\\s*\\)`));
    if (requirePattern.test(contents)) {
      return false;
    }
    if (valueImportPattern.test(contents)) {
      const lines = contents.split(`
`);
      for (const line of lines) {
        if (line.includes(modulePath) && line.includes("import")) {
          if (line.match(/import\s+type\s/)) {
            continue;
          }
          const inlineMatch = line.match(/import\s+\{([^}]*)\}/);
          if (inlineMatch) {
            const imports = inlineMatch[1].split(",").map((s) => s.trim()).filter(Boolean);
            const hasValueImport = imports.some((imp) => !imp.startsWith("type ") && !imp.startsWith("type\t"));
            if (hasValueImport) {
              return false;
            }
          } else {
            return false;
          }
        }
      }
    }
    return typeImportPattern.test(contents);
  } catch {
    return false;
  }
}
function createStubModule(errorMessage) {
  const escaped = JSON.stringify(errorMessage);
  return `var handler = {
  get: function(_, prop) {
    if (prop === "__esModule" || prop === "default" || prop === Symbol.toStringTag) return;
    throw new Error(${escaped});
  },
  apply: function() {
    throw new Error(${escaped});
  }
};
var stub = new Proxy(function(){}, handler);
module.exports = stub;
module.exports.__esModule = true;
module.exports.default = stub;
`;
}
function inferLoader(filePath) {
  const ext = filePath.slice(filePath.lastIndexOf("."));
  switch (ext) {
    case ".ts":
    case ".mts":
    case ".cts":
      return "ts";
    case ".tsx":
      return "tsx";
    case ".jsx":
      return "jsx";
    case ".mjs":
    case ".cjs":
    case ".js":
    default:
      return "js";
  }
}
function createTemporalPlugin(options) {
  const { ignoreModules, payloadConverterPath, failureConverterPath } = options;
  const policy = options.policy ?? loadDeterminismPolicy();
  const state = {
    foundProblematicModules: new Map,
    transitiveForbiddenModules: new Map,
    dynamicImports: []
  };
  const importerContentsCache = new Map;
  const plugin = {
    name: "temporal-workflow",
    setup(build) {
      const foundProblematicModules = state.foundProblematicModules;
      build.onResolve({ filter: BUILTIN_PATTERN }, (args) => {
        const normalized = normalizeSpecifier(args.path);
        const baseName = normalized.split("/")[0] ?? normalized;
        if (isAllowedBuiltin(baseName)) {
          try {
            const stubPath = getModuleOverridePath(baseName);
            return { path: stubPath };
          } catch {}
        }
        if (isIgnored(normalized, ignoreModules)) {
          return {
            path: normalized,
            namespace: "temporal-ignored"
          };
        }
        if (args.importer && isTypeOnlyImport(args.path, args.importer, importerContentsCache)) {
          return {
            path: normalized,
            namespace: "temporal-type-only"
          };
        }
        const importer = args.importer || "unknown";
        if (importer.includes("/node_modules/") || importer.includes("\\node_modules\\")) {
          state.transitiveForbiddenModules.set(normalized, importer);
        } else {
          foundProblematicModules.set(normalized, importer);
        }
        return {
          path: normalized,
          namespace: "temporal-forbidden"
        };
      });
      build.onResolve({ filter: /^__temporal_custom_payload_converter$/ }, () => {
        if (payloadConverterPath) {
          return { path: payloadConverterPath };
        }
        return {
          path: "__temporal_custom_payload_converter",
          namespace: "temporal-converter-stub"
        };
      });
      build.onResolve({ filter: /^__temporal_custom_failure_converter$/ }, () => {
        if (failureConverterPath) {
          return { path: failureConverterPath };
        }
        return {
          path: "__temporal_custom_failure_converter",
          namespace: "temporal-converter-stub"
        };
      });
      build.onLoad({ filter: /.*/, namespace: "temporal-converter-stub" }, () => ({
        contents: "module.exports = { payloadConverter: undefined, failureConverter: undefined };",
        loader: "js"
      }));
      build.onResolve({
        filter: /[\\/](?:@temporalio|packages)[\\/]interceptors-opentelemetry[\\/](?:src|lib)[\\/]workflow[\\/]workflow-imports\.[jt]s$/
      }, (args) => {
        const implPath = args.path.replace(/workflow-imports\.[jt]s$/, "workflow-imports-impl.js");
        return { path: implPath };
      });
      build.onResolve({ filter: /.*/ }, (args) => {
        if (args.path[0] === "." || args.path[0] === "/") {
          return null;
        }
        const normalized = normalizeSpecifier(args.path);
        if (isIgnored(normalized, ignoreModules)) {
          return {
            path: normalized,
            namespace: "temporal-ignored"
          };
        }
        if (isForbidden(normalized, policy)) {
          if (args.importer && isTypeOnlyImport(args.path, args.importer, importerContentsCache)) {
            return {
              path: normalized,
              namespace: "temporal-type-only"
            };
          }
          const importer = args.importer || "unknown";
          if (importer.includes("/node_modules/") || importer.includes("\\node_modules\\")) {
            state.transitiveForbiddenModules.set(normalized, importer);
          } else {
            foundProblematicModules.set(normalized, importer);
          }
          return {
            path: normalized,
            namespace: "temporal-forbidden"
          };
        }
        return null;
      });
      build.onLoad({ filter: /.*/, namespace: "temporal-ignored" }, (args) => ({
        contents: createStubModule(`Module "${args.path}" was ignored during bundling but was executed at runtime. ` + "This indicates the module is actually used in workflow code. " + "Move this usage to an Activity or remove it from 'ignoreModules'."),
        loader: "js"
      }));
      build.onLoad({ filter: /.*/, namespace: "temporal-type-only" }, () => ({
        contents: `// Type-only import - erased at compile time
export default {};`,
        loader: "js"
      }));
      build.onLoad({ filter: /.*/, namespace: "temporal-forbidden" }, (args) => {
        let message = `Module "${args.path}" is forbidden in workflow code as it may break determinism.`;
        const alt = getAlternative(args.path);
        if (alt) {
          message += ` ${formatAlternative(alt)}`;
        }
        return {
          contents: createStubModule(message),
          loader: "js"
        };
      });
      build.onLoad({ filter: /\.[mc]?[jt]sx?$/ }, (args) => {
        if (args.path.includes("node_modules")) {
          return;
        }
        let contents = importerContentsCache.get(args.path);
        if (!contents) {
          contents = readFileSync2(args.path, "utf-8");
          importerContentsCache.set(args.path, contents);
        }
        if (!contents.includes("import(")) {
          const loader = inferLoader(args.path);
          return { contents, loader };
        }
        const dynamicImportPattern = /\bimport\s*\(\s*[^)]+\s*\)/g;
        let match;
        while ((match = dynamicImportPattern.exec(contents)) !== null) {
          const beforeMatch = contents.slice(0, match.index);
          const lastNewline = beforeMatch.lastIndexOf(`
`);
          const linePrefix = beforeMatch.slice(lastNewline + 1);
          if (linePrefix.includes("//")) {
            continue;
          }
          const lastBlockOpen = beforeMatch.lastIndexOf("/*");
          const lastBlockClose = beforeMatch.lastIndexOf("*/");
          if (lastBlockOpen > lastBlockClose) {
            continue;
          }
          let line = 1;
          let lastNewlinePos = -1;
          for (let i = 0;i < beforeMatch.length; i++) {
            if (beforeMatch[i] === `
`) {
              line++;
              lastNewlinePos = i;
            }
          }
          const column = match.index - lastNewlinePos;
          state.dynamicImports.push({
            file: args.path,
            line,
            column
          });
        }
        const loader = inferLoader(args.path);
        return { contents, loader };
      });
      build.onEnd(() => {
        importerContentsCache.clear();
      });
    }
  };
  return { plugin, state };
}

// src/module-isolation.ts
import { existsSync as existsSync2, readFileSync as readFileSync3, statSync } from "node:fs";
import { readFile, stat } from "node:fs/promises";
import { dirname as dirname2, extname, isAbsolute, join as join2, relative, resolve as resolve3 } from "node:path";

// node_modules/@jridgewell/sourcemap-codec/dist/sourcemap-codec.mjs
var comma = 44;
var semicolon = 59;
var chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
var intToChar = new Uint8Array(64);
var charToInt = new Uint8Array(128);
for (let i = 0;i < chars.length; i++) {
  const c = chars.charCodeAt(i);
  intToChar[i] = c;
  charToInt[c] = i;
}
function decodeInteger(reader, relative) {
  let value = 0;
  let shift = 0;
  let integer = 0;
  do {
    const c = reader.next();
    integer = charToInt[c];
    value |= (integer & 31) << shift;
    shift += 5;
  } while (integer & 32);
  const shouldNegate = value & 1;
  value >>>= 1;
  if (shouldNegate) {
    value = -2147483648 | -value;
  }
  return relative + value;
}
function encodeInteger(builder, num, relative) {
  let delta = num - relative;
  delta = delta < 0 ? -delta << 1 | 1 : delta << 1;
  do {
    let clamped = delta & 31;
    delta >>>= 5;
    if (delta > 0)
      clamped |= 32;
    builder.write(intToChar[clamped]);
  } while (delta > 0);
  return num;
}
function hasMoreVlq(reader, max) {
  if (reader.pos >= max)
    return false;
  return reader.peek() !== comma;
}
var bufLength = 1024 * 16;
var td = typeof TextDecoder !== "undefined" ? /* @__PURE__ */ new TextDecoder : typeof Buffer !== "undefined" ? {
  decode(buf) {
    const out = Buffer.from(buf.buffer, buf.byteOffset, buf.byteLength);
    return out.toString();
  }
} : {
  decode(buf) {
    let out = "";
    for (let i = 0;i < buf.length; i++) {
      out += String.fromCharCode(buf[i]);
    }
    return out;
  }
};
var StringWriter = class {
  constructor() {
    this.pos = 0;
    this.out = "";
    this.buffer = new Uint8Array(bufLength);
  }
  write(v) {
    const { buffer } = this;
    buffer[this.pos++] = v;
    if (this.pos === bufLength) {
      this.out += td.decode(buffer);
      this.pos = 0;
    }
  }
  flush() {
    const { buffer, out, pos } = this;
    return pos > 0 ? out + td.decode(buffer.subarray(0, pos)) : out;
  }
};
var StringReader = class {
  constructor(buffer) {
    this.pos = 0;
    this.buffer = buffer;
  }
  next() {
    return this.buffer.charCodeAt(this.pos++);
  }
  peek() {
    return this.buffer.charCodeAt(this.pos);
  }
  indexOf(char) {
    const { buffer, pos } = this;
    const idx = buffer.indexOf(char, pos);
    return idx === -1 ? buffer.length : idx;
  }
};
function decode(mappings) {
  const { length } = mappings;
  const reader = new StringReader(mappings);
  const decoded = [];
  let genColumn = 0;
  let sourcesIndex = 0;
  let sourceLine = 0;
  let sourceColumn = 0;
  let namesIndex = 0;
  do {
    const semi = reader.indexOf(";");
    const line = [];
    let sorted = true;
    let lastCol = 0;
    genColumn = 0;
    while (reader.pos < semi) {
      let seg;
      genColumn = decodeInteger(reader, genColumn);
      if (genColumn < lastCol)
        sorted = false;
      lastCol = genColumn;
      if (hasMoreVlq(reader, semi)) {
        sourcesIndex = decodeInteger(reader, sourcesIndex);
        sourceLine = decodeInteger(reader, sourceLine);
        sourceColumn = decodeInteger(reader, sourceColumn);
        if (hasMoreVlq(reader, semi)) {
          namesIndex = decodeInteger(reader, namesIndex);
          seg = [genColumn, sourcesIndex, sourceLine, sourceColumn, namesIndex];
        } else {
          seg = [genColumn, sourcesIndex, sourceLine, sourceColumn];
        }
      } else {
        seg = [genColumn];
      }
      line.push(seg);
      reader.pos++;
    }
    if (!sorted)
      sort(line);
    decoded.push(line);
    reader.pos = semi + 1;
  } while (reader.pos <= length);
  return decoded;
}
function sort(line) {
  line.sort(sortComparator);
}
function sortComparator(a, b) {
  return a[0] - b[0];
}
function encode(decoded) {
  const writer = new StringWriter;
  let sourcesIndex = 0;
  let sourceLine = 0;
  let sourceColumn = 0;
  let namesIndex = 0;
  for (let i = 0;i < decoded.length; i++) {
    const line = decoded[i];
    if (i > 0)
      writer.write(semicolon);
    if (line.length === 0)
      continue;
    let genColumn = 0;
    for (let j = 0;j < line.length; j++) {
      const segment = line[j];
      if (j > 0)
        writer.write(comma);
      genColumn = encodeInteger(writer, segment[0], genColumn);
      if (segment.length === 1)
        continue;
      sourcesIndex = encodeInteger(writer, segment[1], sourcesIndex);
      sourceLine = encodeInteger(writer, segment[2], sourceLine);
      sourceColumn = encodeInteger(writer, segment[3], sourceColumn);
      if (segment.length === 4)
        continue;
      namesIndex = encodeInteger(writer, segment[4], namesIndex);
    }
  }
  return writer.flush();
}

// node_modules/@jridgewell/resolve-uri/dist/resolve-uri.mjs
var schemeRegex = /^[\w+.-]+:\/\//;
var urlRegex = /^([\w+.-]+:)\/\/([^@/#?]*@)?([^:/#?]*)(:\d+)?(\/[^#?]*)?(\?[^#]*)?(#.*)?/;
var fileRegex = /^file:(?:\/\/((?![a-z]:)[^/#?]*)?)?(\/?[^#?]*)(\?[^#]*)?(#.*)?/i;
function isAbsoluteUrl(input) {
  return schemeRegex.test(input);
}
function isSchemeRelativeUrl(input) {
  return input.startsWith("//");
}
function isAbsolutePath(input) {
  return input.startsWith("/");
}
function isFileUrl(input) {
  return input.startsWith("file:");
}
function isRelative(input) {
  return /^[.?#]/.test(input);
}
function parseAbsoluteUrl(input) {
  const match = urlRegex.exec(input);
  return makeUrl(match[1], match[2] || "", match[3], match[4] || "", match[5] || "/", match[6] || "", match[7] || "");
}
function parseFileUrl(input) {
  const match = fileRegex.exec(input);
  const path = match[2];
  return makeUrl("file:", "", match[1] || "", "", isAbsolutePath(path) ? path : "/" + path, match[3] || "", match[4] || "");
}
function makeUrl(scheme, user, host, port, path, query, hash) {
  return {
    scheme,
    user,
    host,
    port,
    path,
    query,
    hash,
    type: 7
  };
}
function parseUrl(input) {
  if (isSchemeRelativeUrl(input)) {
    const url = parseAbsoluteUrl("http:" + input);
    url.scheme = "";
    url.type = 6;
    return url;
  }
  if (isAbsolutePath(input)) {
    const url = parseAbsoluteUrl("http://foo.com" + input);
    url.scheme = "";
    url.host = "";
    url.type = 5;
    return url;
  }
  if (isFileUrl(input))
    return parseFileUrl(input);
  if (isAbsoluteUrl(input))
    return parseAbsoluteUrl(input);
  const url = parseAbsoluteUrl("http://foo.com/" + input);
  url.scheme = "";
  url.host = "";
  url.type = input ? input.startsWith("?") ? 3 : input.startsWith("#") ? 2 : 4 : 1;
  return url;
}
function stripPathFilename(path) {
  if (path.endsWith("/.."))
    return path;
  const index = path.lastIndexOf("/");
  return path.slice(0, index + 1);
}
function mergePaths(url, base) {
  normalizePath(base, base.type);
  if (url.path === "/") {
    url.path = base.path;
  } else {
    url.path = stripPathFilename(base.path) + url.path;
  }
}
function normalizePath(url, type) {
  const rel = type <= 4;
  const pieces = url.path.split("/");
  let pointer = 1;
  let positive = 0;
  let addTrailingSlash = false;
  for (let i = 1;i < pieces.length; i++) {
    const piece = pieces[i];
    if (!piece) {
      addTrailingSlash = true;
      continue;
    }
    addTrailingSlash = false;
    if (piece === ".")
      continue;
    if (piece === "..") {
      if (positive) {
        addTrailingSlash = true;
        positive--;
        pointer--;
      } else if (rel) {
        pieces[pointer++] = piece;
      }
      continue;
    }
    pieces[pointer++] = piece;
    positive++;
  }
  let path = "";
  for (let i = 1;i < pointer; i++) {
    path += "/" + pieces[i];
  }
  if (!path || addTrailingSlash && !path.endsWith("/..")) {
    path += "/";
  }
  url.path = path;
}
function resolve2(input, base) {
  if (!input && !base)
    return "";
  const url = parseUrl(input);
  let inputType = url.type;
  if (base && inputType !== 7) {
    const baseUrl = parseUrl(base);
    const baseType = baseUrl.type;
    switch (inputType) {
      case 1:
        url.hash = baseUrl.hash;
      case 2:
        url.query = baseUrl.query;
      case 3:
      case 4:
        mergePaths(url, baseUrl);
      case 5:
        url.user = baseUrl.user;
        url.host = baseUrl.host;
        url.port = baseUrl.port;
      case 6:
        url.scheme = baseUrl.scheme;
    }
    if (baseType > inputType)
      inputType = baseType;
  }
  normalizePath(url, inputType);
  const queryHash = url.query + url.hash;
  switch (inputType) {
    case 2:
    case 3:
      return queryHash;
    case 4: {
      const path = url.path.slice(1);
      if (!path)
        return queryHash || ".";
      if (isRelative(base || input) && !isRelative(path)) {
        return "./" + path + queryHash;
      }
      return path + queryHash;
    }
    case 5:
      return url.path + queryHash;
    default:
      return url.scheme + "//" + url.user + url.host + url.port + url.path + queryHash;
  }
}

// node_modules/@jridgewell/trace-mapping/dist/trace-mapping.mjs
function stripFilename(path) {
  if (!path)
    return "";
  const index = path.lastIndexOf("/");
  return path.slice(0, index + 1);
}
function resolver(mapUrl, sourceRoot) {
  const from = stripFilename(mapUrl);
  const prefix = sourceRoot ? sourceRoot + "/" : "";
  return (source) => resolve2(prefix + (source || ""), from);
}
var COLUMN = 0;
var SOURCES_INDEX = 1;
var SOURCE_LINE = 2;
var SOURCE_COLUMN = 3;
var NAMES_INDEX = 4;
function maybeSort(mappings, owned) {
  const unsortedIndex = nextUnsortedSegmentLine(mappings, 0);
  if (unsortedIndex === mappings.length)
    return mappings;
  if (!owned)
    mappings = mappings.slice();
  for (let i = unsortedIndex;i < mappings.length; i = nextUnsortedSegmentLine(mappings, i + 1)) {
    mappings[i] = sortSegments(mappings[i], owned);
  }
  return mappings;
}
function nextUnsortedSegmentLine(mappings, start) {
  for (let i = start;i < mappings.length; i++) {
    if (!isSorted(mappings[i]))
      return i;
  }
  return mappings.length;
}
function isSorted(line) {
  for (let j = 1;j < line.length; j++) {
    if (line[j][COLUMN] < line[j - 1][COLUMN]) {
      return false;
    }
  }
  return true;
}
function sortSegments(line, owned) {
  if (!owned)
    line = line.slice();
  return line.sort(sortComparator2);
}
function sortComparator2(a, b) {
  return a[COLUMN] - b[COLUMN];
}
var found = false;
function binarySearch(haystack, needle, low, high) {
  while (low <= high) {
    const mid = low + (high - low >> 1);
    const cmp = haystack[mid][COLUMN] - needle;
    if (cmp === 0) {
      found = true;
      return mid;
    }
    if (cmp < 0) {
      low = mid + 1;
    } else {
      high = mid - 1;
    }
  }
  found = false;
  return low - 1;
}
function upperBound(haystack, needle, index) {
  for (let i = index + 1;i < haystack.length; index = i++) {
    if (haystack[i][COLUMN] !== needle)
      break;
  }
  return index;
}
function lowerBound(haystack, needle, index) {
  for (let i = index - 1;i >= 0; index = i--) {
    if (haystack[i][COLUMN] !== needle)
      break;
  }
  return index;
}
function memoizedState() {
  return {
    lastKey: -1,
    lastNeedle: -1,
    lastIndex: -1
  };
}
function memoizedBinarySearch(haystack, needle, state, key) {
  const { lastKey, lastNeedle, lastIndex } = state;
  let low = 0;
  let high = haystack.length - 1;
  if (key === lastKey) {
    if (needle === lastNeedle) {
      found = lastIndex !== -1 && haystack[lastIndex][COLUMN] === needle;
      return lastIndex;
    }
    if (needle >= lastNeedle) {
      low = lastIndex === -1 ? 0 : lastIndex;
    } else {
      high = lastIndex;
    }
  }
  state.lastKey = key;
  state.lastNeedle = needle;
  return state.lastIndex = binarySearch(haystack, needle, low, high);
}
function parse(map) {
  return typeof map === "string" ? JSON.parse(map) : map;
}
var LINE_GTR_ZERO = "`line` must be greater than 0 (lines start at line 1)";
var COL_GTR_EQ_ZERO = "`column` must be greater than or equal to 0 (columns start at column 0)";
var LEAST_UPPER_BOUND = -1;
var GREATEST_LOWER_BOUND = 1;
var TraceMap = class {
  constructor(map, mapUrl) {
    const isString = typeof map === "string";
    if (!isString && map._decodedMemo)
      return map;
    const parsed = parse(map);
    const { version, file, names, sourceRoot, sources, sourcesContent } = parsed;
    this.version = version;
    this.file = file;
    this.names = names || [];
    this.sourceRoot = sourceRoot;
    this.sources = sources;
    this.sourcesContent = sourcesContent;
    this.ignoreList = parsed.ignoreList || parsed.x_google_ignoreList || undefined;
    const resolve = resolver(mapUrl, sourceRoot);
    this.resolvedSources = sources.map(resolve);
    const { mappings } = parsed;
    if (typeof mappings === "string") {
      this._encoded = mappings;
      this._decoded = undefined;
    } else if (Array.isArray(mappings)) {
      this._encoded = undefined;
      this._decoded = maybeSort(mappings, isString);
    } else if (parsed.sections) {
      throw new Error(`TraceMap passed sectioned source map, please use FlattenMap export instead`);
    } else {
      throw new Error(`invalid source map: ${JSON.stringify(parsed)}`);
    }
    this._decodedMemo = memoizedState();
    this._bySources = undefined;
    this._bySourceMemos = undefined;
  }
};
function cast(map) {
  return map;
}
function decodedMappings(map) {
  var _a;
  return (_a = cast(map))._decoded || (_a._decoded = decode(cast(map)._encoded));
}
function originalPositionFor(map, needle) {
  let { line, column, bias } = needle;
  line--;
  if (line < 0)
    throw new Error(LINE_GTR_ZERO);
  if (column < 0)
    throw new Error(COL_GTR_EQ_ZERO);
  const decoded = decodedMappings(map);
  if (line >= decoded.length)
    return OMapping(null, null, null, null);
  const segments = decoded[line];
  const index = traceSegmentInternal(segments, cast(map)._decodedMemo, line, column, bias || GREATEST_LOWER_BOUND);
  if (index === -1)
    return OMapping(null, null, null, null);
  const segment = segments[index];
  if (segment.length === 1)
    return OMapping(null, null, null, null);
  const { names, resolvedSources } = map;
  return OMapping(resolvedSources[segment[SOURCES_INDEX]], segment[SOURCE_LINE] + 1, segment[SOURCE_COLUMN], segment.length === 5 ? names[segment[NAMES_INDEX]] : null);
}
function OMapping(source, line, column, name) {
  return { source, line, column, name };
}
function traceSegmentInternal(segments, memo, line, column, bias) {
  let index = memoizedBinarySearch(segments, column, memo, line);
  if (found) {
    index = (bias === LEAST_UPPER_BOUND ? upperBound : lowerBound)(segments, column, index);
  } else if (bias === LEAST_UPPER_BOUND)
    index++;
  if (index === -1 || index === segments.length)
    return -1;
  return index;
}

// node_modules/es-module-lexer/dist/lexer.js
var ImportType;
(function(A) {
  A[A.Static = 1] = "Static", A[A.Dynamic = 2] = "Dynamic", A[A.ImportMeta = 3] = "ImportMeta", A[A.StaticSourcePhase = 4] = "StaticSourcePhase", A[A.DynamicSourcePhase = 5] = "DynamicSourcePhase", A[A.StaticDeferPhase = 6] = "StaticDeferPhase", A[A.DynamicDeferPhase = 7] = "DynamicDeferPhase";
})(ImportType || (ImportType = {}));
var A = new Uint8Array(new Uint16Array([1]).buffer)[0] === 1;
function parse2(E, g = "@") {
  if (!C)
    return init.then(() => parse2(E));
  const I = E.length + 1, w = (C.__heap_base.value || C.__heap_base) + 4 * I - C.memory.buffer.byteLength;
  w > 0 && C.memory.grow(Math.ceil(w / 65536));
  const K = C.sa(I - 1);
  if ((A ? B : Q)(E, new Uint16Array(C.memory.buffer, K, I)), !C.parse())
    throw Object.assign(new Error(`Parse error ${g}:${E.slice(0, C.e()).split(`
`).length}:${C.e() - E.lastIndexOf(`
`, C.e() - 1)}`), { idx: C.e() });
  const o = [], D = [];
  for (;C.ri(); ) {
    const A = C.is(), Q = C.ie(), B = C.it(), g = C.ai(), I = C.id(), w = C.ss(), K = C.se();
    let D;
    C.ip() && (D = k(E.slice(I === -1 ? A - 1 : A, I === -1 ? Q + 1 : Q))), o.push({ n: D, t: B, s: A, e: Q, ss: w, se: K, d: I, a: g });
  }
  for (;C.re(); ) {
    const A = C.es(), Q = C.ee(), B = C.els(), g = C.ele(), I = E.slice(A, Q), w = I[0], K = B < 0 ? undefined : E.slice(B, g), o = K ? K[0] : "";
    D.push({ s: A, e: Q, ls: B, le: g, n: w === '"' || w === "'" ? k(I) : I, ln: o === '"' || o === "'" ? k(K) : K });
  }
  function k(A) {
    try {
      return (0, eval)(A);
    } catch (A) {}
  }
  return [o, D, !!C.f(), !!C.ms()];
}
function Q(A, Q) {
  const B = A.length;
  let C = 0;
  for (;C < B; ) {
    const B = A.charCodeAt(C);
    Q[C++] = (255 & B) << 8 | B >>> 8;
  }
}
function B(A, Q) {
  const B = A.length;
  let C = 0;
  for (;C < B; )
    Q[C] = A.charCodeAt(C++);
}
var C;
var E = () => {
  return A = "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GzYCHAtBAEEAKAKwCkECajYCsAoCQAJAAkACQEEAECkiAUHhAEYNACABQfcARg0BQQAoArAKIQEMAgtBACgCsAoiAUECakHACEEKEC8NAUEGIQIMAgtBACgCsAoiAS8BAkHpAEcNACABLwEEQfQARw0AQQQhAiABLwEGQegARg0BC0EAIAFBfmo2ArAKDwtBACABIAJBAXRqNgKwCgJAQQEQKUH7AEYNAEEAIAE2ArAKDwtBACgCsAoiACECA0BBACACQQJqNgKwCgJAAkACQEEBECkiAkEiRg0AIAJBJ0cNAUEnEBpBAEEAKAKwCkECajYCsApBARApIQIMAgtBIhAaQQBBACgCsApBAmo2ArAKQQEQKSECDAELIAIQLCECCwJAIAJBOkYNAEEAIAE2ArAKDwtBAEEAKAKwCkECajYCsAoCQEEBECkiAkEiRg0AIAJBJ0YNAEEAIAE2ArAKDwsgAhAaQQBBACgCsApBAmo2ArAKAkACQEEBECkiAkEsRg0AIAJB/QBGDQFBACABNgKwCg8LQQBBACgCsApBAmo2ArAKQQEQKUH9AEYNAEEAKAKwCiECDAELC0EAKALwCSIBIAA2AhAgAUEAKAKwCkECajYCDAttAQJ/AkACQANAAkAgAEH//wNxIgFBd2oiAkEXSw0AQQEgAnRBn4CABHENAgsgAUGgAUYNASAAIQIgARAoDQJBACECQQBBACgCsAoiAEECajYCsAogAC8BAiIADQAMAgsLIAAhAgsgAkH//wNxC6sBAQR/AkACQEEAKAKwCiICLwEAIgNB4QBGDQAgASEEIAAhBQwBC0EAIAJBBGo2ArAKQQEQKSECQQAoArAKIQUCQAJAIAJBIkYNACACQSdGDQAgAhAsGkEAKAKwCiEEDAELIAIQGkEAQQAoArAKQQJqIgQ2ArAKC0EBECkhA0EAKAKwCiECCwJAIAIgBUYNACAFIARBACAAIAAgAUYiAhtBACABIAIbEAILIAMLcgEEf0EAKAKwCiEAQQAoArQKIQECQAJAA0AgAEECaiECIAAgAU8NAQJAAkAgAi8BACIDQaR/ag4CAQQACyACIQAgA0F2ag4EAgEBAgELIABBBGohAAwACwtBACACNgKwChAlQQAPC0EAIAI2ArAKQd0AC0kBA39BACEDAkAgAkUNAAJAA0AgAC0AACIEIAEtAAAiBUcNASABQQFqIQEgAEEBaiEAIAJBf2oiAg0ADAILCyAEIAVrIQMLIAMLC+wBAgBBgAgLzgEAAHgAcABvAHIAdABtAHAAbwByAHQAZgBvAHIAZQB0AGEAbwB1AHIAYwBlAHIAbwBtAHUAbgBjAHQAaQBvAG4AcwBzAGUAcgB0AHYAbwB5AGkAZQBkAGUAbABlAGMAbwBuAHQAaQBuAGkAbgBzAHQAYQBuAHQAeQBiAHIAZQBhAHIAZQB0AHUAcgBkAGUAYgB1AGcAZwBlAGEAdwBhAGkAdABoAHIAdwBoAGkAbABlAGkAZgBjAGEAdABjAGYAaQBuAGEAbABsAGUAbABzAABB0AkLEAEAAAACAAAAAAQAAEA5AAA=", typeof Buffer != "undefined" ? Buffer.from(A, "base64") : Uint8Array.from(atob(A), (A) => A.charCodeAt(0));
  var A;
};
var init = WebAssembly.compile(E()).then(WebAssembly.instantiate).then(({ exports: A }) => {
  C = A;
});

// node_modules/prose-writer/dist/prose-writer.js
class SafeString {
  value;
  constructor(value) {
    this.value = value;
  }
  toString() {
    return this.value;
  }
  valueOf() {
    return this.value;
  }
}
var escapeXmlText = (value) => value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
var escapeMarkdownLineStart = (line) => {
  if (/^\s*#{1,6}\s/.test(line)) {
    return line.replace(/^(\s*)(#{1,6})/, "$1\\$2");
  }
  if (/^\s*>/.test(line)) {
    return line.replace(/^(\s*)>/, "$1\\>");
  }
  if (/^\s*([-+*])\s/.test(line)) {
    return line.replace(/^(\s*)([-+*])/, "$1\\$2");
  }
  if (/^\s*\d+\.\s/.test(line)) {
    return line.replace(/^(\s*)(\d+)\./, "$1$2\\.");
  }
  return line;
};
var escapeMarkdownText = (value) => {
  const escaped = escapeXmlText(value).replace(/([\\`*_~()|!])/g, "\\$1").replace(/\[/g, "\\[").replace(/\]/g, "\\]");
  return escaped.split(`
`).map((line) => escapeMarkdownLineStart(line)).join(`
`);
};
var wrapInlineCode = (value) => {
  const matches = value.match(/`+/g);
  const fenceSize = (matches ? Math.max(...matches.map((m) => m.length)) : 0) + 1;
  const fence = "`".repeat(fenceSize);
  const needsPadding = /^\s|\s$/.test(value);
  const content = needsPadding ? ` ${value} ` : value;
  return `${fence}${content}${fence}`;
};
var escapeLinkDestination = (url) => {
  const encoded = encodeURI(url);
  return encoded.replace(/[()]/g, "\\$&");
};
var sanitizeLinkDestination = (url) => {
  const trimmed = url.trim();
  const lower = trimmed.toLowerCase();
  if (/^[a-z][a-z0-9+.-]*:/.test(lower) && !/^(https?|mailto):/.test(lower)) {
    return "#";
  }
  return escapeLinkDestination(trimmed);
};
var toContentString = (content, trim = "none") => {
  if (content instanceof SafeString) {
    return { value: content.toString(), isTrusted: true };
  }
  if (content instanceof ProseWriter) {
    const raw = content.toString();
    if (trim === "end")
      return { value: raw.trimEnd(), isTrusted: true };
    if (trim === "both")
      return { value: raw.trim(), isTrusted: true };
    return { value: raw, isTrusted: true };
  }
  return { value: String(content), isTrusted: false };
};
var toSafeInlineText = (content) => {
  const { value, isTrusted } = toContentString(content, "both");
  return isTrusted ? value : escapeMarkdownText(value);
};
var asSafeString = (value) => new SafeString(value);
var safeBold = (content) => asSafeString(`**${toSafeInlineText(content)}**`);
var safeItalic = (content) => asSafeString(`*${toSafeInlineText(content)}*`);
var safeStrike = (content) => asSafeString(`~~${toSafeInlineText(content)}~~`);
var safeInlineCode = (content) => {
  const { value } = toContentString(content, "both");
  return asSafeString(wrapInlineCode(value));
};
var safeLink = (text, url) => {
  const { value, isTrusted } = toContentString(text, "both");
  const safeText = isTrusted ? value : escapeMarkdownText(value);
  const safeUrl = sanitizeLinkDestination(url);
  return asSafeString(`[${safeText}](${safeUrl})`);
};
var safeImage = (alt, url) => {
  const { value, isTrusted } = toContentString(alt, "both");
  const safeAlt = isTrusted ? value : escapeMarkdownText(value);
  const safeUrl = sanitizeLinkDestination(url);
  return asSafeString(`![${safeAlt}](${safeUrl})`);
};
var formatValidationIssues = (issues) => {
  if (issues.length === 0) {
    return "No validation issues were provided.";
  }
  return issues.map((issue, index) => {
    const path = issue.path ? `${issue.path}: ` : "";
    return `${index + 1}. ${path}${issue.message}`;
  }).join(`
`);
};

class ValidationError extends Error {
  format;
  issues;
  constructor(format, issues, label) {
    const title = label ?? `${format.toUpperCase()} validation failed`;
    super(`${title}
${formatValidationIssues(issues)}`);
    this.name = "ValidationError";
    this.format = format;
    this.issues = issues;
  }
}
class ProseWriter {
  parts = [];
  _skipNextPadding = false;
  safeMode;
  constructor(content, options = {}) {
    this.safeMode = options.safe ?? false;
    if (content !== undefined) {
      this.parts.push(content.endsWith(`
`) ? content : content + `
`);
    }
  }
  createChildWriter() {
    return new ProseWriter(undefined, { safe: this.safeMode });
  }
  write(...content) {
    const joined = content.map((c) => {
      const { value, isTrusted } = toContentString(c, "end");
      if (this.safeMode && !isTrusted) {
        return escapeMarkdownText(value);
      }
      return value;
    }).join(" ");
    if (this.parts.length === 0 && joined.length === 0) {
      return this;
    }
    const p = this.padding;
    this.parts.push(p + joined.trim() + `
`);
    return this;
  }
  unorderedList(...args) {
    if (args.length === 1 && typeof args[0] === "function") {
      const { builder, getItems } = this.createListBuilder();
      args[0](builder);
      const items = getItems();
      const listContent = items.map((item) => {
        if (item instanceof ProseWriter) {
          return item.toString().trimEnd().split(`
`).map((line) => `  ${line}`).join(`
`);
        }
        return `- ${item}`;
      }).join(`
`);
      this.parts.push(`${this.padding}${listContent}

`);
      return this;
    }
    const items = args;
    const listContent = items.map((item) => {
      if (item instanceof ProseWriter) {
        return item.toString().trimEnd().split(`
`).map((line) => `  ${line}`).join(`
`);
      }
      const { value, isTrusted } = toContentString(item);
      const text = this.safeMode && !isTrusted ? escapeMarkdownText(value) : value;
      return `- ${text}`;
    }).join(`
`);
    this.parts.push(`${this.padding}${listContent}

`);
    return this;
  }
  list(...args) {
    if (args.length === 1 && typeof args[0] === "function") {
      return this.unorderedList(args[0]);
    }
    return this.unorderedList(...args);
  }
  orderedList(...args) {
    if (args.length === 1 && typeof args[0] === "function") {
      const { builder, getItems } = this.createListBuilder();
      args[0](builder);
      let index = 1;
      const items = getItems();
      const listContent = items.map((item) => {
        if (item instanceof ProseWriter) {
          return item.toString().trimEnd().split(`
`).map((line) => `  ${line}`).join(`
`);
        }
        return `${index++}. ${item}`;
      }).join(`
`);
      this.parts.push(`${this.padding}${listContent}

`);
      return this;
    }
    let index = 1;
    const items = args;
    const listContent = items.map((item) => {
      if (item instanceof ProseWriter) {
        return item.toString().trimEnd().split(`
`).map((line) => `  ${line}`).join(`
`);
      }
      const { value, isTrusted } = toContentString(item);
      const text = this.safeMode && !isTrusted ? escapeMarkdownText(value) : value;
      return `${index++}. ${text}`;
    }).join(`
`);
    this.parts.push(`${this.padding}${listContent}

`);
    return this;
  }
  tasks(...args) {
    if (args.length === 1 && typeof args[0] === "function") {
      const { builder, getItems } = this.createListBuilder();
      args[0](builder);
      const items = getItems();
      const listContent = items.map((item) => {
        if (item instanceof ProseWriter) {
          return item.toString().trimEnd().split(`
`).map((line) => `  ${line}`).join(`
`);
        }
        return `- ${item}`;
      }).join(`
`);
      this.parts.push(`${this.padding}${listContent}

`);
      return this;
    }
    const items = args.map((arg) => {
      if (Array.isArray(arg) && arg.length === 2 && typeof arg[1] === "boolean") {
        const [content, checked] = arg;
        const checkbox = checked ? "[x] " : "[ ] ";
        const text = this.createChildWriter().write(content).toString().trimEnd();
        return checkbox + text;
      }
      const checkbox = "[ ] ";
      const text = this.createChildWriter().write(arg).toString().trimEnd();
      return checkbox + text;
    });
    const listContent = items.map((item) => `- ${item}`).join(`
`);
    this.parts.push(`${this.padding}${listContent}

`);
    return this;
  }
  callout(type, content) {
    let contentString;
    if (typeof content === "function") {
      const writer = this.createChildWriter();
      content(writer.enhanced);
      contentString = writer.toString().trimEnd();
    } else {
      const { value, isTrusted } = toContentString(content);
      contentString = this.safeMode && !isTrusted ? escapeMarkdownText(value) : value;
    }
    const lines = contentString.split(`
`);
    const alertLines = [`[!${type.toUpperCase()}]`, ...lines];
    const alertContent = alertLines.map((line) => `> ${line}`).join(`
`);
    this.parts.push(`${this.padding}${alertContent}

`);
    return this;
  }
  heading(level, ...content) {
    const hashes = "#".repeat(level);
    const joined = content.map((part) => {
      const { value, isTrusted } = toContentString(part);
      if (this.safeMode && !isTrusted) {
        return escapeMarkdownText(value);
      }
      return value;
    }).join(" ");
    this.parts.push(`${this.padding}${hashes} ${joined}

`);
    return this;
  }
  blockquote(...lines) {
    const quotedLines = lines.map((line) => {
      const { value, isTrusted } = toContentString(line);
      if (this.safeMode && !isTrusted) {
        return escapeMarkdownText(value);
      }
      return value;
    }).map((line) => `> ${line}`).join(`
>
`);
    this.parts.push(`${this.padding}${quotedLines}

`);
    return this;
  }
  codeblock(language, content) {
    let code;
    if (typeof content === "function") {
      const writer = new ProseWriter;
      content(writer.enhanced);
      code = writer.toString().trim();
    } else {
      code = content;
    }
    this.parts.push(`${this.padding}\`\`\`${language}
${code}
\`\`\`

`);
    return this;
  }
  get separator() {
    this.parts.push(`${this.padding}---

`);
    return this;
  }
  json(data, options = {}) {
    this.validateOutput("json", data, options);
    const jsonString = typeof data === "string" ? data : JSON.stringify(data, null, 2);
    return this.codeblock("json", jsonString);
  }
  append(writer) {
    const content = writer.toString();
    if (content.length > 0) {
      this.parts.push(this.padding + content);
    }
    return this;
  }
  get enhanced() {
    const formatters = this.safeMode ? {
      bold: safeBold,
      italic: safeItalic,
      code: safeInlineCode,
      inline: safeInlineCode,
      link: safeLink,
      strike: safeStrike,
      image: safeImage
    } : {
      bold,
      italic,
      code,
      inline,
      link,
      strike,
      image
    };
    return new Proxy(this, {
      get(target, prop) {
        if (typeof prop === "string" && prop in formatters) {
          return formatters[prop];
        }
        const val = Reflect.get(target, prop, target);
        if (typeof val === "function") {
          return val.bind(target);
        }
        return val;
      }
    });
  }
  when(condition, builder) {
    if (condition) {
      builder(this.enhanced);
    }
    return this;
  }
  with(builder) {
    builder(this.enhanced);
    return this;
  }
  tag(name, content) {
    let contentString;
    if (typeof content === "function") {
      const writer = this.createChildWriter();
      content(writer.enhanced);
      contentString = writer.toString();
    } else {
      const { value, isTrusted } = toContentString(content);
      if (this.safeMode && !isTrusted) {
        contentString = escapeMarkdownText(value);
      } else {
        contentString = value;
      }
    }
    this.parts.push(`${this.padding}<${name}>
${contentString.trimEnd()}
</${name}>
`);
    return this;
  }
  code(content) {
    const formatted = this.safeMode ? safeInlineCode(content) : code(content);
    this.parts.push(this.padding + formatted + `
`);
    return this;
  }
  section(name, builder, level = 2) {
    const sectionWriter = this.createChildWriter();
    builder(sectionWriter.enhanced);
    const hashes = "#".repeat(level);
    const title = this.safeMode ? escapeMarkdownText(name) : name;
    this.parts.push(`${this.padding}${hashes} ${title}

${sectionWriter.toString()}`);
    return this;
  }
  clone() {
    const cloned = new ProseWriter(undefined, { safe: this.safeMode });
    cloned.parts = [...this.parts];
    return cloned;
  }
  table(headers, rows) {
    const safeHeaders = this.safeMode ? headers.map((header) => escapeMarkdownText(header)) : headers;
    const headerRow = `| ${safeHeaders.join(" | ")} |`;
    const separatorRow = `| ${headers.map(() => "---").join(" | ")} |`;
    const dataRows = rows.map((row) => {
      const values = Array.isArray(row) ? row.map((val) => {
        const text = String(val ?? "");
        return this.safeMode ? escapeMarkdownText(text) : text;
      }) : headers.map((h) => {
        const val = row[h];
        if (val instanceof ProseWriter)
          return val.toPlainText();
        const text = String(val ?? "");
        return this.safeMode ? escapeMarkdownText(text) : text;
      });
      return `| ${values.join(" | ")} |`;
    }).join(`
`);
    this.parts.push(`${this.padding}${headerRow}
${separatorRow}
${dataRows}

`);
    return this;
  }
  definitions(obj) {
    const entries = Object.entries(obj).map(([key, value]) => {
      if (this.safeMode) {
        return `${safeBold(key)}: ${escapeMarkdownText(value)}`;
      }
      return `**${key}**: ${value}`;
    }).join(`
`);
    this.parts.push(`${this.padding}${entries}

`);
    return this;
  }
  schema(schemaValue, options = {}) {
    const { format = "json", title, level = 2, tag } = options;
    if (title) {
      this.heading(level, title);
    }
    if (tag) {
      const schemaWriter = this.createChildWriter();
      if (format === "json") {
        schemaWriter.json(schemaValue);
      } else {
        schemaWriter.yaml(schemaValue);
      }
      return this.tag(tag, schemaWriter);
    }
    if (format === "json") {
      return this.json(schemaValue);
    }
    return this.yaml(schemaValue);
  }
  bold(content) {
    const formatted = this.safeMode ? safeBold(content) : bold(content);
    this.parts.push(this.padding + formatted + `
`);
    return this;
  }
  italic(content) {
    const formatted = this.safeMode ? safeItalic(content) : italic(content);
    this.parts.push(this.padding + formatted + `
`);
    return this;
  }
  strike(content) {
    const formatted = this.safeMode ? safeStrike(content) : strike(content);
    this.parts.push(this.padding + formatted + `
`);
    return this;
  }
  raw(content) {
    this.parts.push(content);
    return this;
  }
  link(text, url) {
    const formatted = this.safeMode ? safeLink(text, url) : link(text, url);
    this.parts.push(this.padding + formatted + `
`);
    return this;
  }
  image(alt, url) {
    const formatted = this.safeMode ? safeImage(alt, url) : image(alt, url);
    this.parts.push(this.padding + formatted + `
`);
    return this;
  }
  comment(content) {
    this.parts.push(`${this.padding}<!-- ${content} -->

`);
    return this;
  }
  yaml(data, options = {}) {
    this.validateOutput("yaml", data, options);
    const yamlString = typeof data === "string" ? data : this.toYamlString(data);
    return this.codeblock("yaml", yamlString);
  }
  toYamlString(data, indent = 0) {
    const prefix = "  ".repeat(indent);
    if (data === null || data === undefined) {
      return "null";
    }
    if (typeof data === "string") {
      if (/[:\n#"']/.test(data) || data === "") {
        return `"${data.replace(/"/g, "\\\"")}"`;
      }
      return data;
    }
    if (typeof data === "number" || typeof data === "boolean") {
      return String(data);
    }
    if (Array.isArray(data)) {
      if (data.length === 0)
        return "[]";
      return data.map((item) => `${prefix}- ${this.toYamlString(item, indent + 1)}`).join(`
`);
    }
    if (typeof data === "object") {
      const entries = Object.entries(data);
      if (entries.length === 0)
        return "{}";
      return entries.map(([key, value]) => {
        const valueStr = this.toYamlString(value, indent + 1);
        if (typeof value === "object" && value !== null && !Array.isArray(value)) {
          return `${prefix}${key}:
${valueStr}`;
        }
        if (Array.isArray(value)) {
          return `${prefix}${key}:
${valueStr}`;
        }
        return `${prefix}${key}: ${valueStr}`;
      }).join(`
`);
    }
    return JSON.stringify(data) ?? "null";
  }
  delimit(open, close, content) {
    const contentString = content instanceof ProseWriter ? content.toString() : content;
    this.parts.push(`${this.padding}${open}
${contentString}
${close}
`);
    return this;
  }
  compact() {
    const content = this.toString().replace(/\n{3,}/g, `

`);
    return new ProseWriter(content, { safe: this.safeMode });
  }
  trim() {
    const content = this.toString().trim();
    return new ProseWriter(content, { safe: this.safeMode });
  }
  tokens(counter) {
    const content = this.toString();
    if (counter) {
      return counter(content);
    }
    return Math.ceil(content.length / 4);
  }
  each(items, builder) {
    items.forEach((item, index) => {
      builder(item, this.enhanced, index);
    });
    return this;
  }
  toPlainText() {
    let text = this.toString();
    text = text.replace(/```[\s\S]*?```/g, (match) => {
      const lines = match.split(`
`);
      return lines.slice(1, -1).join(`
`);
    });
    text = text.replace(/`([^`]+)`/g, "$1");
    text = text.replace(/^#{1,6}\s+(.*)$/gm, "$1");
    text = text.replace(/\*\*([^*]+)\*\*/g, "$1");
    text = text.replace(/\*([^*]+)\*/g, "$1");
    text = text.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");
    text = text.replace(/^>\s?/gm, "");
    text = text.replace(/^---$/gm, "");
    text = text.replace(/^[-*]\s+/gm, "");
    text = text.replace(/^\d+\.\s+/gm, "");
    text = text.replace(/<[^>]+>/g, "");
    text = text.replace(/\|/g, " ");
    text = text.replace(/^[\s-]+$/gm, "");
    text = text.replace(/ {2,}/g, " ");
    text = text.replace(/\n{3,}/g, `

`);
    return text.trim();
  }
  validateOutput(format, data, options) {
    if (!options.validate)
      return;
    let validationData = data;
    if (format === "json" && typeof data === "string") {
      try {
        validationData = JSON.parse(data);
      } catch (error) {
        const message = error instanceof Error ? error.message : "Invalid JSON string";
        throw new ValidationError(format, [{ path: "$", message: `Invalid JSON string: ${message}` }], options.label);
      }
    }
    if (format === "yaml" && typeof data === "string" && options.parseYaml) {
      try {
        validationData = options.parseYaml(data);
      } catch (error) {
        const message = error instanceof Error ? error.message : "Invalid YAML string";
        throw new ValidationError(format, [{ path: "$", message: `Invalid YAML string: ${message}` }], options.label);
      }
    }
    const result = options.validate({
      format,
      data: validationData,
      schema: options.schema
    });
    if (result.valid)
      return;
    throw new ValidationError(format, result.issues ?? [], options.label);
  }
  get padding() {
    if (this._skipNextPadding || this.parts.length === 0) {
      this._skipNextPadding = false;
      return "";
    }
    const lastPart = this.parts[this.parts.length - 1];
    if (lastPart.endsWith(`

`))
      return "";
    if (lastPart.endsWith(`
`))
      return `
`;
    return `

`;
  }
  createListBuilder() {
    const items = [];
    const lb = {
      item: (...content) => {
        items.push(this.createChildWriter().write(...content).toString().trimEnd());
        return lb;
      },
      task: (checked, ...content) => {
        const checkbox = checked ? "[x] " : "[ ] ";
        const text = this.createChildWriter().write(...content).toString().trimEnd();
        items.push(checkbox + text);
        return lb;
      },
      todo: (...content) => lb.task(false, ...content),
      done: (...content) => lb.task(true, ...content),
      unorderedList: (...args) => {
        const sub = this.createChildWriter();
        if (args.length === 1 && typeof args[0] === "function") {
          sub.unorderedList(args[0]);
        } else {
          sub.unorderedList(...args);
        }
        items.push(sub);
        return lb;
      },
      list: (...args) => {
        const sub = this.createChildWriter();
        if (args.length === 1 && typeof args[0] === "function") {
          sub.list(args[0]);
        } else {
          sub.list(...args);
        }
        items.push(sub);
        return lb;
      },
      orderedList: (...args) => {
        const sub = this.createChildWriter();
        if (args.length === 1 && typeof args[0] === "function") {
          sub.orderedList(args[0]);
        } else {
          sub.orderedList(...args);
        }
        items.push(sub);
        return lb;
      },
      comment: (content) => {
        const sub = this.createChildWriter();
        sub.comment(content);
        items.push(sub);
        return lb;
      },
      bold: this.safeMode ? safeBold : bold,
      italic: this.safeMode ? safeItalic : italic,
      code: this.safeMode ? safeInlineCode : code,
      inline: this.safeMode ? safeInlineCode : inline,
      strike: this.safeMode ? safeStrike : strike,
      link: this.safeMode ? safeLink : link,
      image: this.safeMode ? safeImage : image
    };
    return { builder: lb, getItems: () => items };
  }
  static empty() {
    return new ProseWriter;
  }
  static join(...writers) {
    const result = new ProseWriter;
    for (const writer of writers) {
      result.parts.push(writer.toString());
    }
    return result;
  }
  toString() {
    return this.parts.join("");
  }
  [Symbol.toPrimitive](hint) {
    if (hint === "number") {
      return Number.NaN;
    }
    return this.toString();
  }
  get [Symbol.toStringTag]() {
    return "ProseWriter";
  }
}
var buildWrite = (safeMode) => {
  const createWriter = () => new ProseWriter(undefined, { safe: safeMode });
  return Object.assign((...content) => {
    return createWriter().write(...content);
  }, {
    with: (builder) => {
      return createWriter().with(builder);
    },
    unorderedList: (...args) => {
      const pw = createWriter();
      if (args.length === 1 && typeof args[0] === "function") {
        return pw.unorderedList(args[0]);
      }
      return pw.unorderedList(...args);
    },
    list: (...args) => {
      const pw = createWriter();
      if (args.length === 1 && typeof args[0] === "function") {
        return pw.list(args[0]);
      }
      return pw.list(...args);
    },
    orderedList: (...args) => {
      const pw = createWriter();
      if (args.length === 1 && typeof args[0] === "function") {
        return pw.orderedList(args[0]);
      }
      return pw.orderedList(...args);
    },
    tasks: (...args) => {
      const pw = createWriter();
      if (args.length === 1 && typeof args[0] === "function") {
        return pw.tasks(args[0]);
      }
      return pw.tasks(...args);
    },
    callout: (type, content) => {
      return createWriter().callout(type, content);
    },
    schema: (schemaValue, options) => {
      return createWriter().schema(schemaValue, options);
    },
    heading: (level, ...content) => {
      return createWriter().heading(level, ...content);
    },
    blockquote: (...lines) => {
      return createWriter().blockquote(...lines);
    },
    codeblock: (language, content) => {
      return createWriter().codeblock(language, content);
    },
    json: (data, options) => {
      return createWriter().json(data, options);
    },
    yaml: (data, options) => {
      return createWriter().yaml(data, options);
    },
    definitions: (obj) => {
      return createWriter().definitions(obj);
    },
    section: (name, builder, level) => {
      return createWriter().section(name, builder, level);
    },
    tag: (name, content) => {
      return createWriter().tag(name, content);
    },
    comment: (content) => {
      return createWriter().comment(content);
    },
    raw: (content) => {
      return createWriter().raw(content);
    },
    append: (writer) => {
      return createWriter().append(writer);
    },
    when: (condition, builder) => {
      return createWriter().when(condition, builder);
    }
  });
};
var safeWrite = buildWrite(true);
var write = Object.assign(buildWrite(false), { safe: safeWrite });
var bold = (content) => `**${content instanceof ProseWriter ? content.toString().trim() : content}**`;
var italic = (content) => `*${content instanceof ProseWriter ? content.toString().trim() : content}*`;
var code = (content) => `\`${content instanceof ProseWriter ? content.toString().trim() : content}\``;
var inline = code;
var strike = (content) => `~~${content instanceof ProseWriter ? content.toString().trim() : content}~~`;
var link = (text, url) => `[${text instanceof ProseWriter ? text.toString().trim() : text}](${url})`;
var image = (alt, url) => `![${alt instanceof ProseWriter ? alt.toString().trim() : alt}](${url})`;
// src/module-isolation.ts
var MODULE_NAMESPACE = "temporal-module";
var COMMONJS_PATH_SUFFIX = "?temporal-commonjs.js";
function toNamespacePath(path) {
  return /\.m[jt]s$/.test(path) ? `${path}${COMMONJS_PATH_SUFFIX}` : path;
}
function fromNamespacePath(path) {
  return path.endsWith(COMMONJS_PATH_SUFFIX) ? path.slice(0, -COMMONJS_PATH_SUFFIX.length) : path;
}
var CONVERTIBLE_LOADERS = new Set(["js", "jsx", "ts", "tsx"]);
var LOADER_BY_EXTENSION = {
  ".js": "js",
  ".mjs": "js",
  ".cjs": "js",
  ".jsx": "jsx",
  ".ts": "ts",
  ".mts": "ts",
  ".cts": "ts",
  ".tsx": "tsx"
};
var NODE_MODULES_PATH = /[\\/]node_modules[\\/]/;
var SOURCE_FILE_PATTERN = /\.(?:[cm]?[jt]s|[jt]sx)$/;
var lexerReady = init;
function usesModuleSyntax(source) {
  try {
    return parse2(source)[3];
  } catch {
    return true;
  }
}
function needsConversion(loader, path, source) {
  if (loader !== "js")
    return true;
  if (path.endsWith(".cjs"))
    return false;
  if (path.endsWith(".mjs"))
    return true;
  return usesModuleSyntax(source);
}
var ISOLATED_IMPORT_KINDS = new Set([
  "import-statement",
  "require-call",
  "dynamic-import"
]);
var moduleScopeLookups = new WeakMap;
function moduleScopeLookupFor(options) {
  let lookup = moduleScopeLookups.get(options);
  if (!lookup) {
    lookup = createModuleScopeLookup();
    moduleScopeLookups.set(options, lookup);
  }
  return lookup;
}
function forcedEsModuleError(path) {
  return {
    text: write(`${path} is in an ES module scope ("type": "module" or an .mjs/.mts extension),`, "but a relative import from outside that scope reached it,", "so its module state could not be isolated per workflow execution.", "Import it by its package name instead of a relative path.").toString().trimEnd()
  };
}
function loaderForPath(path) {
  return LOADER_BY_EXTENSION[extname(path)];
}
function contentsToString(contents) {
  return typeof contents === "string" ? contents : new TextDecoder().decode(contents);
}
function isSourceModule(namespace) {
  return namespace === "file" || namespace === MODULE_NAMESPACE;
}
async function convertToCommonJs(source, loader, args, options) {
  if (isSourceModule(args.namespace) && !NODE_MODULES_PATH.test(args.path)) {
    const result = await options.esbuild.build({
      entryPoints: [args.path],
      bundle: false,
      write: false,
      format: "cjs",
      platform: "neutral",
      sourcemap: "inline",
      logLevel: "silent",
      ...options.tsconfig ? { tsconfig: options.tsconfig } : {},
      plugins: [
        {
          name: "temporal-module-isolation-source",
          setup(build) {
            if (!existsSync2(args.path)) {
              build.onResolve({ filter: /.*/ }, (resolveArgs) => resolveArgs.kind === "entry-point" ? { path: args.path } : undefined);
            }
            build.onLoad({ filter: /.*/ }, () => ({ contents: source, loader }));
          }
        }
      ]
    });
    return result.outputFiles?.[0]?.text ?? "";
  }
  const result = await options.esbuild.transform(source, {
    loader,
    format: "cjs",
    platform: "neutral",
    sourcemap: "inline",
    sourcefile: args.path,
    logLevel: "silent"
  });
  return result.code;
}
var NODE_INTEROP_IMPORT = /__toESM\(require\(("(?:[^"\\]|\\.)*")\), 1\)/g;
async function resolvesToConvertedEsModule(specifier, args, resolveDir, build) {
  let resolved;
  try {
    resolved = await build.resolve(specifier, {
      kind: "import-statement",
      importer: args.path,
      namespace: "file",
      resolveDir
    });
  } catch {
    return false;
  }
  if (resolved.errors.length > 0 || resolved.external)
    return false;
  if (resolved.namespace === MODULE_NAMESPACE)
    return true;
  if (resolved.namespace !== "file" || !SOURCE_FILE_PATTERN.test(resolved.path)) {
    return false;
  }
  return fileNeedsConversion(resolved.path, loaderForPath(resolved.path) ?? "js");
}
async function useDefaultExportsOfConvertedImports(contents, args, resolveDir, build) {
  if (!build)
    return contents;
  const literals = new Set(Array.from(contents.matchAll(NODE_INTEROP_IMPORT), (match) => match[1] ?? ""));
  if (literals.size === 0)
    return contents;
  const converted = new Set;
  await Promise.all(Array.from(literals, async (literal) => {
    const specifier = JSON.parse(literal);
    if (await resolvesToConvertedEsModule(specifier, args, resolveDir, build)) {
      converted.add(literal);
    }
  }));
  if (converted.size === 0)
    return contents;
  return contents.replace(NODE_INTEROP_IMPORT, (match, literal) => converted.has(literal) ? `__toESM(require(${literal}), 0)` : match);
}
async function toCommonJsLoadResult(result, args, options, build) {
  const withResolveDir = args.namespace === MODULE_NAMESPACE && result.resolveDir === undefined ? { ...result, resolveDir: dirname2(args.path) } : result;
  if (withResolveDir.contents === undefined) {
    return withResolveDir;
  }
  const loader = withResolveDir.loader ?? (isSourceModule(args.namespace) ? loaderForPath(args.path) : undefined) ?? "js";
  if (!CONVERTIBLE_LOADERS.has(loader)) {
    return withResolveDir;
  }
  const source = contentsToString(withResolveDir.contents);
  await lexerReady;
  if (!needsConversion(loader, args.path, source)) {
    return withResolveDir;
  }
  if (options.rejectForcedEsModules && args.namespace === "file" && SOURCE_FILE_PATTERN.test(args.path) && isForcedEsModule(args.path, moduleScopeLookupFor(options))) {
    return { errors: [forcedEsModuleError(args.path)] };
  }
  const contents = await useDefaultExportsOfConvertedImports(await convertToCommonJs(source, loader, args, options), args, withResolveDir.resolveDir ?? dirname2(args.path), build);
  recordConversion(options, args.path, contents, source, loader);
  return { ...withResolveDir, contents, loader: "js" };
}
function staticImportsOf(source) {
  const specifiers = new Set;
  for (const { n: specifier, t: type } of parse2(source)[0]) {
    if (type === ImportType.Static && specifier !== undefined) {
      specifiers.add(specifier);
    }
  }
  return specifiers;
}
async function staticImportsBeforeConversion(record, options) {
  await lexerReady;
  try {
    return staticImportsOf(record.source);
  } catch {
    try {
      const { code } = await options.esbuild.transform(record.source, {
        loader: record.loader,
        logLevel: "silent",
        tsconfigRaw: { compilerOptions: { verbatimModuleSyntax: true } }
      });
      return staticImportsOf(code);
    } catch {
      return new Set;
    }
  }
}
async function importKindBeforeConversion(args, options) {
  if (args.kind !== "require-call") {
    return args.kind;
  }
  const record = conversionsByBuild.get(options)?.get(fromNamespacePath(args.importer));
  if (!record) {
    return args.kind;
  }
  record.staticImports ??= staticImportsBeforeConversion(record, options);
  const staticImports = await record.staticImports;
  return staticImports.has(args.path) ? "import-statement" : args.kind;
}
function createModuleScopeLookup() {
  const byDirectory = new Map;
  const lookup = (directory) => {
    const cached = byDirectory.get(directory);
    if (cached !== undefined)
      return cached;
    let isModuleScope;
    const packageJsonPath = join2(directory, "package.json");
    if (existsSync2(packageJsonPath)) {
      try {
        const packageJson = JSON.parse(readFileSync3(packageJsonPath, "utf8"));
        isModuleScope = packageJson.type === "module";
      } catch {
        isModuleScope = false;
      }
    } else {
      const parent = dirname2(directory);
      isModuleScope = parent === directory ? false : lookup(parent);
    }
    byDirectory.set(directory, isModuleScope);
    return isModuleScope;
  };
  return (startPath) => lookup(existsSync2(startPath) && statSync(startPath).isDirectory() ? startPath : dirname2(startPath));
}
function isForcedEsModule(path, isModuleScope) {
  if (/\.m[jt]s$/.test(path))
    return true;
  if (/\.c[jt]s$/.test(path))
    return false;
  return isModuleScope(path);
}
function createModuleNamespacePlugin(options) {
  return {
    name: "temporal-module-namespace",
    setup(build) {
      const isModuleScope = createModuleScopeLookup();
      const resolutions = new Map;
      const resolveIntoNamespace = async (args, kind) => {
        const resolved = await build.resolve(args.path, {
          kind,
          importer: fromNamespacePath(args.importer),
          namespace: args.namespace === MODULE_NAMESPACE ? "file" : args.namespace,
          resolveDir: args.resolveDir,
          pluginData: {
            temporalModuleIsolationResolving: true
          }
        });
        if (resolved.errors.length > 0) {
          return { errors: resolved.errors, warnings: resolved.warnings };
        }
        const moveToNamespace = !resolved.external && resolved.namespace === "file" && SOURCE_FILE_PATTERN.test(resolved.path) && isForcedEsModule(resolved.path, isModuleScope);
        return {
          path: moveToNamespace ? toNamespacePath(resolved.path) : resolved.path,
          namespace: moveToNamespace ? MODULE_NAMESPACE : resolved.namespace,
          external: resolved.external,
          sideEffects: resolved.sideEffects,
          pluginData: resolved.pluginData,
          suffix: resolved.suffix,
          warnings: resolved.warnings
        };
      };
      const resolveCached = async (args) => {
        const kind = await importKindBeforeConversion(args, options);
        const key = `${kind}\x00${args.namespace}\x00${args.resolveDir}\x00${args.path}`;
        let resolution = resolutions.get(key);
        if (!resolution) {
          resolution = resolveIntoNamespace(args, kind);
          resolutions.set(key, resolution);
        }
        return resolution;
      };
      const handle = (args) => {
        const pluginData = args.pluginData;
        if (pluginData?.temporalModuleIsolationResolving) {
          return;
        }
        if (!ISOLATED_IMPORT_KINDS.has(args.kind)) {
          return;
        }
        const isPath = args.path.startsWith(".") || isAbsolute(args.path);
        if (isPath && !isForcedEsModule(resolve3(args.resolveDir, args.path), isModuleScope)) {
          return;
        }
        return resolveCached(args);
      };
      build.onResolve({ filter: /^[^.]/ }, handle);
      build.onResolve({ filter: /^\./, namespace: MODULE_NAMESPACE }, handle);
    }
  };
}
function withSourcePath(args) {
  return args.namespace === MODULE_NAMESPACE ? { ...args, path: fromNamespacePath(args.path) } : args;
}
function withSourceImporter(args) {
  return args.namespace === MODULE_NAMESPACE ? { ...args, importer: fromNamespacePath(args.importer) } : args;
}
function wrapPluginsForModuleIsolation(plugins, options) {
  return plugins.map((plugin) => ({
    name: plugin.name,
    setup(build) {
      const wrapped = new Proxy(build, {
        get(target, property, receiver) {
          if (property === "onLoad") {
            return (filterOptions, callback) => target.onLoad(filterOptions, async (namespacedArgs) => {
              const args = withSourcePath(namespacedArgs);
              const result = await callback(args);
              return result ? toCommonJsLoadResult(result, args, options, target) : result;
            });
          }
          if (property === "onResolve") {
            return (filterOptions, callback) => target.onResolve(filterOptions, (args) => callback(withSourceImporter(args)));
          }
          const value = Reflect.get(target, property, receiver);
          return typeof value === "function" ? value.bind(target) : value;
        }
      });
      return plugin.setup(wrapped);
    }
  }));
}
var conversionDecisions = new Map;
async function fileNeedsConversion(path, loader) {
  if (loader !== "js")
    return true;
  const { mtimeMs, size } = await stat(path);
  const cached = conversionDecisions.get(path);
  if (cached?.mtimeMs === mtimeMs && cached.size === size) {
    return cached.needed;
  }
  await lexerReady;
  const needed = needsConversion(loader, path, await readFile(path, "utf8"));
  conversionDecisions.set(path, { mtimeMs, size, needed });
  return needed;
}
function createCommonJsFallbackPlugin(options, namespace = MODULE_NAMESPACE) {
  const filter = namespace === "file" ? SOURCE_FILE_PATTERN : /.*/;
  return {
    name: "temporal-module-isolation",
    setup(build) {
      build.onLoad({ filter, namespace }, async (namespacedArgs) => {
        const args = withSourcePath(namespacedArgs);
        const loader = loaderForPath(args.path) ?? "js";
        if (namespace === "file" && !await fileNeedsConversion(args.path, loader)) {
          return;
        }
        const contents = await readFile(args.path, "utf8");
        return toCommonJsLoadResult({ contents, loader, resolveDir: dirname2(args.path) }, args, options, build);
      });
    }
  };
}
var NAMESPACED_PATH = new RegExp(`${MODULE_NAMESPACE}:(/[^\\s"'*\\\\]+)`, "g");
function restoreModulePaths(text, baseDirectory) {
  if (!text.includes(`${MODULE_NAMESPACE}:`)) {
    return text;
  }
  return text.replace(NAMESPACED_PATH, (_, namespacedPath) => relative(baseDirectory, fromNamespacePath(namespacedPath)));
}
var INLINE_SOURCE_MAP = /(\/\/# sourceMappingURL=data:application\/json[^,]*;base64,)([A-Za-z0-9+/=]+)(\s*)$/;
function restoreBundlePaths(code, baseDirectory) {
  const restored = restoreModulePaths(code, baseDirectory);
  const match = restored.match(INLINE_SOURCE_MAP);
  if (!match?.[1] || !match[2] || match.index === undefined) {
    return restored;
  }
  const json = Buffer.from(match[2], "base64").toString("utf8");
  const restoredJson = restoreModulePaths(json, baseDirectory);
  if (restoredJson === json) {
    return restored;
  }
  const encoded = Buffer.from(restoredJson, "utf8").toString("base64");
  return `${restored.slice(0, match.index)}${match[1]}${encoded}${match[3] ?? ""}`;
}
function restoreMetafilePaths(metafile, baseDirectory) {
  return JSON.parse(restoreModulePaths(JSON.stringify(metafile), baseDirectory));
}
var MODULE_CACHE_COMMONJS_HELPER = `var __temporalModuleCount = 0;
var __commonJS = (cb) => {
  var factory = typeof cb === "function" ? cb : cb[Object.getOwnPropertyNames(cb)[0]];
  var id = "__temporal_module_" + __temporalModuleCount++;
  return function __require() {
    var cache = globalThis.__webpack_module_cache__;
    var mod = cache[id];
    if (mod === undefined) {
      mod = { exports: {} };
      cache[id] = mod;
      factory(mod.exports, mod);
    }
    return mod.exports;
  };
};`;
var ESBUILD_COMMONJS_HELPER = /var __commonJS = \(cb, mod\) => function __require\(\) \{\n(?:[ \t][^\n]*\n)+\};/g;
var BUN_COMMONJS_HELPER = /var __commonJS = \(cb, mod\) => \(\) => \([^\n]*\);/g;
function routeCommonJsThroughModuleCache(code) {
  const matches = [
    ...code.matchAll(ESBUILD_COMMONJS_HELPER),
    ...code.matchAll(BUN_COMMONJS_HELPER)
  ];
  if (matches.length === 0) {
    if (code.includes("__commonJS(")) {
      throw new Error(write("Could not find the bundler's __commonJS helper to route modules through the Worker module cache.", "The esbuild or Bun output format may have changed.").toString().trimEnd());
    }
    return code;
  }
  if (matches.length > 1) {
    throw new Error(write(`Expected one __commonJS helper in the bundle, found ${matches.length}.`, "The esbuild or Bun output format may have changed.").toString().trimEnd());
  }
  const [match] = matches;
  if (!match || match.index === undefined) {
    return code;
  }
  const lineCount = match[0].split(`
`).length;
  const replacement = MODULE_CACHE_COMMONJS_HELPER.split(`
`).join(" ");
  const padded = replacement + `
`.repeat(lineCount - 1);
  return code.slice(0, match.index) + padded + code.slice(match.index + match[0].length);
}
var conversionsByBuild = new WeakMap;
function recordConversion(options, path, convertedCode, source, loader) {
  const encodedMap = convertedCode.match(INLINE_SOURCE_MAP)?.[2];
  let conversions = conversionsByBuild.get(options);
  if (!conversions) {
    conversions = new Map;
    conversionsByBuild.set(options, conversions);
  }
  conversions.set(path, {
    source,
    loader,
    map: encodedMap ? Buffer.from(encodedMap, "base64").toString("utf8") : undefined
  });
}
function remapLocation(options, location, baseDirectory) {
  const withoutNamespace = location.file.startsWith(`${MODULE_NAMESPACE}:`) ? fromNamespacePath(location.file.slice(MODULE_NAMESPACE.length + 1)) : location.file;
  const absolutePath = isAbsolute(withoutNamespace) ? withoutNamespace : resolve3(baseDirectory, withoutNamespace);
  const file = relative(baseDirectory, absolutePath);
  const record = conversionsByBuild.get(options)?.get(absolutePath);
  if (!record?.map) {
    return { ...location, file };
  }
  record.trace ??= new TraceMap(record.map);
  const original = originalPositionFor(record.trace, {
    line: location.line,
    column: location.column
  });
  if (original.line === null) {
    return { ...location, file };
  }
  return {
    file,
    line: original.line,
    column: original.column,
    lineText: record.source.split(`
`)[original.line - 1]
  };
}
var RELAYING_PLUGIN = "temporal-module-namespace";
function remapBuildMessages(messages, options, baseDirectory) {
  for (const message of messages) {
    if (message.pluginName === RELAYING_PLUGIN) {
      message.pluginName = "";
    }
    if (!message.location)
      continue;
    const remapped = remapLocation(options, message.location, baseDirectory);
    message.location.file = remapped.file;
    message.location.namespace = "file";
    message.location.line = remapped.line;
    message.location.column = remapped.column;
    message.location.lineText = remapped.lineText ?? message.location.lineText;
  }
}
function describeBuildMessages(messages) {
  const lines = messages.map((message) => {
    const plugin = message.pluginName ? `[plugin: ${message.pluginName}] ` : "";
    const where = message.location ? `${message.location.file}:${message.location.line}:${message.location.column}: ` : "";
    return `${where}ERROR: ${plugin}${message.text}`;
  });
  return write(`Build failed with ${messages.length} error${messages.length === 1 ? "" : "s"}:`).list(...lines).toString().trimEnd();
}

// src/shim.ts
var WORKFLOW_BUNDLE_ANNOTATION_PREFIX = "/* @temporalio/workflow-bundle ";
var WORKFLOW_BUNDLE_ANNOTATION_SUFFIX = " */";
function makeWorkflowBundleVersionAnnotation(sdkVersion) {
  return `${WORKFLOW_BUNDLE_ANNOTATION_PREFIX}${JSON.stringify({ sdkVersion })}${WORKFLOW_BUNDLE_ANNOTATION_SUFFIX}`;
}
function buildShimPrefix(options) {
  const annotation = options.sdkVersion ? `${makeWorkflowBundleVersionAnnotation(options.sdkVersion)}
` : "";
  return `${annotation}(function() {
  // Initialize shared module cache for v8 isolate reuse
  globalThis.__webpack_module_cache__ = globalThis.__webpack_module_cache__ || {};

  // Create a fake module object to capture exports
  var module = { exports: {} };
  var exports = module.exports;

  // Original esbuild output
`;
}
var SHIM_SUFFIX = `
  // Expose as __TEMPORAL__ for Worker consumption
  globalThis.__TEMPORAL__ = module.exports;
})();
`;
function getShimLineOffset(options = {}) {
  return buildShimPrefix(options).split(`
`).length - 1;
}
function shimEsbuildOutput(code, options = {}) {
  const { bundleCode: rawBundleCode, sourceMapDirective } = extractTrailingSourceMapDirective(code);
  const bundleCode = routeCommonJsThroughModuleCache(rawBundleCode);
  const prefix = buildShimPrefix(options);
  const shimmedCode = `${prefix}${bundleCode}
${SHIM_SUFFIX}`;
  if (sourceMapDirective) {
    const lineOffset = prefix.split(`
`).length - 1;
    return `${shimmedCode}${offsetInlineSourceMapDirective(sourceMapDirective, lineOffset)}
`;
  }
  return shimmedCode;
}
function shimSourceMap(sourceMapText, options = {}) {
  return adjustSourceMap(sourceMapText, getShimLineOffset(options));
}
var DEFAULT_SOURCE_MAP_FILE = "workflow-bundle.js";
function adjustSourceMap(sourceMapText, lineOffset) {
  const map = JSON.parse(sourceMapText);
  let changed = false;
  if (lineOffset > 0 && typeof map.mappings === "string") {
    map.mappings = `${";".repeat(lineOffset)}${map.mappings}`;
    changed = true;
  }
  if (typeof map.file !== "string" || map.file === "") {
    map.file = DEFAULT_SOURCE_MAP_FILE;
    changed = true;
  }
  return changed ? JSON.stringify(map) : sourceMapText;
}
var INLINE_SOURCE_MAP_DATA = /^(\/\/# sourceMappingURL=data:application\/json[^,]*;base64,)([A-Za-z0-9+/=]+)$/;
function offsetInlineSourceMapDirective(directive, lineOffset) {
  const match = directive.match(INLINE_SOURCE_MAP_DATA);
  if (!match?.[1] || !match[2]) {
    return directive;
  }
  const json = Buffer.from(match[2], "base64").toString("utf8");
  const shifted = adjustSourceMap(json, lineOffset);
  if (shifted === json) {
    return directive;
  }
  return `${match[1]}${Buffer.from(shifted, "utf8").toString("base64")}`;
}
var TRAILING_SOURCE_MAP_DIRECTIVE = /(?:\r?\n|^)(\/\/# sourceMappingURL=[^\r\n]+|\/\*# sourceMappingURL=[\s\S]*?\*\/)\s*$/;
function extractTrailingSourceMapDirective(code) {
  const match = code.match(TRAILING_SOURCE_MAP_DIRECTIVE);
  if (!match?.[1]) {
    return {
      bundleCode: code,
      sourceMapDirective: undefined
    };
  }
  return {
    bundleCode: code.slice(0, match.index),
    sourceMapDirective: match[1]
  };
}
function validateShimmedOutput(code) {
  if (!code.includes("__webpack_module_cache__")) {
    return {
      valid: false,
      error: "Missing __webpack_module_cache__ reference"
    };
  }
  if (!code.includes("__TEMPORAL__")) {
    return {
      valid: false,
      error: "Missing __TEMPORAL__ global assignment"
    };
  }
  return { valid: true };
}

// src/source-map-composition.ts
import { relative as relative2, resolve as resolve4 } from "node:path";
var INLINE_SOURCE_MAP2 = /\/\/# sourceMappingURL=data:application\/json[^,]*;base64,([A-Za-z0-9+/=]+)\s*$/;
var VIRTUAL_SOURCE = /^[a-z][\w-]+:/i;
function readInlineSourceMap(content) {
  if (!content?.includes("sourceMappingURL=data:")) {
    return;
  }
  const match = content.match(INLINE_SOURCE_MAP2);
  if (!match?.[1]) {
    return;
  }
  return JSON.parse(Buffer.from(match[1], "base64").toString("utf8"));
}
function composeConvertedSourceMaps(bundleMapJson, options) {
  const bundleMap = JSON.parse(bundleMapJson);
  const rebase = (source, fromDirectory) => {
    if (VIRTUAL_SOURCE.test(source)) {
      return source;
    }
    const lastSegment = source.slice(source.lastIndexOf("/") + 1);
    if (VIRTUAL_SOURCE.test(lastSegment)) {
      return lastSegment;
    }
    return relative2(options.outputDirectory, resolve4(fromDirectory, source));
  };
  const sources = [...bundleMap.sources];
  const sourcesContent = [...bundleMap.sourcesContent ?? []];
  const names = [...bundleMap.names];
  const nameIndex = new Map(names.map((name, index) => [name, index]));
  const innerTraces = new Map;
  sources.forEach((source, index) => {
    if (source === null) {
      return;
    }
    const inner = readInlineSourceMap(sourcesContent[index]);
    if (inner?.sources.length === 1 && inner.sources[0] != null) {
      innerTraces.set(index, new TraceMap(inner));
      sources[index] = rebase(inner.sources[0], options.innerSourcesDirectory);
      sourcesContent[index] = inner.sourcesContent?.[0] ?? null;
    } else {
      sources[index] = rebase(source, options.bundleSourcesDirectory);
    }
  });
  if (innerTraces.size === 0) {
    return JSON.stringify({ ...bundleMap, sources });
  }
  const decoded = decode(bundleMap.mappings);
  const composed = decoded.map((line) => {
    const kept = [];
    for (const segment of line) {
      if (segment.length === 1) {
        kept.push(segment);
        continue;
      }
      const trace = innerTraces.get(segment[1]);
      if (!trace) {
        kept.push(segment);
        continue;
      }
      const original = originalPositionFor(trace, {
        line: segment[2] + 1,
        column: segment[3]
      });
      if (original.line === null) {
        continue;
      }
      if (original.name) {
        let index = nameIndex.get(original.name);
        if (index === undefined) {
          index = names.push(original.name) - 1;
          nameIndex.set(original.name, index);
        }
        kept.push([segment[0], segment[1], original.line - 1, original.column, index]);
      } else {
        kept.push([segment[0], segment[1], original.line - 1, original.column]);
      }
    }
    return kept;
  });
  return JSON.stringify({
    ...bundleMap,
    sources,
    sourcesContent,
    names,
    mappings: encode(composed)
  });
}

// src/tsconfig-paths.ts
import { existsSync as existsSync3, readFileSync as readFileSync4, statSync as statSync2 } from "node:fs";
import { dirname as dirname3, join as join3, resolve as resolve5 } from "node:path";
function findTsconfig(startPath) {
  const startDir = statSync2(startPath).isDirectory() ? startPath : dirname3(startPath);
  let currentDir = resolve5(startDir);
  for (let i = 0;i < 6; i++) {
    const candidate = join3(currentDir, "tsconfig.json");
    if (existsSync3(candidate)) {
      return candidate;
    }
    const parentDir = dirname3(currentDir);
    if (parentDir === currentDir)
      break;
    currentDir = parentDir;
  }
  return;
}
function parseTsconfigPaths(tsconfigPath) {
  if (!existsSync3(tsconfigPath)) {
    throw new Error(`tsconfig.json not found: ${tsconfigPath}`);
  }
  const content = readFileSync4(tsconfigPath, "utf-8");
  const jsonContent = content.replace(/\/\/.*$/gm, "").replace(/\/\*[\s\S]*?\*\//g, "").replace(/,(\s*[}\]])/g, "$1");
  let config;
  try {
    config = JSON.parse(jsonContent);
  } catch (error) {
    throw new Error(`Failed to parse tsconfig.json at ${tsconfigPath}: ${error instanceof Error ? error.message : String(error)}`);
  }
  const result = {};
  const tsconfigDir = dirname3(tsconfigPath);
  if (config.extends) {
    const extendsPath = resolve5(tsconfigDir, config.extends);
    const resolvedExtendsPath = existsSync3(extendsPath) ? extendsPath : existsSync3(extendsPath + ".json") ? extendsPath + ".json" : extendsPath;
    if (existsSync3(resolvedExtendsPath)) {
      const parentConfig = parseTsconfigPaths(resolvedExtendsPath);
      if (parentConfig.baseUrl) {
        result.baseUrl = parentConfig.baseUrl;
      }
      if (parentConfig.paths) {
        result.paths = { ...parentConfig.paths };
      }
    }
  }
  if (config.compilerOptions?.baseUrl) {
    result.baseUrl = resolve5(tsconfigDir, config.compilerOptions.baseUrl);
  }
  if (config.compilerOptions?.paths) {
    result.paths = {
      ...result.paths,
      ...config.compilerOptions.paths
    };
  }
  return result;
}
function patternToRegex(pattern) {
  if (pattern.endsWith("/*")) {
    const prefix = pattern.slice(0, -2);
    const escaped = prefix.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    return new RegExp(`^${escaped}(?:/.*)?$`);
  } else if (pattern.includes("*")) {
    const escaped = pattern.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const withWildcard = escaped.replace(/\\\*/g, ".*");
    return new RegExp(`^${withWildcard}$`);
  } else {
    const escaped = pattern.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    return new RegExp(`^${escaped}$`);
  }
}
function resolvePathAlias(importPath, paths, baseUrl) {
  for (const [pattern, replacements] of Object.entries(paths)) {
    const regex = patternToRegex(pattern);
    if (regex.test(importPath)) {
      const results = [];
      for (const replacement of replacements) {
        let resolved;
        if (pattern.endsWith("/*") && replacement.endsWith("/*")) {
          const prefix = pattern.slice(0, -2);
          const suffix = importPath.slice(prefix.length);
          const replacementBase = replacement.slice(0, -2);
          resolved = resolve5(baseUrl, replacementBase + suffix);
        } else if (pattern.includes("*") && replacement.includes("*")) {
          const wildcardMatch = importPath.match(patternToRegex(pattern));
          if (wildcardMatch) {
            const wildcardPart = importPath.replace(pattern.replace("*", ""), "");
            resolved = resolve5(baseUrl, replacement.replace("*", wildcardPart));
          } else {
            resolved = resolve5(baseUrl, replacement);
          }
        } else {
          resolved = resolve5(baseUrl, replacement);
        }
        results.push(resolved);
      }
      return results;
    }
  }
  return [];
}
function createTsconfigPathsPlugin(options = {}) {
  return {
    name: "temporal-tsconfig-paths",
    setup(build) {
      let config = null;
      let configLoaded = false;
      build.onResolve({ filter: /.*/ }, (args) => {
        if (args.path.startsWith(".") || args.path.startsWith("/") || args.path.startsWith("node:")) {
          return null;
        }
        if (args.resolveDir.includes("node_modules")) {
          return null;
        }
        if (!configLoaded) {
          configLoaded = true;
          const tsconfigPath = options.tsconfigPath ?? findTsconfig(args.resolveDir);
          if (tsconfigPath) {
            try {
              config = parseTsconfigPaths(tsconfigPath);
              if (!config.baseUrl) {
                config.baseUrl = options.baseDir ?? dirname3(tsconfigPath);
              }
            } catch {
              config = null;
            }
          }
        }
        if (!config?.paths || !config.baseUrl) {
          return null;
        }
        const resolved = resolvePathAlias(args.path, config.paths, config.baseUrl);
        if (resolved.length === 0) {
          return null;
        }
        for (const path of resolved) {
          if (existsSync3(path)) {
            const stat = statSync2(path);
            if (stat.isFile()) {
              return { path, namespace: "file" };
            }
            if (stat.isDirectory()) {
              for (const indexFile of [
                "index.ts",
                "index.tsx",
                "index.js",
                "index.jsx"
              ]) {
                const indexPath = join3(path, indexFile);
                if (existsSync3(indexPath)) {
                  return { path: indexPath, namespace: "file" };
                }
              }
            }
          }
          for (const ext of [".ts", ".tsx", ".js", ".jsx"]) {
            const pathWithExt = path + ext;
            if (existsSync3(pathWithExt)) {
              return { path: pathWithExt, namespace: "file" };
            }
          }
        }
        return null;
      });
    }
  };
}

// src/validate.ts
var cachedTemporalSdkVersion = null;
var cachedBundlerVersion;
function getTemporalSdkVersion() {
  if (cachedTemporalSdkVersion !== null) {
    return cachedTemporalSdkVersion;
  }
  try {
    const pkg = __require("@temporalio/workflow/package.json");
    cachedTemporalSdkVersion = typeof pkg.version === "string" ? pkg.version : undefined;
  } catch {
    cachedTemporalSdkVersion = undefined;
  }
  return cachedTemporalSdkVersion;
}
var cachedTemporalWorkerVersion = null;
function getTemporalWorkerVersion() {
  if (cachedTemporalWorkerVersion !== null) {
    return cachedTemporalWorkerVersion;
  }
  try {
    const pkg = __require("@temporalio/worker/package.json");
    cachedTemporalWorkerVersion = typeof pkg.version === "string" ? pkg.version : getTemporalSdkVersion();
  } catch {
    cachedTemporalWorkerVersion = getTemporalSdkVersion();
  }
  return cachedTemporalWorkerVersion;
}
function getBundlerVersion() {
  if (cachedBundlerVersion !== undefined) {
    return cachedBundlerVersion;
  }
  try {
    const pkg = require_package();
    cachedBundlerVersion = typeof pkg.version === "string" ? pkg.version : "0.0.0";
  } catch {
    cachedBundlerVersion = "0.0.0";
  }
  return cachedBundlerVersion;
}

// src/bun-bundler.ts
function isBunBuildAvailable() {
  return typeof globalThis.Bun?.build === "function";
}
function resolveBundlerBackend(preference, logger) {
  const pref = preference ?? "auto";
  if (pref === "bun") {
    if (!isBunBuildAvailable()) {
      logger?.warn('bundler: "bun" was requested but Bun.build is not available in this runtime. Falling back to esbuild.');
      return "esbuild";
    }
    return "bun";
  }
  if (pref === "esbuild") {
    return "esbuild";
  }
  return "esbuild";
}
async function bunBuildBundle(options) {
  const startTime = Date.now();
  if (!existsSync4(options.workflowsPath)) {
    throw new WorkflowBundleError("ENTRYPOINT_NOT_FOUND", {
      details: `Path does not exist: ${options.workflowsPath}`
    });
  }
  const entrypointOptions = {
    workflowsPath: options.workflowsPath,
    workflowInterceptorModules: options.workflowInterceptorModules,
    payloadConverterPath: options.payloadConverterPath,
    failureConverterPath: options.failureConverterPath
  };
  const entrypointCode = generateEntrypoint(entrypointOptions);
  const entryHash = hashEntrypoint(entrypointOptions);
  options.logger.debug("Starting Bun.build bundle", { mode: options.mode });
  const policy = loadDeterminismPolicy();
  const { plugin: temporalPlugin, state: pluginState } = createTemporalPlugin({
    ignoreModules: options.ignoreModules,
    payloadConverterPath: options.payloadConverterPath,
    failureConverterPath: options.failureConverterPath,
    policy
  });
  const crossRuntimeConfig = resolveCrossRuntimeConfig(options.workflowsPath, options.inputFlavor, options.denoConfigPath, options.importMapPath);
  const crossRuntimePlugin = createCrossRuntimePlugin(crossRuntimeConfig, options.workflowsPath);
  const resolveDir = statSync3(options.workflowsPath).isDirectory() ? options.workflowsPath : dirname4(options.workflowsPath);
  const entrypointPath = join4(resolveDir, `__temporal_entrypoint_${entryHash}__.js`);
  const tempOutdir = createBuildOutputDirectory();
  const isolationOptions = {
    esbuild,
    tsconfig: options.tsconfigPath
  };
  try {
    const sourcemap = options.sourceMap === "none" ? "none" : options.sourceMap === "external" ? "external" : "inline";
    const result = await Bun.build({
      entrypoints: [entrypointPath],
      outdir: tempOutdir,
      format: "cjs",
      target: "browser",
      minify: false,
      splitting: false,
      sourcemap,
      naming: "workflow-bundle.[ext]",
      plugins: createBunPlugins([
        createVirtualEntrypointPlugin(entrypointPath, entrypointCode, resolveDir),
        crossRuntimePlugin,
        ...options.tsconfigPath ? [createTsconfigPathsPlugin({ tsconfigPath: options.tsconfigPath })] : [],
        temporalPlugin,
        ...options.buildOptions?.plugins ?? []
      ], isolationOptions)
    });
    if (!result.success) {
      const errors = result.logs.filter((log) => log.level === "error").map((log) => log.message).join(`
`);
      throw new WorkflowBundleError("BUILD_FAILED", {
        details: errors || "Bun.build failed with unknown error"
      });
    }
    if (pluginState.dynamicImports.length > 0) {
      const details = pluginState.dynamicImports.map((di) => `  - ${di.file}:${di.line}:${di.column}`).join(`
`);
      throw new WorkflowBundleError("DYNAMIC_IMPORT", {
        details: `Found ${pluginState.dynamicImports.length} dynamic import(s):
${details}`,
        hint: "Dynamic imports (import()) are not allowed in workflow code because " + "the module resolved at runtime may differ between original execution and replay. " + "Replace with static imports or move dynamic logic to Activities."
      });
    }
    if (pluginState.foundProblematicModules.size > 0) {
      const modules = Array.from(pluginState.foundProblematicModules.keys());
      const details = Array.from(pluginState.foundProblematicModules.entries()).map(([mod, importer]) => `  - '${mod}' (imported from ${importer})`).join(`
`);
      throw new WorkflowBundleError("FORBIDDEN_MODULES", {
        modules,
        details
      });
    }
    const bundleOutputPath = join4(tempOutdir, "workflow-bundle.js");
    const mapOutputPath = join4(tempOutdir, "workflow-bundle.js.map");
    if (!existsSync4(bundleOutputPath)) {
      if (result.outputs.length === 0) {
        throw new WorkflowBundleError("BUILD_FAILED", {
          details: "Bun.build produced no output files"
        });
      }
      const output = result.outputs[0];
      const code = await output.text();
      return processOutput(code, undefined, entryHash, options, startTime);
    }
    const compositionOptions = {
      bundleSourcesDirectory: tempOutdir,
      innerSourcesDirectory: process.cwd(),
      outputDirectory: process.cwd()
    };
    const bundleCode = composeInlineSourceMap(await Bun.file(bundleOutputPath).text(), compositionOptions);
    let sourceMapText;
    if (options.sourceMap === "external" && existsSync4(mapOutputPath)) {
      sourceMapText = composeConvertedSourceMaps(await Bun.file(mapOutputPath).text(), compositionOptions);
    }
    const warnings = [];
    for (const log of result.logs) {
      if (log.level === "warning") {
        warnings.push(log.message);
        options.logger.warn("Build warning", { text: log.message });
      }
    }
    return processOutput(bundleCode, sourceMapText, entryHash, options, startTime, warnings);
  } catch (error) {
    if (error instanceof WorkflowBundleError) {
      throw error;
    }
    throw new WorkflowBundleError("BUILD_FAILED", {
      details: describeBuildError(error, isolationOptions)
    });
  } finally {
    try {
      const fs = await import("node:fs/promises");
      await fs.rm(tempOutdir, { recursive: true, force: true });
    } catch {}
  }
}
function processOutput(code, sourceMapText, entryHash, options, startTime, warnings = []) {
  const shimOptions = { sdkVersion: getTemporalWorkerVersion() };
  const shimmedCode = shimEsbuildOutput(restoreBundlePaths(code, process.cwd()), shimOptions);
  const shimValidation = validateShimmedOutput(shimmedCode);
  if (!shimValidation.valid) {
    throw new WorkflowBundleError("BUILD_FAILED", {
      details: `Shim validation failed: ${shimValidation.error}`
    });
  }
  const buildTime = Date.now() - startTime;
  const sizeKB = (shimmedCode.length / 1024).toFixed(1);
  options.logger.info("Workflow bundle created (Bun.build)", {
    size: `${sizeKB}KB`,
    time: `${buildTime}ms`
  });
  const metadata = options.report ? {
    createdAt: new Date().toISOString(),
    mode: options.mode,
    entryHash,
    bundlerVersion: getBundlerVersion(),
    temporalSdkVersion: getTemporalSdkVersion() ?? "unknown",
    externals: options.ignoreModules.length > 0 ? options.ignoreModules : undefined,
    warnings: warnings.length > 0 ? warnings : undefined
  } : undefined;
  return {
    code: shimmedCode,
    sourceMap: sourceMapText ? shimSourceMap(restoreModulePaths(sourceMapText, process.cwd()), shimOptions) : undefined,
    metadata
  };
}
function createBuildOutputDirectory() {
  return mkdtempSync(join4(tmpdir(), "temporal-bun-out-"));
}
function createBunPlugins(plugins, isolationOptions) {
  return [
    ...wrapPluginsForModuleIsolation(plugins, isolationOptions),
    createCommonJsFallbackPlugin(isolationOptions, "file")
  ].map((plugin) => plugin);
}
var TRAILING_INLINE_SOURCE_MAP = /(\/\/# sourceMappingURL=data:application\/json[^,]*;base64,)([A-Za-z0-9+/=]+)(\s*)$/;
function composeInlineSourceMap(code, options) {
  const match = code.match(TRAILING_INLINE_SOURCE_MAP);
  if (!match?.[1] || !match[2] || match.index === undefined) {
    return code;
  }
  const json = Buffer.from(match[2], "base64").toString("utf8");
  const composed = composeConvertedSourceMaps(json, options);
  return `${code.slice(0, match.index)}${match[1]}${Buffer.from(composed, "utf8").toString("base64")}${match[3] ?? ""}`;
}
function describeBuildError(error, isolationOptions) {
  if (!(error instanceof AggregateError) || error.errors.length === 0) {
    return error instanceof Error ? error.message : String(error);
  }
  const messages = error.errors.map((inner) => {
    const position = inner.position;
    return {
      id: "",
      pluginName: "",
      text: inner instanceof Error ? inner.message : String(inner),
      location: position?.file ? {
        file: position.file,
        namespace: "file",
        line: position.line ?? 0,
        column: position.column ?? 0,
        length: 0,
        lineText: position.lineText ?? "",
        suggestion: ""
      } : null,
      notes: [],
      detail: undefined
    };
  });
  remapBuildMessages(messages, isolationOptions, process.cwd());
  return describeBuildMessages(messages);
}
function createVirtualEntrypointPlugin(entrypointPath, entrypointCode, resolveDir) {
  return {
    name: "temporal-virtual-entrypoint",
    setup(build) {
      build.onResolve({ filter: /__temporal_entrypoint_[0-9a-f]+__\.js$/ }, (args) => args.path === entrypointPath ? { path: entrypointPath, namespace: MODULE_NAMESPACE } : undefined);
      build.onLoad({ filter: /.*/, namespace: MODULE_NAMESPACE }, (args) => args.path === entrypointPath ? { contents: entrypointCode, loader: "js", resolveDir } : undefined);
    }
  };
}

// src/dependency-chain.ts
function findEntrypoint(metafile) {
  for (const output of Object.values(metafile.outputs)) {
    if (output.entryPoint) {
      return output.entryPoint;
    }
  }
  const allImported = new Set;
  for (const [, input] of Object.entries(metafile.inputs)) {
    for (const imp of input.imports) {
      allImported.add(imp.path);
    }
  }
  for (const inputPath of Object.keys(metafile.inputs)) {
    if (!allImported.has(inputPath)) {
      return inputPath;
    }
  }
  return;
}
function findDependencyChain(metafile, targetModule) {
  const entrypoint = findEntrypoint(metafile);
  if (!entrypoint) {
    return;
  }
  const forwardGraph = new Map;
  for (const [inputPath, input] of Object.entries(metafile.inputs)) {
    const imports = input.imports.map((imp) => imp.path);
    forwardGraph.set(inputPath, imports);
  }
  const actualTarget = findTargetModule(metafile, targetModule);
  if (!actualTarget) {
    return;
  }
  const visited = new Set;
  const queue = [
    { path: entrypoint, chain: [entrypoint] }
  ];
  while (queue.length > 0) {
    const current = queue.shift();
    if (!current)
      break;
    if (current.path === actualTarget) {
      return current.chain;
    }
    if (visited.has(current.path)) {
      continue;
    }
    visited.add(current.path);
    const imports = forwardGraph.get(current.path) ?? [];
    for (const imp of imports) {
      if (!visited.has(imp)) {
        queue.push({
          path: imp,
          chain: [...current.chain, imp]
        });
      }
    }
  }
  return;
}
function findTargetModule(metafile, targetModule) {
  for (const inputPath of Object.keys(metafile.inputs)) {
    if (inputPath === targetModule) {
      return inputPath;
    }
    if (inputPath.endsWith(`/${targetModule}`)) {
      return inputPath;
    }
    if (inputPath.includes(`node_modules/${targetModule}`)) {
      return inputPath;
    }
  }
  for (const input of Object.values(metafile.inputs)) {
    for (const imp of input.imports) {
      if (imp.path === targetModule) {
        return imp.path;
      }
      if (imp.path.includes(`:${targetModule}`)) {
        return imp.path;
      }
      if (imp.path.endsWith(`/${targetModule}`)) {
        return imp.path;
      }
    }
  }
  return;
}
function findAllDependencyChains(metafile, targetModules) {
  const results = new Map;
  for (const [moduleName] of targetModules) {
    const chain = findDependencyChain(metafile, moduleName);
    results.set(moduleName, chain);
  }
  return results;
}
function formatDependencyChain(chain) {
  return chain.map((path) => {
    const nodeModulesMatch = path.match(/node_modules\/(.+)/);
    if (nodeModulesMatch) {
      return nodeModulesMatch[1] ?? path;
    }
    const namespaceMatch = path.match(/^temporal-(forbidden|ignored):(.+)$/);
    if (namespaceMatch) {
      const [, type, moduleName] = namespaceMatch;
      return `${moduleName} (${type})`;
    }
    if (path.startsWith("./")) {
      return path.slice(2);
    }
    return path;
  });
}

// src/bundler.ts
var nullLogger = {
  trace() {},
  debug() {},
  info() {},
  warn() {},
  error() {}
};
function createConsoleLogger() {
  return {
    trace(message, meta) {
      console.log(`[TRACE] ${message}`, meta ?? "");
    },
    debug(message, meta) {
      console.log(`[DEBUG] ${message}`, meta ?? "");
    },
    info(message, meta) {
      console.log(`[INFO] ${message}`, meta ?? "");
    },
    warn(message, meta) {
      console.warn(`[WARN] ${message}`, meta ?? "");
    },
    error(message, meta) {
      console.error(`[ERROR] ${message}`, meta ?? "");
    }
  };
}
var ENFORCED_OPTIONS = {
  bundle: true,
  format: "cjs",
  platform: "node",
  target: "es2020",
  write: false,
  minify: false,
  minifyIdentifiers: false,
  minifySyntax: false,
  minifyWhitespace: false,
  splitting: false,
  keepNames: true,
  logLevel: "silent",
  charset: "utf8",
  legalComments: "none"
};
function collectBuildMetadata() {
  const meta = {
    buildTime: new Date().toISOString(),
    runtimeVersion: typeof Bun !== "undefined" ? `bun/${Bun.version}` : `node/${process.version}`
  };
  try {
    const gitCommit = Bun.spawnSync(["git", "rev-parse", "HEAD"]);
    if (gitCommit.exitCode === 0) {
      meta.gitCommit = gitCommit.stdout.toString().trim();
    }
    const gitBranch = Bun.spawnSync(["git", "rev-parse", "--abbrev-ref", "HEAD"]);
    if (gitBranch.exitCode === 0) {
      meta.gitBranch = gitBranch.stdout.toString().trim();
    }
  } catch {}
  if (process.env["GITHUB_ACTIONS"]) {
    meta.ci = "github-actions";
  } else if (process.env["GITLAB_CI"]) {
    meta.ci = "gitlab-ci";
  } else if (process.env["CIRCLECI"]) {
    meta.ci = "circleci";
  } else if (process.env["CI"]) {
    meta.ci = "ci";
  }
  return meta;
}
function resolveTsconfigPath(option, workflowsPath) {
  if (option === true) {
    return findTsconfig(workflowsPath);
  }
  if (typeof option === "string") {
    return option;
  }
  return;
}
function validateUserOptions(opts) {
  if (!opts)
    return;
  const violations = [];
  if (opts.minify === true) {
    violations.push("minify: true breaks workflow type names");
  }
  if (opts.minifyIdentifiers === true) {
    violations.push("minifyIdentifiers: true breaks workflow type names");
  }
  if (opts.splitting === true) {
    violations.push("splitting: true not supported in workflow isolate");
  }
  if (opts.format && opts.format !== "cjs") {
    violations.push(`format must be 'cjs', got '${opts.format}'`);
  }
  if (opts.keepNames === false) {
    violations.push("keepNames: false breaks workflow type inference");
  }
  if (violations.length > 0) {
    throw new WorkflowBundleError("CONFIG_INVALID", { violations });
  }
}

class WorkflowCodeBundler {
  logger;
  workflowsPath;
  workflowInterceptorModules;
  payloadConverterPath;
  failureConverterPath;
  ignoreModules;
  mode;
  sourceMap;
  buildOptions;
  plugins;
  report;
  inputFlavor;
  denoConfigPath;
  importMapPath;
  tsconfigPath;
  treeShaking;
  bundler;
  constructor(options) {
    let resolvedOptions = options;
    const plugins = options.plugins ?? [];
    for (const plugin of plugins) {
      if (plugin.configureBundler) {
        resolvedOptions = plugin.configureBundler(resolvedOptions);
      }
    }
    this.logger = resolvedOptions.logger ?? nullLogger;
    this.workflowsPath = resolvedOptions.workflowsPath;
    this.workflowInterceptorModules = resolvedOptions.workflowInterceptorModules ?? [];
    this.payloadConverterPath = resolvedOptions.payloadConverterPath;
    this.failureConverterPath = resolvedOptions.failureConverterPath;
    this.ignoreModules = resolvedOptions.ignoreModules ?? [];
    this.mode = resolvedOptions.mode ?? "development";
    this.sourceMap = resolvedOptions.sourceMap ?? "inline";
    this.buildOptions = resolvedOptions.buildOptions;
    this.plugins = plugins;
    this.report = resolvedOptions.report !== false;
    this.inputFlavor = resolvedOptions.inputFlavor;
    this.denoConfigPath = resolvedOptions.denoConfigPath;
    this.importMapPath = resolvedOptions.importMapPath;
    this.tsconfigPath = resolveTsconfigPath(resolvedOptions.tsconfigPath, resolvedOptions.workflowsPath);
    this.isolationOptions.tsconfig = this.tsconfigPath;
    this.treeShaking = resolvedOptions.treeShaking !== false;
    this.bundler = resolveBundlerBackend(resolvedOptions.bundler, this.logger);
    if (this.bundler === "esbuild") {
      validateUserOptions(this.buildOptions);
    }
  }
  async createBundle() {
    if (this.bundler === "bun") {
      return bunBuildBundle({
        workflowsPath: this.workflowsPath,
        workflowInterceptorModules: this.workflowInterceptorModules,
        payloadConverterPath: this.payloadConverterPath,
        failureConverterPath: this.failureConverterPath,
        ignoreModules: this.ignoreModules,
        mode: this.mode,
        sourceMap: this.sourceMap,
        report: this.report,
        inputFlavor: this.inputFlavor,
        denoConfigPath: this.denoConfigPath,
        importMapPath: this.importMapPath,
        tsconfigPath: this.tsconfigPath,
        logger: this.logger,
        ...this.buildOptions && { buildOptions: this.buildOptions }
      });
    }
    const startTime = Date.now();
    if (!existsSync5(this.workflowsPath)) {
      throw new WorkflowBundleError("ENTRYPOINT_NOT_FOUND", {
        details: `Path does not exist: ${this.workflowsPath}`
      });
    }
    const entrypointOptions = {
      workflowsPath: this.workflowsPath,
      workflowInterceptorModules: this.workflowInterceptorModules,
      payloadConverterPath: this.payloadConverterPath,
      failureConverterPath: this.failureConverterPath
    };
    const entrypointCode = generateEntrypoint(entrypointOptions);
    const entryHash = hashEntrypoint(entrypointOptions);
    const entrypointPath = this.makeEntrypointPath();
    this.logger.debug("Starting bundle", { entrypointPath, mode: this.mode });
    const policy = loadDeterminismPolicy();
    const { plugin: temporalPlugin, state: pluginState } = createTemporalPlugin({
      ignoreModules: this.ignoreModules,
      payloadConverterPath: this.payloadConverterPath,
      failureConverterPath: this.failureConverterPath,
      policy
    });
    const crossRuntimeConfig = resolveCrossRuntimeConfig(this.workflowsPath, this.inputFlavor, this.denoConfigPath, this.importMapPath);
    const crossRuntimePlugin = createCrossRuntimePlugin(crossRuntimeConfig, this.workflowsPath);
    this.logger.debug("Cross-runtime config", {
      inputFlavor: crossRuntimeConfig.inputFlavor,
      denoConfigPath: crossRuntimeConfig.denoConfigPath,
      importMapPath: crossRuntimeConfig.importMapPath
    });
    const warnings = [];
    let result;
    try {
      result = await esbuild2.build({
        ...this.buildOptions,
        ...ENFORCED_OPTIONS,
        treeShaking: this.treeShaking,
        sourcemap: this.sourceMap === "none" ? false : this.sourceMap,
        stdin: {
          contents: entrypointCode,
          resolveDir: dirname5(this.workflowsPath),
          sourcefile: entrypointPath,
          loader: "js"
        },
        outfile: "workflow-bundle.js",
        metafile: true,
        plugins: this.createPlugins(crossRuntimePlugin, temporalPlugin)
      });
    } catch (error) {
      if (error instanceof WorkflowBundleError) {
        throw error;
      }
      const details = isBuildFailure(error) ? this.remapErrors(error.errors) : error instanceof Error ? error.message : String(error);
      throw new WorkflowBundleError("BUILD_FAILED", { details });
    }
    if (pluginState.dynamicImports.length > 0) {
      const details = pluginState.dynamicImports.map((di) => `  - ${di.file}:${di.line}:${di.column}`).join(`
`);
      throw new WorkflowBundleError("DYNAMIC_IMPORT", {
        details: `Found ${pluginState.dynamicImports.length} dynamic import(s):
${details}`,
        hint: "Dynamic imports (import()) are not allowed in workflow code because " + "the module resolved at runtime may differ between original execution and replay. " + "Replace with static imports or move dynamic logic to Activities."
      });
    }
    if (pluginState.foundProblematicModules.size > 0) {
      const modules = Array.from(pluginState.foundProblematicModules.keys());
      let dependencyChain;
      if (result.metafile) {
        const chains = findAllDependencyChains(restoreMetafilePaths(result.metafile, this.workingDirectory()), pluginState.foundProblematicModules);
        for (const [moduleName, chain] of chains) {
          if (chain && chain.length > 0) {
            dependencyChain = formatDependencyChain(chain);
            this.logger.debug("Found dependency chain for forbidden module", {
              module: moduleName,
              chain: dependencyChain
            });
            break;
          }
        }
      }
      const details = Array.from(pluginState.foundProblematicModules.entries()).map(([mod, importer]) => `  - '${mod}' (imported from ${importer})`).join(`
`);
      throw new WorkflowBundleError("FORBIDDEN_MODULES", {
        modules,
        details,
        ...dependencyChain ? { dependencyChain } : {}
      });
    }
    if (pluginState.transitiveForbiddenModules.size > 0) {
      for (const [mod, importer] of pluginState.transitiveForbiddenModules) {
        const msg = `Transitive forbidden module '${mod}' imported from ${importer} (inside node_modules). This is unlikely to be reached at runtime.`;
        warnings.push(msg);
        this.logger.warn(msg);
      }
    }
    if (result.warnings.length > 0) {
      for (const warning of result.warnings) {
        warnings.push(warning.text);
        this.logger.warn("Build warning", { text: warning.text });
      }
    }
    if (!result.outputFiles || result.outputFiles.length === 0) {
      throw new WorkflowBundleError("BUILD_FAILED", {
        details: "esbuild produced no output files"
      });
    }
    const bundleFile = result.outputFiles.find((f) => f.path.endsWith(".js"));
    const mapFile = result.outputFiles.find((f) => f.path.endsWith(".map"));
    if (!bundleFile) {
      throw new WorkflowBundleError("BUILD_FAILED", {
        details: "esbuild produced no JavaScript output"
      });
    }
    const shimOptions = { sdkVersion: getTemporalWorkerVersion() };
    const shimmedCode = shimEsbuildOutput(restoreBundlePaths(bundleFile.text, this.workingDirectory()), shimOptions);
    const buildTime = Date.now() - startTime;
    const sizeKB = (shimmedCode.length / 1024).toFixed(1);
    this.logger.info("Workflow bundle created", {
      size: `${sizeKB}KB`,
      time: `${buildTime}ms`
    });
    const buildMeta = collectBuildMetadata();
    const metadata = this.report ? {
      createdAt: new Date().toISOString(),
      mode: this.mode,
      entryHash,
      bundlerVersion: getBundlerVersion(),
      temporalSdkVersion: getTemporalSdkVersion() ?? "unknown",
      externals: this.ignoreModules.length > 0 ? this.ignoreModules : undefined,
      warnings: warnings.length > 0 ? warnings : undefined,
      buildMetadata: buildMeta
    } : undefined;
    return {
      code: shimmedCode,
      sourceMap: mapFile ? shimSourceMap(restoreModulePaths(mapFile.text, this.workingDirectory()), shimOptions) : undefined,
      metadata
    };
  }
  isolationOptions = {
    esbuild: esbuild2,
    tsconfig: undefined,
    rejectForcedEsModules: true
  };
  remapErrors(errors) {
    remapBuildMessages(errors, this.isolationOptions, this.workingDirectory());
    return describeBuildMessages(errors);
  }
  workingDirectory() {
    return this.buildOptions?.absWorkingDir ?? process.cwd();
  }
  createPlugins(crossRuntimePlugin, temporalPlugin) {
    const isolationOptions = this.isolationOptions;
    return [
      createModuleNamespacePlugin(isolationOptions),
      ...wrapPluginsForModuleIsolation([
        crossRuntimePlugin,
        ...this.tsconfigPath ? [createTsconfigPathsPlugin({ tsconfigPath: this.tsconfigPath })] : [],
        temporalPlugin,
        ...this.buildOptions?.plugins ?? []
      ], isolationOptions),
      createCommonJsFallbackPlugin(isolationOptions),
      createCommonJsFallbackPlugin(isolationOptions, "file")
    ];
  }
  makeEntrypointPath() {
    const stat = statSync4(this.workflowsPath);
    if (stat.isFile()) {
      const { root, dir, name } = parse3(this.workflowsPath);
      return join5(root, dir, `${name}-autogenerated-entrypoint.cjs`);
    } else {
      const { root, dir, base } = parse3(this.workflowsPath);
      return join5(root, dir, `${base}-autogenerated-entrypoint.cjs`);
    }
  }
  createBuildOptions() {
    const entrypointOptions = {
      workflowsPath: this.workflowsPath,
      workflowInterceptorModules: this.workflowInterceptorModules,
      payloadConverterPath: this.payloadConverterPath,
      failureConverterPath: this.failureConverterPath
    };
    const entrypointCode = generateEntrypoint(entrypointOptions);
    const entrypointPath = this.makeEntrypointPath();
    const policy = loadDeterminismPolicy();
    const { plugin: temporalPlugin } = createTemporalPlugin({
      ignoreModules: this.ignoreModules,
      payloadConverterPath: this.payloadConverterPath,
      failureConverterPath: this.failureConverterPath,
      policy
    });
    const crossRuntimeConfig = resolveCrossRuntimeConfig(this.workflowsPath, this.inputFlavor, this.denoConfigPath, this.importMapPath);
    const crossRuntimePlugin = createCrossRuntimePlugin(crossRuntimeConfig, this.workflowsPath);
    return {
      ...this.buildOptions,
      ...ENFORCED_OPTIONS,
      treeShaking: this.treeShaking,
      sourcemap: this.sourceMap === "none" ? false : this.sourceMap,
      stdin: {
        contents: entrypointCode,
        resolveDir: dirname5(this.workflowsPath),
        sourcefile: entrypointPath,
        loader: "js"
      },
      outfile: "workflow-bundle.js",
      metafile: false,
      plugins: this.createPlugins(crossRuntimePlugin, temporalPlugin)
    };
  }
  async createContext() {
    if (this.bundler === "bun") {
      throw new WorkflowBundleError("CONFIG_INVALID", {
        violations: [
          "createContext() is not supported with the Bun bundler backend. " + 'Use bundler: "esbuild" or call createBundle() instead.'
        ]
      });
    }
    if (!existsSync5(this.workflowsPath)) {
      throw new WorkflowBundleError("ENTRYPOINT_NOT_FOUND", {
        details: `Path does not exist: ${this.workflowsPath}`
      });
    }
    const entrypointOptions = {
      workflowsPath: this.workflowsPath,
      workflowInterceptorModules: this.workflowInterceptorModules,
      payloadConverterPath: this.payloadConverterPath,
      failureConverterPath: this.failureConverterPath
    };
    const entryHash = hashEntrypoint(entrypointOptions);
    const buildOptions = this.createBuildOptions();
    const ctx = await esbuild2.context(buildOptions);
    this.logger.debug("Created reusable build context", {
      workflowsPath: this.workflowsPath
    });
    return {
      rebuild: async () => {
        const result = await ctx.rebuild().catch((error) => {
          if (isBuildFailure(error)) {
            error.message = this.remapErrors(error.errors);
          }
          throw error;
        });
        return this.processBuildResult(result, entryHash);
      },
      dispose: async () => {
        await ctx.dispose();
        this.logger.debug("Disposed build context");
      }
    };
  }
  async watch(onChange, watchOptions) {
    if (this.bundler === "bun") {
      throw new WorkflowBundleError("CONFIG_INVALID", {
        violations: [
          "watch() is not supported with the Bun bundler backend. " + 'Use bundler: "esbuild" for watch mode.'
        ]
      });
    }
    if (!existsSync5(this.workflowsPath)) {
      throw new WorkflowBundleError("ENTRYPOINT_NOT_FOUND", {
        details: `Path does not exist: ${this.workflowsPath}`
      });
    }
    const entrypointOptions = {
      workflowsPath: this.workflowsPath,
      workflowInterceptorModules: this.workflowInterceptorModules,
      payloadConverterPath: this.payloadConverterPath,
      failureConverterPath: this.failureConverterPath
    };
    const entryHash = hashEntrypoint(entrypointOptions);
    const buildOptions = this.createBuildOptions();
    let running = true;
    const debounceMs = watchOptions?.debounce ?? 0;
    let debounceTimer = null;
    const ctx = await esbuild2.context({
      ...buildOptions,
      plugins: [
        ...buildOptions.plugins ?? [],
        {
          name: "temporal-watch-callback",
          setup: (build) => {
            build.onEnd((result) => {
              if (!running)
                return;
              if (result.errors.length > 0) {
                remapBuildMessages(result.errors, this.isolationOptions, this.workingDirectory());
              }
              const deliver = () => {
                try {
                  const bundle = this.processBuildResult(result, entryHash);
                  onChange(bundle);
                } catch (error) {
                  onChange(null, error instanceof Error ? error : new Error(String(error)));
                }
              };
              if (debounceMs > 0) {
                if (debounceTimer)
                  clearTimeout(debounceTimer);
                debounceTimer = setTimeout(deliver, debounceMs);
              } else {
                deliver();
              }
            });
          }
        }
      ]
    });
    await ctx.watch();
    this.logger.info("Watching for changes", { path: this.workflowsPath });
    try {
      const initialBundle = await this.createBundle();
      onChange(initialBundle);
    } catch (error) {
      onChange(null, error instanceof Error ? error : new Error(String(error)));
    }
    return {
      async stop() {
        running = false;
        await ctx.dispose();
      },
      get running() {
        return running;
      }
    };
  }
  processBuildResult(result, entryHash) {
    if (result.errors.length > 0) {
      const message = result.errors.map((e) => e.text).join(`
`);
      throw new WorkflowBundleError("BUILD_FAILED", { details: message });
    }
    const warnings = [];
    if (result.warnings.length > 0) {
      for (const warning of result.warnings) {
        warnings.push(warning.text);
        this.logger.warn("Build warning", { text: warning.text });
      }
    }
    if (!result.outputFiles || result.outputFiles.length === 0) {
      throw new WorkflowBundleError("BUILD_FAILED", {
        details: "esbuild produced no output files"
      });
    }
    const bundleFile = result.outputFiles.find((f) => f.path.endsWith(".js"));
    const mapFile = result.outputFiles.find((f) => f.path.endsWith(".map"));
    if (!bundleFile) {
      throw new WorkflowBundleError("BUILD_FAILED", {
        details: "esbuild produced no JavaScript output"
      });
    }
    const shimOptions = { sdkVersion: getTemporalWorkerVersion() };
    const shimmedCode = shimEsbuildOutput(restoreBundlePaths(bundleFile.text, this.workingDirectory()), shimOptions);
    const metadata = this.report ? {
      createdAt: new Date().toISOString(),
      mode: this.mode,
      entryHash,
      bundlerVersion: getBundlerVersion(),
      temporalSdkVersion: getTemporalSdkVersion() ?? "unknown",
      externals: this.ignoreModules.length > 0 ? this.ignoreModules : undefined,
      warnings: warnings.length > 0 ? warnings : undefined
    } : undefined;
    return {
      code: shimmedCode,
      sourceMap: mapFile ? shimSourceMap(restoreModulePaths(mapFile.text, this.workingDirectory()), shimOptions) : undefined,
      metadata
    };
  }
}
async function bundleWorkflowCode(options) {
  const bundler = new WorkflowCodeBundler(options);
  return bundler.createBundle();
}
async function watchWorkflowCode(options, onChange) {
  const bundler = new WorkflowCodeBundler(options);
  return bundler.watch(onChange);
}
function isBuildFailure(error) {
  return error instanceof Error && Array.isArray(error.errors);
}

// src/ci-output.ts
function generateCIReport(bundle, options) {
  const report = {
    success: true,
    build: {
      size: bundle.code.length,
      mode: bundle.metadata?.mode ?? "unknown",
      ...bundle.metadata?.bundlerVersion !== undefined && {
        bundlerVersion: bundle.metadata.bundlerVersion
      },
      ...bundle.metadata?.temporalSdkVersion !== undefined && {
        sdkVersion: bundle.metadata.temporalSdkVersion
      }
    }
  };
  if (options?.sizeAnalysis) {
    report.build.gzipSize = options.sizeAnalysis.gzipSize;
    report.build.moduleCount = options.sizeAnalysis.moduleCount;
    if (options.sizeAnalysis.budgetResult) {
      report.budget = options.sizeAnalysis.budgetResult;
      if (report.budget.status === "fail") {
        report.success = false;
      }
    }
  }
  if (options?.comparison) {
    report.comparison = {
      previousSize: options.comparison.previousSize,
      currentSize: options.comparison.currentSize,
      delta: options.comparison.delta,
      deltaPercentage: options.comparison.deltaPercentage
    };
  }
  if (options?.errors?.length) {
    report.errors = options.errors;
    report.success = false;
  }
  if (options?.warnings?.length) {
    report.warnings = options.warnings;
  }
  if (bundle.metadata?.warnings?.length) {
    report.warnings = [...report.warnings ?? [], ...bundle.metadata.warnings];
  }
  return report;
}
function formatCIReportText(report) {
  const lines = [];
  if (report.build) {
    lines.push(`Bundle size: ${formatBytes(report.build.size)}`);
    if (report.build.gzipSize) {
      lines.push(`Gzip size: ${formatBytes(report.build.gzipSize)}`);
    }
    if (report.build.moduleCount) {
      lines.push(`Modules: ${report.build.moduleCount}`);
    }
  }
  if (report.budget) {
    const icon = report.budget.status === "pass" ? "PASS" : report.budget.status === "warn" ? "WARN" : "FAIL";
    lines.push(`Budget: [${icon}] ${report.budget.message}`);
  }
  if (report.comparison) {
    const sign = report.comparison.delta >= 0 ? "+" : "";
    lines.push(`Delta: ${sign}${formatBytes(report.comparison.delta)} (${sign}${report.comparison.deltaPercentage.toFixed(1)}%)`);
  }
  if (report.errors?.length) {
    lines.push(`
Errors:`);
    for (const error of report.errors) {
      lines.push(`  - ${error}`);
    }
  }
  if (report.warnings?.length) {
    lines.push(`
Warnings:`);
    for (const warning of report.warnings) {
      lines.push(`  - ${warning}`);
    }
  }
  return lines.join(`
`);
}
function formatBytes(bytes) {
  const abs = Math.abs(bytes);
  const sign = bytes < 0 ? "-" : "";
  if (abs < 1024)
    return `${sign}${abs} B`;
  if (abs < 1024 * 1024)
    return `${sign}${(abs / 1024).toFixed(1)} KB`;
  return `${sign}${(abs / (1024 * 1024)).toFixed(1)} MB`;
}

// src/dependency-chain.ts
function findEntrypoint2(metafile) {
  for (const output of Object.values(metafile.outputs)) {
    if (output.entryPoint) {
      return output.entryPoint;
    }
  }
  const allImported = new Set;
  for (const [, input] of Object.entries(metafile.inputs)) {
    for (const imp of input.imports) {
      allImported.add(imp.path);
    }
  }
  for (const inputPath of Object.keys(metafile.inputs)) {
    if (!allImported.has(inputPath)) {
      return inputPath;
    }
  }
  return;
}
function findDependencyChain2(metafile, targetModule) {
  const entrypoint = findEntrypoint2(metafile);
  if (!entrypoint) {
    return;
  }
  const forwardGraph = new Map;
  for (const [inputPath, input] of Object.entries(metafile.inputs)) {
    const imports = input.imports.map((imp) => imp.path);
    forwardGraph.set(inputPath, imports);
  }
  const actualTarget = findTargetModule2(metafile, targetModule);
  if (!actualTarget) {
    return;
  }
  const visited = new Set;
  const queue = [
    { path: entrypoint, chain: [entrypoint] }
  ];
  while (queue.length > 0) {
    const current = queue.shift();
    if (!current)
      break;
    if (current.path === actualTarget) {
      return current.chain;
    }
    if (visited.has(current.path)) {
      continue;
    }
    visited.add(current.path);
    const imports = forwardGraph.get(current.path) ?? [];
    for (const imp of imports) {
      if (!visited.has(imp)) {
        queue.push({
          path: imp,
          chain: [...current.chain, imp]
        });
      }
    }
  }
  return;
}
function findTargetModule2(metafile, targetModule) {
  for (const inputPath of Object.keys(metafile.inputs)) {
    if (inputPath === targetModule) {
      return inputPath;
    }
    if (inputPath.endsWith(`/${targetModule}`)) {
      return inputPath;
    }
    if (inputPath.includes(`node_modules/${targetModule}`)) {
      return inputPath;
    }
  }
  for (const input of Object.values(metafile.inputs)) {
    for (const imp of input.imports) {
      if (imp.path === targetModule) {
        return imp.path;
      }
      if (imp.path.includes(`:${targetModule}`)) {
        return imp.path;
      }
      if (imp.path.endsWith(`/${targetModule}`)) {
        return imp.path;
      }
    }
  }
  return;
}
function findAllDependencyChains2(metafile, targetModules) {
  const results = new Map;
  for (const [moduleName] of targetModules) {
    const chain = findDependencyChain2(metafile, moduleName);
    results.set(moduleName, chain);
  }
  return results;
}
function formatDependencyChain2(chain) {
  return chain.map((path) => {
    const nodeModulesMatch = path.match(/node_modules\/(.+)/);
    if (nodeModulesMatch) {
      return nodeModulesMatch[1] ?? path;
    }
    const namespaceMatch = path.match(/^temporal-(forbidden|ignored):(.+)$/);
    if (namespaceMatch) {
      const [, type, moduleName] = namespaceMatch;
      return `${moduleName} (${type})`;
    }
    if (path.startsWith("./")) {
      return path.slice(2);
    }
    return path;
  });
}
function summarizeDependencyChain(chain) {
  const formatted = formatDependencyChain2(chain);
  return formatted.join(" → ");
}

// src/bundler.ts
import { existsSync as existsSync6, statSync as statSync5 } from "node:fs";
import { dirname as dirname6, join as join6, parse as parse4 } from "node:path";
import * as esbuild3 from "esbuild";
var nullLogger2 = {
  trace() {},
  debug() {},
  info() {},
  warn() {},
  error() {}
};
var ENFORCED_OPTIONS2 = {
  bundle: true,
  format: "cjs",
  platform: "node",
  target: "es2020",
  write: false,
  minify: false,
  minifyIdentifiers: false,
  minifySyntax: false,
  minifyWhitespace: false,
  splitting: false,
  keepNames: true,
  logLevel: "silent",
  charset: "utf8",
  legalComments: "none"
};
function collectBuildMetadata2() {
  const meta = {
    buildTime: new Date().toISOString(),
    runtimeVersion: typeof Bun !== "undefined" ? `bun/${Bun.version}` : `node/${process.version}`
  };
  try {
    const gitCommit = Bun.spawnSync(["git", "rev-parse", "HEAD"]);
    if (gitCommit.exitCode === 0) {
      meta.gitCommit = gitCommit.stdout.toString().trim();
    }
    const gitBranch = Bun.spawnSync(["git", "rev-parse", "--abbrev-ref", "HEAD"]);
    if (gitBranch.exitCode === 0) {
      meta.gitBranch = gitBranch.stdout.toString().trim();
    }
  } catch {}
  if (process.env["GITHUB_ACTIONS"]) {
    meta.ci = "github-actions";
  } else if (process.env["GITLAB_CI"]) {
    meta.ci = "gitlab-ci";
  } else if (process.env["CIRCLECI"]) {
    meta.ci = "circleci";
  } else if (process.env["CI"]) {
    meta.ci = "ci";
  }
  return meta;
}
function resolveTsconfigPath2(option, workflowsPath) {
  if (option === true) {
    return findTsconfig(workflowsPath);
  }
  if (typeof option === "string") {
    return option;
  }
  return;
}
function validateUserOptions2(opts) {
  if (!opts)
    return;
  const violations = [];
  if (opts.minify === true) {
    violations.push("minify: true breaks workflow type names");
  }
  if (opts.minifyIdentifiers === true) {
    violations.push("minifyIdentifiers: true breaks workflow type names");
  }
  if (opts.splitting === true) {
    violations.push("splitting: true not supported in workflow isolate");
  }
  if (opts.format && opts.format !== "cjs") {
    violations.push(`format must be 'cjs', got '${opts.format}'`);
  }
  if (opts.keepNames === false) {
    violations.push("keepNames: false breaks workflow type inference");
  }
  if (violations.length > 0) {
    throw new WorkflowBundleError("CONFIG_INVALID", { violations });
  }
}

class WorkflowCodeBundler2 {
  logger;
  workflowsPath;
  workflowInterceptorModules;
  payloadConverterPath;
  failureConverterPath;
  ignoreModules;
  mode;
  sourceMap;
  buildOptions;
  plugins;
  report;
  inputFlavor;
  denoConfigPath;
  importMapPath;
  tsconfigPath;
  treeShaking;
  bundler;
  constructor(options) {
    let resolvedOptions = options;
    const plugins = options.plugins ?? [];
    for (const plugin of plugins) {
      if (plugin.configureBundler) {
        resolvedOptions = plugin.configureBundler(resolvedOptions);
      }
    }
    this.logger = resolvedOptions.logger ?? nullLogger2;
    this.workflowsPath = resolvedOptions.workflowsPath;
    this.workflowInterceptorModules = resolvedOptions.workflowInterceptorModules ?? [];
    this.payloadConverterPath = resolvedOptions.payloadConverterPath;
    this.failureConverterPath = resolvedOptions.failureConverterPath;
    this.ignoreModules = resolvedOptions.ignoreModules ?? [];
    this.mode = resolvedOptions.mode ?? "development";
    this.sourceMap = resolvedOptions.sourceMap ?? "inline";
    this.buildOptions = resolvedOptions.buildOptions;
    this.plugins = plugins;
    this.report = resolvedOptions.report !== false;
    this.inputFlavor = resolvedOptions.inputFlavor;
    this.denoConfigPath = resolvedOptions.denoConfigPath;
    this.importMapPath = resolvedOptions.importMapPath;
    this.tsconfigPath = resolveTsconfigPath2(resolvedOptions.tsconfigPath, resolvedOptions.workflowsPath);
    this.isolationOptions.tsconfig = this.tsconfigPath;
    this.treeShaking = resolvedOptions.treeShaking !== false;
    this.bundler = resolveBundlerBackend(resolvedOptions.bundler, this.logger);
    if (this.bundler === "esbuild") {
      validateUserOptions2(this.buildOptions);
    }
  }
  async createBundle() {
    if (this.bundler === "bun") {
      return bunBuildBundle({
        workflowsPath: this.workflowsPath,
        workflowInterceptorModules: this.workflowInterceptorModules,
        payloadConverterPath: this.payloadConverterPath,
        failureConverterPath: this.failureConverterPath,
        ignoreModules: this.ignoreModules,
        mode: this.mode,
        sourceMap: this.sourceMap,
        report: this.report,
        inputFlavor: this.inputFlavor,
        denoConfigPath: this.denoConfigPath,
        importMapPath: this.importMapPath,
        tsconfigPath: this.tsconfigPath,
        logger: this.logger,
        ...this.buildOptions && { buildOptions: this.buildOptions }
      });
    }
    const startTime = Date.now();
    if (!existsSync6(this.workflowsPath)) {
      throw new WorkflowBundleError("ENTRYPOINT_NOT_FOUND", {
        details: `Path does not exist: ${this.workflowsPath}`
      });
    }
    const entrypointOptions = {
      workflowsPath: this.workflowsPath,
      workflowInterceptorModules: this.workflowInterceptorModules,
      payloadConverterPath: this.payloadConverterPath,
      failureConverterPath: this.failureConverterPath
    };
    const entrypointCode = generateEntrypoint(entrypointOptions);
    const entryHash = hashEntrypoint(entrypointOptions);
    const entrypointPath = this.makeEntrypointPath();
    this.logger.debug("Starting bundle", { entrypointPath, mode: this.mode });
    const policy = loadDeterminismPolicy();
    const { plugin: temporalPlugin, state: pluginState } = createTemporalPlugin({
      ignoreModules: this.ignoreModules,
      payloadConverterPath: this.payloadConverterPath,
      failureConverterPath: this.failureConverterPath,
      policy
    });
    const crossRuntimeConfig = resolveCrossRuntimeConfig(this.workflowsPath, this.inputFlavor, this.denoConfigPath, this.importMapPath);
    const crossRuntimePlugin = createCrossRuntimePlugin(crossRuntimeConfig, this.workflowsPath);
    this.logger.debug("Cross-runtime config", {
      inputFlavor: crossRuntimeConfig.inputFlavor,
      denoConfigPath: crossRuntimeConfig.denoConfigPath,
      importMapPath: crossRuntimeConfig.importMapPath
    });
    const warnings = [];
    let result;
    try {
      result = await esbuild3.build({
        ...this.buildOptions,
        ...ENFORCED_OPTIONS2,
        treeShaking: this.treeShaking,
        sourcemap: this.sourceMap === "none" ? false : this.sourceMap,
        stdin: {
          contents: entrypointCode,
          resolveDir: dirname6(this.workflowsPath),
          sourcefile: entrypointPath,
          loader: "js"
        },
        outfile: "workflow-bundle.js",
        metafile: true,
        plugins: this.createPlugins(crossRuntimePlugin, temporalPlugin)
      });
    } catch (error) {
      if (error instanceof WorkflowBundleError) {
        throw error;
      }
      const details = isBuildFailure2(error) ? this.remapErrors(error.errors) : error instanceof Error ? error.message : String(error);
      throw new WorkflowBundleError("BUILD_FAILED", { details });
    }
    if (pluginState.dynamicImports.length > 0) {
      const details = pluginState.dynamicImports.map((di) => `  - ${di.file}:${di.line}:${di.column}`).join(`
`);
      throw new WorkflowBundleError("DYNAMIC_IMPORT", {
        details: `Found ${pluginState.dynamicImports.length} dynamic import(s):
${details}`,
        hint: "Dynamic imports (import()) are not allowed in workflow code because " + "the module resolved at runtime may differ between original execution and replay. " + "Replace with static imports or move dynamic logic to Activities."
      });
    }
    if (pluginState.foundProblematicModules.size > 0) {
      const modules = Array.from(pluginState.foundProblematicModules.keys());
      let dependencyChain;
      if (result.metafile) {
        const chains = findAllDependencyChains(restoreMetafilePaths(result.metafile, this.workingDirectory()), pluginState.foundProblematicModules);
        for (const [moduleName, chain] of chains) {
          if (chain && chain.length > 0) {
            dependencyChain = formatDependencyChain(chain);
            this.logger.debug("Found dependency chain for forbidden module", {
              module: moduleName,
              chain: dependencyChain
            });
            break;
          }
        }
      }
      const details = Array.from(pluginState.foundProblematicModules.entries()).map(([mod, importer]) => `  - '${mod}' (imported from ${importer})`).join(`
`);
      throw new WorkflowBundleError("FORBIDDEN_MODULES", {
        modules,
        details,
        ...dependencyChain ? { dependencyChain } : {}
      });
    }
    if (pluginState.transitiveForbiddenModules.size > 0) {
      for (const [mod, importer] of pluginState.transitiveForbiddenModules) {
        const msg = `Transitive forbidden module '${mod}' imported from ${importer} (inside node_modules). This is unlikely to be reached at runtime.`;
        warnings.push(msg);
        this.logger.warn(msg);
      }
    }
    if (result.warnings.length > 0) {
      for (const warning of result.warnings) {
        warnings.push(warning.text);
        this.logger.warn("Build warning", { text: warning.text });
      }
    }
    if (!result.outputFiles || result.outputFiles.length === 0) {
      throw new WorkflowBundleError("BUILD_FAILED", {
        details: "esbuild produced no output files"
      });
    }
    const bundleFile = result.outputFiles.find((f) => f.path.endsWith(".js"));
    const mapFile = result.outputFiles.find((f) => f.path.endsWith(".map"));
    if (!bundleFile) {
      throw new WorkflowBundleError("BUILD_FAILED", {
        details: "esbuild produced no JavaScript output"
      });
    }
    const shimOptions = { sdkVersion: getTemporalWorkerVersion() };
    const shimmedCode = shimEsbuildOutput(restoreBundlePaths(bundleFile.text, this.workingDirectory()), shimOptions);
    const buildTime = Date.now() - startTime;
    const sizeKB = (shimmedCode.length / 1024).toFixed(1);
    this.logger.info("Workflow bundle created", {
      size: `${sizeKB}KB`,
      time: `${buildTime}ms`
    });
    const buildMeta = collectBuildMetadata2();
    const metadata = this.report ? {
      createdAt: new Date().toISOString(),
      mode: this.mode,
      entryHash,
      bundlerVersion: getBundlerVersion(),
      temporalSdkVersion: getTemporalSdkVersion() ?? "unknown",
      externals: this.ignoreModules.length > 0 ? this.ignoreModules : undefined,
      warnings: warnings.length > 0 ? warnings : undefined,
      buildMetadata: buildMeta
    } : undefined;
    return {
      code: shimmedCode,
      sourceMap: mapFile ? shimSourceMap(restoreModulePaths(mapFile.text, this.workingDirectory()), shimOptions) : undefined,
      metadata
    };
  }
  isolationOptions = {
    esbuild: esbuild3,
    tsconfig: undefined,
    rejectForcedEsModules: true
  };
  remapErrors(errors) {
    remapBuildMessages(errors, this.isolationOptions, this.workingDirectory());
    return describeBuildMessages(errors);
  }
  workingDirectory() {
    return this.buildOptions?.absWorkingDir ?? process.cwd();
  }
  createPlugins(crossRuntimePlugin, temporalPlugin) {
    const isolationOptions = this.isolationOptions;
    return [
      createModuleNamespacePlugin(isolationOptions),
      ...wrapPluginsForModuleIsolation([
        crossRuntimePlugin,
        ...this.tsconfigPath ? [createTsconfigPathsPlugin({ tsconfigPath: this.tsconfigPath })] : [],
        temporalPlugin,
        ...this.buildOptions?.plugins ?? []
      ], isolationOptions),
      createCommonJsFallbackPlugin(isolationOptions),
      createCommonJsFallbackPlugin(isolationOptions, "file")
    ];
  }
  makeEntrypointPath() {
    const stat = statSync5(this.workflowsPath);
    if (stat.isFile()) {
      const { root, dir, name } = parse4(this.workflowsPath);
      return join6(root, dir, `${name}-autogenerated-entrypoint.cjs`);
    } else {
      const { root, dir, base } = parse4(this.workflowsPath);
      return join6(root, dir, `${base}-autogenerated-entrypoint.cjs`);
    }
  }
  createBuildOptions() {
    const entrypointOptions = {
      workflowsPath: this.workflowsPath,
      workflowInterceptorModules: this.workflowInterceptorModules,
      payloadConverterPath: this.payloadConverterPath,
      failureConverterPath: this.failureConverterPath
    };
    const entrypointCode = generateEntrypoint(entrypointOptions);
    const entrypointPath = this.makeEntrypointPath();
    const policy = loadDeterminismPolicy();
    const { plugin: temporalPlugin } = createTemporalPlugin({
      ignoreModules: this.ignoreModules,
      payloadConverterPath: this.payloadConverterPath,
      failureConverterPath: this.failureConverterPath,
      policy
    });
    const crossRuntimeConfig = resolveCrossRuntimeConfig(this.workflowsPath, this.inputFlavor, this.denoConfigPath, this.importMapPath);
    const crossRuntimePlugin = createCrossRuntimePlugin(crossRuntimeConfig, this.workflowsPath);
    return {
      ...this.buildOptions,
      ...ENFORCED_OPTIONS2,
      treeShaking: this.treeShaking,
      sourcemap: this.sourceMap === "none" ? false : this.sourceMap,
      stdin: {
        contents: entrypointCode,
        resolveDir: dirname6(this.workflowsPath),
        sourcefile: entrypointPath,
        loader: "js"
      },
      outfile: "workflow-bundle.js",
      metafile: false,
      plugins: this.createPlugins(crossRuntimePlugin, temporalPlugin)
    };
  }
  async createContext() {
    if (this.bundler === "bun") {
      throw new WorkflowBundleError("CONFIG_INVALID", {
        violations: [
          "createContext() is not supported with the Bun bundler backend. " + 'Use bundler: "esbuild" or call createBundle() instead.'
        ]
      });
    }
    if (!existsSync6(this.workflowsPath)) {
      throw new WorkflowBundleError("ENTRYPOINT_NOT_FOUND", {
        details: `Path does not exist: ${this.workflowsPath}`
      });
    }
    const entrypointOptions = {
      workflowsPath: this.workflowsPath,
      workflowInterceptorModules: this.workflowInterceptorModules,
      payloadConverterPath: this.payloadConverterPath,
      failureConverterPath: this.failureConverterPath
    };
    const entryHash = hashEntrypoint(entrypointOptions);
    const buildOptions = this.createBuildOptions();
    const ctx = await esbuild3.context(buildOptions);
    this.logger.debug("Created reusable build context", {
      workflowsPath: this.workflowsPath
    });
    return {
      rebuild: async () => {
        const result = await ctx.rebuild().catch((error) => {
          if (isBuildFailure2(error)) {
            error.message = this.remapErrors(error.errors);
          }
          throw error;
        });
        return this.processBuildResult(result, entryHash);
      },
      dispose: async () => {
        await ctx.dispose();
        this.logger.debug("Disposed build context");
      }
    };
  }
  async watch(onChange, watchOptions) {
    if (this.bundler === "bun") {
      throw new WorkflowBundleError("CONFIG_INVALID", {
        violations: [
          "watch() is not supported with the Bun bundler backend. " + 'Use bundler: "esbuild" for watch mode.'
        ]
      });
    }
    if (!existsSync6(this.workflowsPath)) {
      throw new WorkflowBundleError("ENTRYPOINT_NOT_FOUND", {
        details: `Path does not exist: ${this.workflowsPath}`
      });
    }
    const entrypointOptions = {
      workflowsPath: this.workflowsPath,
      workflowInterceptorModules: this.workflowInterceptorModules,
      payloadConverterPath: this.payloadConverterPath,
      failureConverterPath: this.failureConverterPath
    };
    const entryHash = hashEntrypoint(entrypointOptions);
    const buildOptions = this.createBuildOptions();
    let running = true;
    const debounceMs = watchOptions?.debounce ?? 0;
    let debounceTimer = null;
    const ctx = await esbuild3.context({
      ...buildOptions,
      plugins: [
        ...buildOptions.plugins ?? [],
        {
          name: "temporal-watch-callback",
          setup: (build) => {
            build.onEnd((result) => {
              if (!running)
                return;
              if (result.errors.length > 0) {
                remapBuildMessages(result.errors, this.isolationOptions, this.workingDirectory());
              }
              const deliver = () => {
                try {
                  const bundle = this.processBuildResult(result, entryHash);
                  onChange(bundle);
                } catch (error) {
                  onChange(null, error instanceof Error ? error : new Error(String(error)));
                }
              };
              if (debounceMs > 0) {
                if (debounceTimer)
                  clearTimeout(debounceTimer);
                debounceTimer = setTimeout(deliver, debounceMs);
              } else {
                deliver();
              }
            });
          }
        }
      ]
    });
    await ctx.watch();
    this.logger.info("Watching for changes", { path: this.workflowsPath });
    try {
      const initialBundle = await this.createBundle();
      onChange(initialBundle);
    } catch (error) {
      onChange(null, error instanceof Error ? error : new Error(String(error)));
    }
    return {
      async stop() {
        running = false;
        await ctx.dispose();
      },
      get running() {
        return running;
      }
    };
  }
  processBuildResult(result, entryHash) {
    if (result.errors.length > 0) {
      const message = result.errors.map((e) => e.text).join(`
`);
      throw new WorkflowBundleError("BUILD_FAILED", { details: message });
    }
    const warnings = [];
    if (result.warnings.length > 0) {
      for (const warning of result.warnings) {
        warnings.push(warning.text);
        this.logger.warn("Build warning", { text: warning.text });
      }
    }
    if (!result.outputFiles || result.outputFiles.length === 0) {
      throw new WorkflowBundleError("BUILD_FAILED", {
        details: "esbuild produced no output files"
      });
    }
    const bundleFile = result.outputFiles.find((f) => f.path.endsWith(".js"));
    const mapFile = result.outputFiles.find((f) => f.path.endsWith(".map"));
    if (!bundleFile) {
      throw new WorkflowBundleError("BUILD_FAILED", {
        details: "esbuild produced no JavaScript output"
      });
    }
    const shimOptions = { sdkVersion: getTemporalWorkerVersion() };
    const shimmedCode = shimEsbuildOutput(restoreBundlePaths(bundleFile.text, this.workingDirectory()), shimOptions);
    const metadata = this.report ? {
      createdAt: new Date().toISOString(),
      mode: this.mode,
      entryHash,
      bundlerVersion: getBundlerVersion(),
      temporalSdkVersion: getTemporalSdkVersion() ?? "unknown",
      externals: this.ignoreModules.length > 0 ? this.ignoreModules : undefined,
      warnings: warnings.length > 0 ? warnings : undefined
    } : undefined;
    return {
      code: shimmedCode,
      sourceMap: mapFile ? shimSourceMap(restoreModulePaths(mapFile.text, this.workingDirectory()), shimOptions) : undefined,
      metadata
    };
  }
}
async function bundleWorkflowCode2(options) {
  const bundler = new WorkflowCodeBundler2(options);
  return bundler.createBundle();
}
function isBuildFailure2(error) {
  return error instanceof Error && Array.isArray(error.errors);
}

// src/determinism-verify.ts
async function verifyDeterministicBuild(options, buildCount = 3) {
  const count = Math.max(2, Math.min(buildCount, 10));
  const hashes = [];
  const codes = [];
  for (let i = 0;i < count; i++) {
    const bundle = await bundleWorkflowCode2({
      ...options,
      report: false
    });
    const normalizedCode = normalizeForComparison(bundle.code);
    const hash = new Bun.CryptoHasher("sha256").update(normalizedCode).digest("hex");
    hashes.push(hash);
    codes.push(normalizedCode);
  }
  const referenceHash = hashes[0];
  const allMatch = hashes.every((h) => h === referenceHash);
  let differences;
  if (!allMatch) {
    differences = findDifferences(codes);
  }
  return {
    deterministic: allMatch,
    buildCount: count,
    referenceHash,
    hashes,
    ...differences !== undefined && { differences }
  };
}
function normalizeForComparison(code) {
  return code.replace(/\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}.\d{3}Z/g, "<TIMESTAMP>").replace(/\b\d{13}\b/g, "<UNIX_TS>").replace(/\/\*\s*__TEMPORAL_BUNDLE_METADATA__[\s\S]*?\*\//g, "<METADATA>");
}
function findDifferences(codes) {
  const differences = [];
  const reference = codes[0];
  const refLines = reference.split(`
`);
  for (let i = 1;i < codes.length; i++) {
    const compareLines = codes[i].split(`
`);
    const maxLines = Math.max(refLines.length, compareLines.length);
    for (let line = 0;line < maxLines; line++) {
      const refLine = refLines[line];
      const cmpLine = compareLines[line];
      if (refLine !== cmpLine) {
        differences.push(`Build 0 vs Build ${i}, line ${line + 1}:
` + `  - ${refLine?.slice(0, 100) ?? "(missing)"}
` + `  + ${cmpLine?.slice(0, 100) ?? "(missing)"}`);
        if (differences.length >= 5) {
          differences.push("... (truncated)");
          return differences;
        }
      }
    }
  }
  return differences;
}

// src/entrypoint.ts
function generateEntrypoint2(options) {
  const { workflowsPath, workflowInterceptorModules } = options;
  const uniqueInterceptors = [...new Set(workflowInterceptorModules)];
  const interceptorRequires = uniqueInterceptors.map((mod) => `    require(${JSON.stringify(mod)}),`).join(`
`);
  return `// Auto-generated entrypoint for Temporal workflow bundle
const api = require('@temporalio/workflow/lib/worker-interface');
exports.api = api;

const { overrideGlobals } = require('@temporalio/workflow/lib/global-overrides');
overrideGlobals();

/**
 * Stabilize workflow function names to survive minification.
 * Sets fn.name from the export key for all function exports.
 */
function stabilizeWorkflowNames(workflows) {
  var stabilized = {};
  for (var [name, value] of Object.entries(workflows)) {
    if (typeof value === 'function') {
      // Define the name property to match the export key
      // This ensures workflow type names survive minification
      Object.defineProperty(value, "name", {
        value: name,
        writable: false,
        configurable: true,
      });
    }
    stabilized[name] = value;
  }
  return stabilized;
}

exports.importWorkflows = function importWorkflows() {
  var workflows = require(${JSON.stringify(workflowsPath)});
  return stabilizeWorkflowNames(workflows);
};

exports.importInterceptors = function importInterceptors() {
  return [
${interceptorRequires}
  ];
};
`;
}

// src/errors.ts
class WorkflowBundleError2 extends Error {
  code;
  context;
  constructor(code, context = {}) {
    const message = formatErrorMessage2(code, context);
    super(message);
    this.name = "WorkflowBundleError";
    this.code = code;
    this.context = context;
    Object.setPrototypeOf(this, WorkflowBundleError2.prototype);
  }
}
function formatErrorMessage2(code, context) {
  const parts = [];
  switch (code) {
    case "FORBIDDEN_MODULES":
      parts.push("Your Workflow code (or a library used by your Workflow code) is importing disallowed modules:");
      if (context.modules) {
        parts.push(context.modules.map((m) => `  - '${m}'`).join(`
`));
      }
      if (context.details) {
        parts.push("", context.details);
      }
      parts.push("", "These modules can't be used in workflow context as they might break determinism.");
      break;
    case "DYNAMIC_IMPORT":
      parts.push("Dynamic imports are not supported in workflow code.", "", "Workflow code must have static imports so that all dependencies can be bundled.");
      if (context.details) {
        parts.push("", context.details);
      }
      break;
    case "RESOLUTION_FAILED":
      parts.push("Failed to resolve module import.");
      if (context.modules && context.modules.length > 0) {
        parts.push(`  Module: '${context.modules[0]}'`);
      }
      if (context.details) {
        parts.push("", context.details);
      }
      break;
    case "IGNORED_MODULE_USED":
      parts.push("A module that was marked as ignored was executed at runtime.");
      if (context.modules && context.modules.length > 0) {
        parts.push(`  Module: '${context.modules[0]}'`);
      }
      parts.push("", "This indicates the module is actually used in workflow code.");
      break;
    case "CONFIG_INVALID":
      parts.push("Invalid bundler configuration:");
      if (context.violations) {
        parts.push(context.violations.map((v) => `  - ${v}`).join(`
`));
      }
      break;
    case "BUILD_FAILED":
      parts.push("Bundle build failed.");
      if (context.details) {
        parts.push("", context.details);
      }
      break;
    case "ENTRYPOINT_NOT_FOUND":
      parts.push("Workflow entrypoint not found.");
      if (context.details) {
        parts.push("", context.details);
      }
      break;
  }
  if (context.dependencyChain && context.dependencyChain.length > 0) {
    parts.push("", "Dependency chain:");
    parts.push(context.dependencyChain.map((dep, i) => `  ${" ".repeat(i * 2)}→ ${dep}`).join(`
`));
  }
  if (context.hint) {
    parts.push("", `HINT: ${context.hint}`);
  } else {
    const defaultHint = getDefaultHint2(code);
    if (defaultHint) {
      parts.push("", `HINT: ${defaultHint}`);
    }
  }
  return parts.join(`
`);
}
function getDefaultHint2(code) {
  switch (code) {
    case "FORBIDDEN_MODULES":
      return `Consider the following options:
` + " • Make sure that activity code is not imported from workflow code. Use `import type` to import activity function signatures.\n" + ` • Move code that has non-deterministic behaviour to activities.
` + ` • If you know for sure that a disallowed module will not be used at runtime, add its name to 'ignoreModules'.
` + "See also: https://docs.temporal.io/typescript/determinism";
    case "DYNAMIC_IMPORT":
      return "Replace dynamic imports (import() or require with variables) with static imports.";
    case "RESOLUTION_FAILED":
      return "Check that the module is installed and the import path is correct.";
    case "IGNORED_MODULE_USED":
      return "Move this usage to an Activity or remove it from 'ignoreModules'.";
    case "CONFIG_INVALID":
      return "Review the bundler configuration and fix the listed violations.";
    case "BUILD_FAILED":
      return "Check the error details above for more information.";
    case "ENTRYPOINT_NOT_FOUND":
      return "Verify that workflowsPath points to a valid file or directory.";
    default:
      return;
  }
}

// src/esbuild-plugin.ts
import { readFileSync as readFileSync5 } from "node:fs";
import { builtinModules as builtinModules3 } from "node:module";
function createBuiltinPattern2() {
  const escaped = builtinModules3.map((m) => m.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  return new RegExp(`^(node:)?(${escaped.join("|")})(/.*)?$`);
}
var BUILTIN_PATTERN2 = createBuiltinPattern2();
function isIgnored2(module, ignoreModules) {
  const normalized = normalizeSpecifier(module);
  return ignoreModules.some((m) => normalized === m || normalized.startsWith(`${m}/`));
}
var typeImportPatternCache2 = new Map;
var namedImportPatternCache2 = new Map;
var valueImportPatternCache2 = new Map;
var requirePatternCache2 = new Map;
function getOrCreatePattern2(cache, key, factory) {
  let pattern = cache.get(key);
  if (!pattern) {
    pattern = factory();
    cache.set(key, pattern);
  }
  return pattern;
}
function isTypeOnlyImport2(modulePath, importerPath, importerContentsCache) {
  if (!importerPath.match(/\.[mc]?tsx?$/)) {
    return false;
  }
  try {
    let contents = importerContentsCache.get(importerPath);
    if (!contents) {
      contents = readFileSync5(importerPath, "utf-8");
      importerContentsCache.set(importerPath, contents);
    }
    const escapedPath = modulePath.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const typeImportPattern = getOrCreatePattern2(typeImportPatternCache2, escapedPath, () => new RegExp(`import\\s+type\\s+(?:\\{[^}]*\\}|\\*\\s+as\\s+\\w+)\\s+from\\s+['"]${escapedPath}['"]`));
    const namedImportPattern = getOrCreatePattern2(namedImportPatternCache2, escapedPath, () => new RegExp(`import\\s+\\{([^}]*)\\}\\s+from\\s+['"]${escapedPath}['"]`, "g"));
    namedImportPattern.lastIndex = 0;
    if (typeImportPattern.test(contents)) {
      return true;
    }
    let match;
    while ((match = namedImportPattern.exec(contents)) !== null) {
      const imports = match[1];
      const importNames = imports.split(",").map((s) => s.trim()).filter(Boolean);
      if (importNames.length === 0) {
        continue;
      }
      const allTypePrefixed = importNames.every((imp) => {
        return imp.startsWith("type ") || imp.startsWith("type\t");
      });
      if (!allTypePrefixed) {
        return false;
      }
    }
    if (typeImportPattern.test(contents)) {
      return true;
    }
    const valueImportPattern = getOrCreatePattern2(valueImportPatternCache2, escapedPath, () => new RegExp(`import\\s+(?!type\\s)[^'"]*['"]${escapedPath}['"]`));
    const requirePattern = getOrCreatePattern2(requirePatternCache2, escapedPath, () => new RegExp(`require\\s*\\(\\s*['"]${escapedPath}['"]\\s*\\)`));
    if (requirePattern.test(contents)) {
      return false;
    }
    if (valueImportPattern.test(contents)) {
      const lines = contents.split(`
`);
      for (const line of lines) {
        if (line.includes(modulePath) && line.includes("import")) {
          if (line.match(/import\s+type\s/)) {
            continue;
          }
          const inlineMatch = line.match(/import\s+\{([^}]*)\}/);
          if (inlineMatch) {
            const imports = inlineMatch[1].split(",").map((s) => s.trim()).filter(Boolean);
            const hasValueImport = imports.some((imp) => !imp.startsWith("type ") && !imp.startsWith("type\t"));
            if (hasValueImport) {
              return false;
            }
          } else {
            return false;
          }
        }
      }
    }
    return typeImportPattern.test(contents);
  } catch {
    return false;
  }
}
function createStubModule2(errorMessage) {
  const escaped = JSON.stringify(errorMessage);
  return `var handler = {
  get: function(_, prop) {
    if (prop === "__esModule" || prop === "default" || prop === Symbol.toStringTag) return;
    throw new Error(${escaped});
  },
  apply: function() {
    throw new Error(${escaped});
  }
};
var stub = new Proxy(function(){}, handler);
module.exports = stub;
module.exports.__esModule = true;
module.exports.default = stub;
`;
}
function inferLoader2(filePath) {
  const ext = filePath.slice(filePath.lastIndexOf("."));
  switch (ext) {
    case ".ts":
    case ".mts":
    case ".cts":
      return "ts";
    case ".tsx":
      return "tsx";
    case ".jsx":
      return "jsx";
    case ".mjs":
    case ".cjs":
    case ".js":
    default:
      return "js";
  }
}
function createTemporalPlugin2(options) {
  const { ignoreModules, payloadConverterPath, failureConverterPath } = options;
  const policy = options.policy ?? loadDeterminismPolicy();
  const state = {
    foundProblematicModules: new Map,
    transitiveForbiddenModules: new Map,
    dynamicImports: []
  };
  const importerContentsCache = new Map;
  const plugin = {
    name: "temporal-workflow",
    setup(build) {
      const foundProblematicModules = state.foundProblematicModules;
      build.onResolve({ filter: BUILTIN_PATTERN2 }, (args) => {
        const normalized = normalizeSpecifier(args.path);
        const baseName = normalized.split("/")[0] ?? normalized;
        if (isAllowedBuiltin(baseName)) {
          try {
            const stubPath = getModuleOverridePath(baseName);
            return { path: stubPath };
          } catch {}
        }
        if (isIgnored2(normalized, ignoreModules)) {
          return {
            path: normalized,
            namespace: "temporal-ignored"
          };
        }
        if (args.importer && isTypeOnlyImport2(args.path, args.importer, importerContentsCache)) {
          return {
            path: normalized,
            namespace: "temporal-type-only"
          };
        }
        const importer = args.importer || "unknown";
        if (importer.includes("/node_modules/") || importer.includes("\\node_modules\\")) {
          state.transitiveForbiddenModules.set(normalized, importer);
        } else {
          foundProblematicModules.set(normalized, importer);
        }
        return {
          path: normalized,
          namespace: "temporal-forbidden"
        };
      });
      build.onResolve({ filter: /^__temporal_custom_payload_converter$/ }, () => {
        if (payloadConverterPath) {
          return { path: payloadConverterPath };
        }
        return {
          path: "__temporal_custom_payload_converter",
          namespace: "temporal-converter-stub"
        };
      });
      build.onResolve({ filter: /^__temporal_custom_failure_converter$/ }, () => {
        if (failureConverterPath) {
          return { path: failureConverterPath };
        }
        return {
          path: "__temporal_custom_failure_converter",
          namespace: "temporal-converter-stub"
        };
      });
      build.onLoad({ filter: /.*/, namespace: "temporal-converter-stub" }, () => ({
        contents: "module.exports = { payloadConverter: undefined, failureConverter: undefined };",
        loader: "js"
      }));
      build.onResolve({
        filter: /[\\/](?:@temporalio|packages)[\\/]interceptors-opentelemetry[\\/](?:src|lib)[\\/]workflow[\\/]workflow-imports\.[jt]s$/
      }, (args) => {
        const implPath = args.path.replace(/workflow-imports\.[jt]s$/, "workflow-imports-impl.js");
        return { path: implPath };
      });
      build.onResolve({ filter: /.*/ }, (args) => {
        if (args.path[0] === "." || args.path[0] === "/") {
          return null;
        }
        const normalized = normalizeSpecifier(args.path);
        if (isIgnored2(normalized, ignoreModules)) {
          return {
            path: normalized,
            namespace: "temporal-ignored"
          };
        }
        if (isForbidden(normalized, policy)) {
          if (args.importer && isTypeOnlyImport2(args.path, args.importer, importerContentsCache)) {
            return {
              path: normalized,
              namespace: "temporal-type-only"
            };
          }
          const importer = args.importer || "unknown";
          if (importer.includes("/node_modules/") || importer.includes("\\node_modules\\")) {
            state.transitiveForbiddenModules.set(normalized, importer);
          } else {
            foundProblematicModules.set(normalized, importer);
          }
          return {
            path: normalized,
            namespace: "temporal-forbidden"
          };
        }
        return null;
      });
      build.onLoad({ filter: /.*/, namespace: "temporal-ignored" }, (args) => ({
        contents: createStubModule2(`Module "${args.path}" was ignored during bundling but was executed at runtime. ` + "This indicates the module is actually used in workflow code. " + "Move this usage to an Activity or remove it from 'ignoreModules'."),
        loader: "js"
      }));
      build.onLoad({ filter: /.*/, namespace: "temporal-type-only" }, () => ({
        contents: `// Type-only import - erased at compile time
export default {};`,
        loader: "js"
      }));
      build.onLoad({ filter: /.*/, namespace: "temporal-forbidden" }, (args) => {
        let message = `Module "${args.path}" is forbidden in workflow code as it may break determinism.`;
        const alt = getAlternative(args.path);
        if (alt) {
          message += ` ${formatAlternative(alt)}`;
        }
        return {
          contents: createStubModule2(message),
          loader: "js"
        };
      });
      build.onLoad({ filter: /\.[mc]?[jt]sx?$/ }, (args) => {
        if (args.path.includes("node_modules")) {
          return;
        }
        let contents = importerContentsCache.get(args.path);
        if (!contents) {
          contents = readFileSync5(args.path, "utf-8");
          importerContentsCache.set(args.path, contents);
        }
        if (!contents.includes("import(")) {
          const loader = inferLoader2(args.path);
          return { contents, loader };
        }
        const dynamicImportPattern = /\bimport\s*\(\s*[^)]+\s*\)/g;
        let match;
        while ((match = dynamicImportPattern.exec(contents)) !== null) {
          const beforeMatch = contents.slice(0, match.index);
          const lastNewline = beforeMatch.lastIndexOf(`
`);
          const linePrefix = beforeMatch.slice(lastNewline + 1);
          if (linePrefix.includes("//")) {
            continue;
          }
          const lastBlockOpen = beforeMatch.lastIndexOf("/*");
          const lastBlockClose = beforeMatch.lastIndexOf("*/");
          if (lastBlockOpen > lastBlockClose) {
            continue;
          }
          let line = 1;
          let lastNewlinePos = -1;
          for (let i = 0;i < beforeMatch.length; i++) {
            if (beforeMatch[i] === `
`) {
              line++;
              lastNewlinePos = i;
            }
          }
          const column = match.index - lastNewlinePos;
          state.dynamicImports.push({
            file: args.path,
            line,
            column
          });
        }
        const loader = inferLoader2(args.path);
        return { contents, loader };
      });
      build.onEnd(() => {
        importerContentsCache.clear();
      });
    }
  };
  return { plugin, state };
}

// src/policy.ts
import { builtinModules as builtinModules4 } from "node:module";
var ALLOWED_BUILTINS2 = ["assert", "url", "util"];
function getDefaultForbiddenModules2() {
  const disallowedBuiltins = builtinModules4.filter((m) => !ALLOWED_BUILTINS2.includes(m));
  return [
    ...disallowedBuiltins,
    "@temporalio/activity",
    "@temporalio/client",
    "@temporalio/worker",
    "@temporalio/common/lib/internal-non-workflow",
    "@temporalio/interceptors-opentelemetry/lib/client",
    "@temporalio/interceptors-opentelemetry/lib/worker",
    "@temporalio/testing",
    "@temporalio/core-bridge"
  ];
}
var cachedPolicy2;
function loadDeterminismPolicy2() {
  if (cachedPolicy2)
    return cachedPolicy2;
  try {
    const bundlerModule = __require("@temporalio/worker/lib/workflow/bundler");
    const { disallowedModules, allowedBuiltinModules } = bundlerModule;
    if (Array.isArray(disallowedModules) && Array.isArray(allowedBuiltinModules) && disallowedModules.every((m) => typeof m === "string") && allowedBuiltinModules.every((m) => typeof m === "string")) {
      cachedPolicy2 = {
        allowed: allowedBuiltinModules,
        forbidden: disallowedModules
      };
      return cachedPolicy2;
    }
  } catch {}
  cachedPolicy2 = {
    allowed: [...ALLOWED_BUILTINS2],
    forbidden: getDefaultForbiddenModules2()
  };
  return cachedPolicy2;
}
var moduleSetCache2 = new WeakMap;
var MODULE_OVERRIDE_PATHS2 = new Map;
function initModuleOverridePaths2() {
  for (const mod of ALLOWED_BUILTINS2) {
    try {
      const path = __require.resolve(`@temporalio/worker/lib/workflow/module-overrides/${mod}.js`);
      MODULE_OVERRIDE_PATHS2.set(mod, path);
    } catch {}
  }
}
initModuleOverridePaths2();

// src/signing.ts
async function generateSigningKeyPair() {
  const keyPair = await crypto.subtle.generateKey({ name: "Ed25519" }, true, [
    "sign",
    "verify"
  ]);
  const privateKeyBuffer = await crypto.subtle.exportKey("pkcs8", keyPair.privateKey);
  const publicKeyBuffer = await crypto.subtle.exportKey("spki", keyPair.publicKey);
  return {
    privateKey: bufferToBase64(privateKeyBuffer),
    publicKey: bufferToBase64(publicKeyBuffer)
  };
}
async function signBundle(bundle, privateKey) {
  const keyData = base64ToBuffer(privateKey);
  const cryptoKey = await crypto.subtle.importKey("pkcs8", keyData, { name: "Ed25519" }, true, ["sign"]);
  const jwk = await crypto.subtle.exportKey("jwk", cryptoKey);
  const { d: _privateComponent, ...publicKeyJwk } = jwk;
  const publicCryptoKey = await crypto.subtle.importKey("jwk", { ...publicKeyJwk, key_ops: ["verify"] }, { name: "Ed25519" }, true, ["verify"]);
  const publicKeyBuffer = await crypto.subtle.exportKey("spki", publicCryptoKey);
  const publicKey = bufferToBase64(publicKeyBuffer);
  const data = new TextEncoder().encode(bundle.code);
  const signature = await crypto.subtle.sign("Ed25519", cryptoKey, data);
  return {
    ...bundle,
    signature: bufferToBase64(signature),
    publicKey
  };
}
function bufferToBase64(buffer) {
  const bytes = new Uint8Array(buffer);
  let binary = "";
  for (let i = 0;i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}
function base64ToBuffer(base64) {
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0;i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes.buffer;
}

// src/size-analysis.ts
import { gzipSync } from "node:zlib";
function analyzeSize(bundle, budget) {
  const code = bundle.code;
  const totalSize = Buffer.byteLength(code, "utf-8");
  const gzipSize = gzipSync(Buffer.from(code)).length;
  const modules = extractModulesFromBundle(code, totalSize);
  modules.sort((a, b) => b.size - a.size);
  const topContributors = modules.slice(0, 10);
  let budgetResult;
  if (budget) {
    budgetResult = checkBudget(totalSize, modules, budget);
  }
  return {
    totalSize,
    gzipSize,
    moduleCount: modules.length,
    modules,
    topContributors,
    ...budgetResult !== undefined && { budgetResult }
  };
}
function extractModulesFromBundle(code, totalSize) {
  const modules = [];
  const modulePattern = /\/\/ (.+\.[jt]sx?)\n/g;
  let match;
  const positions = [];
  while ((match = modulePattern.exec(code)) !== null) {
    positions.push({
      path: match[1],
      start: match.index
    });
  }
  for (let i = 0;i < positions.length; i++) {
    const current = positions[i];
    const nextStart = positions[i + 1]?.start ?? code.length;
    const size = nextStart - current.start;
    const isExternal = current.path.includes("node_modules") || current.path.startsWith("node_modules");
    modules.push({
      path: current.path,
      size,
      percentage: size / totalSize * 100,
      isExternal
    });
  }
  if (modules.length === 0) {
    modules.push({
      path: "(bundle)",
      size: totalSize,
      percentage: 100,
      isExternal: false
    });
  }
  return modules;
}
function checkBudget(totalSize, modules, budget) {
  const failThreshold = budget.fail ?? 100;
  const warnThreshold = budget.warn ?? 80;
  if (budget.total) {
    const percentage = totalSize / budget.total * 100;
    if (percentage >= failThreshold) {
      return {
        status: "fail",
        message: `Bundle size ${formatBytes2(totalSize)} exceeds budget of ${formatBytes2(budget.total)}`,
        overBudget: totalSize - budget.total
      };
    }
    if (percentage >= warnThreshold) {
      return {
        status: "warn",
        message: `Bundle size ${formatBytes2(totalSize)} is ${percentage.toFixed(1)}% of budget (${formatBytes2(budget.total)})`
      };
    }
  }
  if (budget.perModule) {
    const overBudgetModules = modules.filter((m) => m.size > budget.perModule);
    if (overBudgetModules.length > 0) {
      const biggest = overBudgetModules[0];
      return {
        status: "fail",
        message: `Module "${biggest.path}" (${formatBytes2(biggest.size)}) exceeds per-module budget of ${formatBytes2(budget.perModule)}`,
        overBudget: biggest.size - budget.perModule
      };
    }
  }
  return {
    status: "pass",
    message: "Bundle is within budget"
  };
}
function formatBytes2(bytes) {
  if (bytes < 1024)
    return `${bytes} B`;
  if (bytes < 1024 * 1024)
    return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}
function parseSize(sizeStr) {
  const match = sizeStr.match(/^(\d+(?:\.\d+)?)\s*(B|KB|MB|GB)$/i);
  if (!match) {
    throw new Error(`Invalid size format: "${sizeStr}". Use format like "500KB" or "1MB".`);
  }
  const value = parseFloat(match[1]);
  const unit = match[2].toUpperCase();
  switch (unit) {
    case "B":
      return value;
    case "KB":
      return value * 1024;
    case "MB":
      return value * 1024 * 1024;
    case "GB":
      return value * 1024 * 1024 * 1024;
    default:
      return value;
  }
}

// src/validate.ts
var cachedTemporalSdkVersion2 = null;
var cachedBundlerVersion2;
function getTemporalSdkVersion2() {
  if (cachedTemporalSdkVersion2 !== null) {
    return cachedTemporalSdkVersion2;
  }
  try {
    const pkg = __require("@temporalio/workflow/package.json");
    cachedTemporalSdkVersion2 = typeof pkg.version === "string" ? pkg.version : undefined;
  } catch {
    cachedTemporalSdkVersion2 = undefined;
  }
  return cachedTemporalSdkVersion2;
}
function getBundlerVersion2() {
  if (cachedBundlerVersion2 !== undefined) {
    return cachedBundlerVersion2;
  }
  try {
    const pkg = require_package();
    cachedBundlerVersion2 = typeof pkg.version === "string" ? pkg.version : "0.0.0";
  } catch {
    cachedBundlerVersion2 = "0.0.0";
  }
  return cachedBundlerVersion2;
}

// src/cli.ts
var colors = {
  reset: "\x1B[0m",
  bold: "\x1B[1m",
  dim: "\x1B[2m",
  red: "\x1B[31m",
  green: "\x1B[32m",
  yellow: "\x1B[33m",
  blue: "\x1B[34m",
  cyan: "\x1B[36m",
  gray: "\x1B[90m"
};
function log(message) {
  console.log(message);
}
function success(message) {
  console.log(`${colors.green}\u2713${colors.reset} ${message}`);
}
function error(message) {
  console.error(`${colors.red}\u2717${colors.reset} ${message}`);
}
function warn(message) {
  console.warn(`${colors.yellow}!${colors.reset} ${message}`);
}
function info(message) {
  console.log(`${colors.blue}\u2139${colors.reset} ${message}`);
}
function heading(message) {
  console.log(`
${colors.bold}${message}${colors.reset}`);
}
function parseArgs(args) {
  const options = {};
  let command = "help";
  let commandSet = false;
  for (let i = 0;i < args.length; i++) {
    const arg = args[i];
    if (!arg.startsWith("-")) {
      if (!commandSet && [
        "build",
        "analyze",
        "doctor",
        "help",
        "version",
        "check",
        "verify",
        "sign",
        "keygen"
      ].includes(arg)) {
        command = arg;
        commandSet = true;
      } else if (!options.workflowsPath) {
        options.workflowsPath = arg;
      }
      continue;
    }
    switch (arg) {
      case "-o":
      case "--output":
        options.output = args[++i];
        break;
      case "-s":
      case "--source-map":
        options.sourceMap = args[++i];
        break;
      case "-m":
      case "--mode":
        options.mode = args[++i];
        break;
      case "-i":
      case "--ignore":
        options.ignoreModules = options.ignoreModules ?? [];
        options.ignoreModules.push(args[++i]);
        break;
      case "--interceptor":
        options.interceptors = options.interceptors ?? [];
        options.interceptors.push(args[++i]);
        break;
      case "--payload-converter":
        options.payloadConverter = args[++i];
        break;
      case "--failure-converter":
        options.failureConverter = args[++i];
        break;
      case "--json":
        options.json = true;
        break;
      case "-w":
      case "--watch":
        options.watch = true;
        break;
      case "-v":
      case "--verbose":
        options.verbose = true;
        break;
      case "-h":
      case "--help":
        options.help = true;
        break;
      case "--version":
        command = "version";
        break;
      case "--budget":
        options.budget = args[++i];
        break;
      case "--ci":
        options.ci = true;
        break;
      case "--strict":
        options.strict = true;
        break;
      case "--private-key":
        options.privateKey = args[++i];
        break;
      case "--public-key":
        options.publicKey = args[++i];
        break;
    }
  }
  return { command, options };
}
function printUsage() {
  const version = getBundlerVersion2();
  log(`
${colors.bold}bundle-temporal-workflow${colors.reset} v${version}

A faster alternative to Temporal's bundleWorkflowCode using esbuild.

${colors.bold}USAGE${colors.reset}
  bundle-temporal-workflow <command> [options]

${colors.bold}COMMANDS${colors.reset}
  build <path>     Bundle workflow code for use with Temporal Worker
  analyze <path>   Analyze bundle composition and dependencies
  check <path>     Build and validate against size budgets
  verify <path>    Verify build determinism (reproducible builds)
  sign <path>      Sign a bundle with Ed25519 for deployment verification
  keygen           Generate a new Ed25519 signing key pair
  doctor           Validate environment and SDK compatibility
  help             Show this help message
  version          Show version information

${colors.bold}BUILD OPTIONS${colors.reset}
  -o, --output <file>       Output file path (default: stdout or workflow-bundle.js)
  -s, --source-map <mode>   Source map mode: inline, external, none (default: inline)
  -m, --mode <mode>         Build mode: development, production (default: development)
  -i, --ignore <module>     Ignore a module (can be repeated)
  -w, --watch               Watch for changes and rebuild automatically
  --interceptor <path>      Add interceptor module (can be repeated)
  --payload-converter <p>   Path to custom payload converter
  --failure-converter <p>   Path to custom failure converter
  --json                    Output result as JSON
  --budget <size>           Set size budget (e.g., 500KB, 1MB)
  --ci                      CI-friendly output mode
  --strict                  Strict validation (fail on warnings)
  --private-key <path>      Ed25519 private key for signing
  --public-key <path>       Ed25519 public key for verification
  -v, --verbose             Enable verbose logging

${colors.bold}EXAMPLES${colors.reset}
  ${colors.dim}# Bundle workflows and write to file${colors.reset}
  bundle-temporal-workflow build ./src/workflows.ts -o ./dist/workflow-bundle.js

  ${colors.dim}# Bundle with ignored modules${colors.reset}
  bundle-temporal-workflow build ./src/workflows.ts -i lodash -i moment

  ${colors.dim}# Analyze bundle composition${colors.reset}
  bundle-temporal-workflow analyze ./src/workflows.ts

  ${colors.dim}# Check bundle against a size budget${colors.reset}
  bundle-temporal-workflow check ./src/workflows.ts --budget 500KB --strict

  ${colors.dim}# Verify reproducible builds${colors.reset}
  bundle-temporal-workflow verify ./src/workflows.ts

  ${colors.dim}# Sign a bundle for deployment${colors.reset}
  bundle-temporal-workflow sign ./dist/workflow-bundle.js --private-key ./keys/private.key

  ${colors.dim}# Check environment${colors.reset}
  bundle-temporal-workflow doctor
`);
}
async function buildCommand(options) {
  if (!options.workflowsPath) {
    error("Missing required argument: workflows path");
    log(`
Usage: bundle-temporal-workflow build <path> [options]`);
    process.exit(1);
  }
  const workflowsPath = resolve6(options.workflowsPath);
  if (!existsSync7(workflowsPath)) {
    error(`Workflows path does not exist: ${workflowsPath}`);
    process.exit(1);
  }
  const bundleOptions = {
    workflowsPath,
    mode: options.mode ?? "development",
    sourceMap: options.sourceMap ?? "inline",
    ignoreModules: options.ignoreModules,
    workflowInterceptorModules: options.interceptors?.map((p) => resolve6(p)),
    payloadConverterPath: options.payloadConverter ? resolve6(options.payloadConverter) : undefined,
    failureConverterPath: options.failureConverter ? resolve6(options.failureConverter) : undefined,
    logger: options.verbose ? createConsoleLogger() : undefined,
    report: true
  };
  if (options.watch) {
    await watchCommand(options, bundleOptions);
    return;
  }
  const startTime = Date.now();
  try {
    const bundle = await bundleWorkflowCode(bundleOptions);
    const buildTime = Date.now() - startTime;
    if (options.json) {
      const result = {
        success: true,
        buildTime,
        size: bundle.code.length,
        metadata: bundle.metadata
      };
      log(JSON.stringify(result, null, 2));
    } else if (options.output) {
      const outputPath = resolve6(options.output);
      const outputDir = dirname7(outputPath);
      if (!existsSync7(outputDir)) {
        mkdirSync2(outputDir, { recursive: true });
      }
      writeFileSync2(outputPath, bundle.code);
      if (bundle.sourceMap && options.sourceMap === "external") {
        writeFileSync2(`${outputPath}.map`, bundle.sourceMap);
      }
      success(`Bundle written to ${outputPath}`);
      info(`Size: ${formatSize(bundle.code.length)}`);
      info(`Build time: ${buildTime}ms`);
      if (bundle.metadata?.warnings?.length) {
        heading("Warnings");
        for (const warning of bundle.metadata.warnings) {
          warn(warning);
        }
      }
    } else {
      process.stdout.write(bundle.code);
    }
  } catch (err) {
    if (err instanceof WorkflowBundleError2) {
      if (options.json) {
        const result = {
          success: false,
          error: {
            code: err.code,
            message: err.message,
            context: err.context
          }
        };
        log(JSON.stringify(result, null, 2));
      } else {
        error(`Build failed: ${err.code}`);
        log(`
${err.message}`);
      }
    } else {
      if (options.json) {
        const result = {
          success: false,
          error: {
            message: err instanceof Error ? err.message : String(err)
          }
        };
        log(JSON.stringify(result, null, 2));
      } else {
        error(`Build failed: ${err instanceof Error ? err.message : String(err)}`);
      }
    }
    process.exit(1);
  }
}
async function watchCommand(cliOptions, bundleOptions) {
  if (!cliOptions.output) {
    error("Watch mode requires --output flag");
    process.exit(1);
  }
  const outputPath = resolve6(cliOptions.output);
  const outputDir = dirname7(outputPath);
  if (!existsSync7(outputDir)) {
    mkdirSync2(outputDir, { recursive: true });
  }
  info(`Watching for changes...`);
  info(`Output: ${outputPath}`);
  log("");
  let buildCount = 0;
  const handle = await watchWorkflowCode(bundleOptions, (bundle, err) => {
    buildCount++;
    const timestamp = new Date().toLocaleTimeString();
    if (err) {
      log("");
      error(`[${timestamp}] Build #${buildCount} failed`);
      if (err instanceof WorkflowBundleError2) {
        log(`${colors.dim}${err.message}${colors.reset}`);
      } else {
        log(`${colors.dim}${err.message}${colors.reset}`);
      }
      return;
    }
    if (bundle) {
      writeFileSync2(outputPath, bundle.code);
      if (bundle.sourceMap && cliOptions.sourceMap === "external") {
        writeFileSync2(`${outputPath}.map`, bundle.sourceMap);
      }
      success(`[${timestamp}] Build #${buildCount} complete (${formatSize(bundle.code.length)})`);
      if (bundle.metadata?.warnings?.length) {
        for (const warning of bundle.metadata.warnings) {
          warn(`  ${warning}`);
        }
      }
    }
  });
  process.on("SIGINT", () => {
    log("");
    info("Stopping watcher...");
    handle.stop().then(() => {
      success("Watch mode stopped");
      process.exit(0);
    }).catch(() => {
      process.exit(1);
    });
  });
  await new Promise(() => {});
}
async function analyzeCommand(options) {
  if (!options.workflowsPath) {
    error("Missing required argument: workflows path");
    log(`
Usage: bundle-temporal-workflow analyze <path> [options]`);
    process.exit(1);
  }
  const workflowsPath = resolve6(options.workflowsPath);
  if (!existsSync7(workflowsPath)) {
    error(`Workflows path does not exist: ${workflowsPath}`);
    process.exit(1);
  }
  try {
    const entrypointCode = generateEntrypoint2({
      workflowsPath,
      workflowInterceptorModules: options.interceptors?.map((p) => resolve6(p)) ?? [],
      payloadConverterPath: options.payloadConverter ? resolve6(options.payloadConverter) : undefined,
      failureConverterPath: options.failureConverter ? resolve6(options.failureConverter) : undefined
    });
    const policy = loadDeterminismPolicy2();
    const { plugin, state } = createTemporalPlugin2({
      ignoreModules: options.ignoreModules ?? [],
      policy
    });
    const result = await esbuild4.build({
      stdin: {
        contents: entrypointCode,
        resolveDir: dirname7(workflowsPath),
        sourcefile: "entrypoint.js",
        loader: "js"
      },
      bundle: true,
      format: "cjs",
      platform: "node",
      target: "es2020",
      write: false,
      metafile: true,
      plugins: [plugin]
    });
    if (!result.metafile) {
      error("Failed to generate metafile");
      process.exit(1);
    }
    const metafile = result.metafile;
    const modules = [];
    let totalSize = 0;
    for (const [path, input] of Object.entries(metafile.inputs)) {
      modules.push({
        path,
        size: input.bytes,
        imports: input.imports.map((i) => i.path)
      });
      totalSize += input.bytes;
    }
    modules.sort((a, b) => b.size - a.size);
    const topLevelDeps = new Set;
    for (const mod of modules) {
      const nodeModulesMatch = mod.path.match(/node_modules\/(@[^/]+\/[^/]+|[^/]+)/);
      if (nodeModulesMatch) {
        topLevelDeps.add(nodeModulesMatch[1]);
      }
    }
    const forbiddenModulesFound = [];
    if (state.foundProblematicModules.size > 0) {
      const chains = findAllDependencyChains2(metafile, state.foundProblematicModules);
      for (const [moduleName, chain] of chains) {
        forbiddenModulesFound.push({
          module: moduleName,
          chain: chain ? formatDependencyChain2(chain) : []
        });
      }
    }
    const analyzeResult = {
      totalSize,
      moduleCount: modules.length,
      modules,
      topLevelDependencies: Array.from(topLevelDeps).sort(),
      forbiddenModulesFound
    };
    if (options.json) {
      log(JSON.stringify(analyzeResult, null, 2));
    } else {
      heading("Bundle Analysis");
      log(`
${colors.bold}Summary${colors.reset}`);
      log(`  Total size: ${formatSize(totalSize)}`);
      log(`  Module count: ${modules.length}`);
      if (topLevelDeps.size > 0) {
        log(`
${colors.bold}Dependencies (${topLevelDeps.size})${colors.reset}`);
        for (const dep of Array.from(topLevelDeps).sort()) {
          log(`  ${colors.dim}\u2022${colors.reset} ${dep}`);
        }
      }
      log(`
${colors.bold}Largest Modules${colors.reset}`);
      const top10 = modules.slice(0, 10);
      for (const mod of top10) {
        const percentage = (mod.size / totalSize * 100).toFixed(1);
        const bar = generateBar(mod.size / totalSize);
        log(`  ${colors.dim}${bar}${colors.reset} ${formatSize(mod.size).padStart(8)} ${colors.dim}(${percentage}%)${colors.reset} ${simplifyPath(mod.path)}`);
      }
      if (forbiddenModulesFound.length > 0) {
        log(`
${colors.bold}${colors.red}Forbidden Modules Found${colors.reset}`);
        for (const { module: mod, chain } of forbiddenModulesFound) {
          error(mod);
          if (chain.length > 0) {
            log(`    ${colors.dim}${summarizeDependencyChain(chain)}${colors.reset}`);
          }
        }
      } else {
        log(`
${colors.green}\u2713 No forbidden modules found${colors.reset}`);
      }
    }
  } catch (err) {
    if (options.json) {
      const result = {
        success: false,
        error: {
          message: err instanceof Error ? err.message : String(err)
        }
      };
      log(JSON.stringify(result, null, 2));
    } else {
      error(`Analysis failed: ${err instanceof Error ? err.message : String(err)}`);
    }
    process.exit(1);
  }
}
function doctorCommand(options) {
  const checks = [];
  const bundlerVersion = getBundlerVersion2();
  checks.push({
    name: "Bundler Version",
    status: "pass",
    message: `bundle-temporal-workflow v${bundlerVersion}`
  });
  const sdkVersion = getTemporalSdkVersion2();
  if (sdkVersion) {
    const [major, minor] = sdkVersion.split(".").map(Number);
    if (major >= 1 && minor >= 14) {
      checks.push({
        name: "Temporal SDK",
        status: "pass",
        message: `@temporalio/workflow v${sdkVersion}`
      });
    } else {
      checks.push({
        name: "Temporal SDK",
        status: "warn",
        message: `@temporalio/workflow v${sdkVersion}`,
        details: "Recommended version is 1.14.0 or later for full compatibility"
      });
    }
  } else {
    checks.push({
      name: "Temporal SDK",
      status: "fail",
      message: "@temporalio/workflow not found",
      details: "Install @temporalio/workflow as a dependency"
    });
  }
  try {
    __require.resolve("@temporalio/worker");
    checks.push({
      name: "Temporal Worker",
      status: "pass",
      message: "@temporalio/worker is installed"
    });
  } catch {
    checks.push({
      name: "Temporal Worker",
      status: "fail",
      message: "@temporalio/worker not found",
      details: "Install @temporalio/worker as a dependency"
    });
  }
  try {
    __require.resolve("@temporalio/worker/lib/workflow/module-overrides/assert.js");
    checks.push({
      name: "Module Overrides",
      status: "pass",
      message: "Temporal module stubs are available"
    });
  } catch {
    checks.push({
      name: "Module Overrides",
      status: "fail",
      message: "Module overrides not found",
      details: "Ensure @temporalio/worker is version 1.14.0 or later and properly installed"
    });
  }
  try {
    const esbuildVersion = esbuild4.version;
    checks.push({
      name: "esbuild",
      status: "pass",
      message: `esbuild v${esbuildVersion}`
    });
  } catch {
    checks.push({
      name: "esbuild",
      status: "fail",
      message: "esbuild not found",
      details: "esbuild should be installed as a dependency"
    });
  }
  const nodeVersion = process.version;
  const nodeMajor = parseInt(nodeVersion.slice(1).split(".")[0], 10);
  if (nodeMajor >= 18) {
    checks.push({
      name: "Node.js",
      status: "pass",
      message: `Node.js ${nodeVersion}`
    });
  } else {
    checks.push({
      name: "Node.js",
      status: "warn",
      message: `Node.js ${nodeVersion}`,
      details: "Node.js 18+ is recommended for best compatibility"
    });
  }
  if (typeof Bun !== "undefined") {
    checks.push({
      name: "Bun Runtime",
      status: "pass",
      message: `Bun v${Bun.version}`
    });
  }
  if (options.json) {
    const result = {
      checks,
      summary: {
        total: checks.length,
        passed: checks.filter((c) => c.status === "pass").length,
        warnings: checks.filter((c) => c.status === "warn").length,
        failed: checks.filter((c) => c.status === "fail").length
      }
    };
    log(JSON.stringify(result, null, 2));
  } else {
    heading("Environment Check");
    log("");
    for (const check of checks) {
      const icon = check.status === "pass" ? `${colors.green}\u2713${colors.reset}` : check.status === "warn" ? `${colors.yellow}!${colors.reset}` : `${colors.red}\u2717${colors.reset}`;
      log(`${icon} ${colors.bold}${check.name}${colors.reset}: ${check.message}`);
      if (check.details) {
        log(`  ${colors.dim}${check.details}${colors.reset}`);
      }
    }
    log("");
    const failed = checks.filter((c) => c.status === "fail").length;
    const warned = checks.filter((c) => c.status === "warn").length;
    if (failed > 0) {
      error(`${failed} check(s) failed`);
      process.exit(1);
    } else if (warned > 0) {
      warn(`${warned} warning(s)`);
    } else {
      success("All checks passed");
    }
  }
}
function formatSize(bytes) {
  if (bytes < 1024)
    return `${bytes} B`;
  if (bytes < 1024 * 1024)
    return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}
function generateBar(ratio) {
  const width = 20;
  const filled = Math.round(ratio * width);
  return "\u2588".repeat(filled) + "\u2591".repeat(width - filled);
}
function simplifyPath(path) {
  const nodeModulesMatch = path.match(/node_modules\/(.+)/);
  if (nodeModulesMatch) {
    return nodeModulesMatch[1];
  }
  return path;
}
async function checkCommand(options) {
  if (!options.workflowsPath) {
    error("Missing required argument: workflows path");
    log(`
Usage: bundle-temporal-workflow check <path> [--budget <size>] [--strict]`);
    process.exit(1);
  }
  const workflowsPath = resolve6(options.workflowsPath);
  if (!existsSync7(workflowsPath)) {
    error(`Workflows path does not exist: ${workflowsPath}`);
    process.exit(1);
  }
  try {
    const bundle = await bundleWorkflowCode({
      workflowsPath,
      mode: options.mode ?? "production",
      sourceMap: "none",
      logger: options.verbose ? createConsoleLogger() : undefined,
      report: true
    });
    const budget = options.budget ? { total: parseSize(options.budget) } : undefined;
    const analysis = analyzeSize(bundle, budget);
    if (options.ci || options.json) {
      const report = generateCIReport(bundle, { sizeAnalysis: analysis });
      if (options.strict && analysis.budgetResult?.status === "warn") {
        report.success = false;
      }
      log(options.json ? JSON.stringify(report, null, 2) : formatCIReportText(report));
      if (!report.success)
        process.exit(1);
    } else {
      heading("Bundle Check");
      info(`Size: ${formatSize(analysis.totalSize)} (gzip: ${formatSize(analysis.gzipSize)})`);
      info(`Modules: ${analysis.moduleCount}`);
      if (analysis.budgetResult) {
        const icon = analysis.budgetResult.status === "pass" ? colors.green + "\u2713" : analysis.budgetResult.status === "warn" ? colors.yellow + "!" : colors.red + "\u2717";
        log(`${icon}${colors.reset} ${analysis.budgetResult.message}`);
      }
      if (analysis.budgetResult?.status === "fail")
        process.exit(1);
      if (options.strict && analysis.budgetResult?.status === "warn")
        process.exit(1);
    }
  } catch (err) {
    error(`Check failed: ${err instanceof Error ? err.message : String(err)}`);
    process.exit(1);
  }
}
async function verifyCommand(options) {
  if (!options.workflowsPath) {
    error("Missing required argument: workflows path");
    log(`
Usage: bundle-temporal-workflow verify <path>`);
    process.exit(1);
  }
  const workflowsPath = resolve6(options.workflowsPath);
  if (!existsSync7(workflowsPath)) {
    error(`Workflows path does not exist: ${workflowsPath}`);
    process.exit(1);
  }
  try {
    info("Verifying build determinism (building 3 times)...");
    const result = await verifyDeterministicBuild({
      workflowsPath,
      mode: options.mode ?? "production",
      sourceMap: "none"
    });
    if (options.json) {
      log(JSON.stringify(result, null, 2));
    } else {
      if (result.deterministic) {
        success(`Build is deterministic (${result.buildCount} builds, hash: ${result.referenceHash.slice(0, 12)}...)`);
      } else {
        error("Build is NOT deterministic!");
        if (result.differences) {
          heading("Differences found:");
          for (const diff of result.differences) {
            log(`  ${diff}`);
          }
        }
        process.exit(1);
      }
    }
  } catch (err) {
    error(`Verify failed: ${err instanceof Error ? err.message : String(err)}`);
    process.exit(1);
  }
}
async function signCommand(options) {
  if (!options.workflowsPath) {
    error("Missing required argument: bundle path");
    log(`
Usage: bundle-temporal-workflow sign <path> --private-key <key-file>`);
    process.exit(1);
  }
  if (!options.privateKey) {
    error("Missing required option: --private-key");
    process.exit(1);
  }
  const bundlePath = resolve6(options.workflowsPath);
  const keyPath = resolve6(options.privateKey);
  if (!existsSync7(bundlePath)) {
    error(`Bundle file does not exist: ${bundlePath}`);
    process.exit(1);
  }
  if (!existsSync7(keyPath)) {
    error(`Private key file does not exist: ${keyPath}`);
    process.exit(1);
  }
  try {
    const code = readFileSync6(bundlePath, "utf-8");
    const privateKey = readFileSync6(keyPath, "utf-8").trim();
    const signed = await signBundle({ code }, privateKey);
    const outputPath = options.output ? resolve6(options.output) : bundlePath;
    const output = JSON.stringify({
      code: signed.code,
      signature: signed.signature,
      publicKey: signed.publicKey
    });
    writeFileSync2(outputPath, output);
    success(`Bundle signed and written to ${outputPath}`);
    info(`Public key: ${signed.publicKey.slice(0, 32)}...`);
  } catch (err) {
    error(`Signing failed: ${err instanceof Error ? err.message : String(err)}`);
    process.exit(1);
  }
}
async function keygenCommand(options) {
  try {
    const keyPair = await generateSigningKeyPair();
    if (options.json) {
      log(JSON.stringify(keyPair, null, 2));
    } else {
      heading("Generated Ed25519 Key Pair");
      log(`
${colors.bold}Private Key:${colors.reset}`);
      log(keyPair.privateKey);
      log(`
${colors.bold}Public Key:${colors.reset}`);
      log(keyPair.publicKey);
      log(`
${colors.dim}Store the private key securely (e.g., CI secrets).${colors.reset}`);
      log(`${colors.dim}Distribute the public key for bundle verification.${colors.reset}`);
    }
  } catch (err) {
    error(`Key generation failed: ${err instanceof Error ? err.message : String(err)}`);
    process.exit(1);
  }
}
async function main() {
  const args = process.argv.slice(2);
  const { command, options } = parseArgs(args);
  if (options.help) {
    printUsage();
    return;
  }
  switch (command) {
    case "build":
      await buildCommand(options);
      break;
    case "analyze":
      await analyzeCommand(options);
      break;
    case "check":
      await checkCommand(options);
      break;
    case "verify":
      await verifyCommand(options);
      break;
    case "sign":
      await signCommand(options);
      break;
    case "keygen":
      await keygenCommand(options);
      break;
    case "doctor":
      doctorCommand(options);
      break;
    case "version":
      log(`bundle-temporal-workflow v${getBundlerVersion2()}`);
      break;
    case "help":
    default:
      printUsage();
      break;
  }
}
main().catch((err) => {
  error(`Unexpected error: ${err instanceof Error ? err.message : String(err)}`);
  process.exit(1);
});

//# debugId=BCE5EB750F392BFC64756E2164756E21
