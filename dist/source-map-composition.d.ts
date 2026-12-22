/**
 * Source map composition for Bun.build bundles.
 *
 * Module isolation converts each ES module to CommonJS before the bundler sees
 * it, and each converted module carries an inline source map back to its
 * original source. esbuild follows those input source maps; Bun.build doesn't,
 * so its bundle map points at the converted code. This composes the two maps
 * so the bundle maps straight to the original sources.
 */
export interface ComposeSourceMapOptions {
    /** The directory the bundle's `sources` are relative to (Bun.build's outdir). */
    bundleSourcesDirectory: string;
    /** The directory inner (conversion) map `sources` are relative to. */
    innerSourcesDirectory: string;
    /** The directory the composed `sources` should be relative to. */
    outputDirectory: string;
}
/**
 * Compose a bundle source map with the inline maps embedded in its
 * `sourcesContent` by module conversion.
 *
 * Each conversion covers one file, so every inner map has exactly one source.
 * That lets composition work on the decoded segments directly: segments from
 * a converted module are mapped through its inner map, its `sources` entry and
 * contents are replaced by the original file's, and everything else passes
 * through untouched.
 *
 * @param bundleMapJson - The bundle's source map JSON
 * @returns The composed source map JSON
 */
export declare function composeConvertedSourceMaps(bundleMapJson: string, options: ComposeSourceMapOptions): string;
