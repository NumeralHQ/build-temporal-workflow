/**
 * Persistent disk cache for workflow bundles.
 *
 * Stores built bundles on disk to avoid redundant builds across process
 * restarts. Uses content hashing for cache keys and supports TTL-based
 * and size-based eviction.
 */
import type { DiskCacheOptions, WorkflowBundle } from './types';
/**
 * Persistent disk cache for workflow bundles.
 */
export declare class DiskCache {
    readonly cacheDir: string;
    readonly maxAge: number;
    readonly maxSize: number;
    constructor(options?: DiskCacheOptions);
    /**
     * Get a cached bundle by its content hash.
     *
     * @returns The cached bundle, or undefined if not found or expired.
     */
    get(contentHash: string): WorkflowBundle | undefined;
    /**
     * Store a bundle in the cache.
     */
    set(contentHash: string, bundle: WorkflowBundle): void;
    /**
     * Check if a cache entry exists and is not expired.
     */
    has(contentHash: string): boolean;
    /**
     * Delete a cache entry.
     */
    delete(contentHash: string): void;
    /**
     * Clear all cache entries.
     */
    clear(): void;
    /**
     * Get cache statistics.
     */
    stats(): {
        entryCount: number;
        totalSize: number;
    };
    /**
     * Evict oldest entries if cache exceeds size limit.
     */
    private evictIfNeeded;
    private entryPath;
    private ensureCacheDir;
}
/**
 * Create a disk cache with the given options.
 */
export declare function createDiskCache(options?: DiskCacheOptions): DiskCache;
