/** Site-wide constants. Edit these when real values are ready. */

/** Full Solana wallet address. Shown truncated in the Wallet window. */
export const SOL_WALLET_ADDRESS = '9K4jEa1nZ4Gaq7a2w3pCDuCMC6Zk8GAe8P2csfnmyxZu';

/** True until a real Solana address replaces the labeled placeholder. */
export const SOL_WALLET_IS_PLACEHOLDER =
  (SOL_WALLET_ADDRESS as string) === 'SOL_WALLET_ADDRESS_PLACEHOLDER';

/** GitHub account whose public activity is fetched at build time. */
export const GITHUB_USER = 'waow-pls';

export const GITHUB_URL = 'https://github.com/waow-pls';

/** Placeholder until a real X / Twitter URL is supplied. */
export const X_URL_PLACEHOLDER = 'https://x.com/waow_pls';

/** True until a real X / Twitter URL replaces the labeled placeholder. */
export const X_URL_IS_PLACEHOLDER = X_URL_PLACEHOLDER.startsWith('#');

export const X_HANDLE_PLACEHOLDER = '@waow_pls';
