/**
 * Bundle signing and verification using Ed25519.
 *
 * Provides cryptographic signing of workflow bundles for deployment
 * verification, ensuring bundles haven't been tampered with.
 */
import type { SignedBundle, WorkflowBundle } from './types';
/**
 * Key pair for Ed25519 signing.
 */
export interface SigningKeyPair {
    /**
     * Base64-encoded private key.
     */
    privateKey: string;
    /**
     * Base64-encoded public key.
     */
    publicKey: string;
}
/**
 * Generate a new Ed25519 key pair for bundle signing.
 *
 * @example
 * ```typescript
 * import { generateSigningKeyPair } from 'bundle-temporal-workflow';
 *
 * const keyPair = await generateSigningKeyPair();
 *
 * // Store privateKey securely (e.g., in CI secrets)
 * // Distribute publicKey for verification
 * console.log('Public key:', keyPair.publicKey);
 * ```
 */
export declare function generateSigningKeyPair(): Promise<SigningKeyPair>;
/**
 * Sign a workflow bundle with an Ed25519 private key.
 *
 * The signature covers the entire bundle code, ensuring any modification
 * will invalidate the signature.
 *
 * @example
 * ```typescript
 * import { signBundle } from 'bundle-temporal-workflow';
 *
 * const signed = await signBundle(bundle, privateKey);
 *
 * // The signed bundle includes signature and publicKey
 * console.log('Signature:', signed.signature);
 * ```
 */
export declare function signBundle(bundle: WorkflowBundle, privateKey: string): Promise<SignedBundle>;
/**
 * Verify a signed workflow bundle.
 *
 * Checks that the signature is valid for the bundle code using the
 * embedded public key.
 *
 * @example
 * ```typescript
 * import { verifyBundle } from 'bundle-temporal-workflow';
 *
 * const isValid = await verifyBundle(signedBundle);
 *
 * if (!isValid) {
 *   throw new Error('Bundle signature verification failed!');
 * }
 * ```
 */
export declare function verifyBundle(bundle: SignedBundle): Promise<boolean>;
/**
 * Verify a bundle against a specific public key (not the embedded one).
 *
 * Use this when you want to verify against a known trusted public key
 * rather than the key embedded in the bundle.
 */
export declare function verifyBundleWithKey(bundle: SignedBundle, trustedPublicKey: string): Promise<boolean>;
