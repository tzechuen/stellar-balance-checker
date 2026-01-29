import * as StellarSdk from '@stellar/stellar-sdk';

export const BASE_ACCOUNT_RESERVES = 2;
export const BASE_RESERVE = 0.5;

export interface MinimumBalanceBreakdown {
  baseReserves: number;
  trustlines: number;
  offers: number;
  signers: number;
  dataEntries: number;
  sponsoringCount: number;
  sponsoredCount: number;
  sellingLiabilities: number;
  minimumBalance: number;
  minimumBalanceXLM: number;
  availableBalance: number;
  breakdown: {
    baseAccountCost: number;
    trustlinesCost: number;
    offersCost: number;
    signersCost: number;
    dataEntriesCost: number;
    sponsoringCost: number;
    sponsoredSavings: number;
    totalSellingLiabilities: number;
  };
}

export function calculateSellingLiabilities(account: StellarSdk.Horizon.AccountResponse): number {
  let totalSellingLiabilities = 0;

  account.balances.forEach((balance) => {
    if (balance.asset_type === 'native') {
      totalSellingLiabilities += parseFloat(balance.selling_liabilities || '0');
    }
  });

  return totalSellingLiabilities;
}

export function getNativeBalance(account: StellarSdk.Horizon.AccountResponse): number {
  const nativeBalance = account.balances.find((balance) => balance.asset_type === 'native');
  return nativeBalance ? parseFloat(nativeBalance.balance) : 0;
}

export function calculateFromAccountResponse(
  account: StellarSdk.Horizon.AccountResponse
): MinimumBalanceBreakdown {
  const trustlines = account.balances.length - 1;
  const signers = account.signers.length - 1;
  const dataEntries = Object.keys(account.data_attr || {}).length;

  const totalSubentries = account.subentry_count || 0;
  const offers = Math.max(0, totalSubentries - trustlines - signers - dataEntries);

  const sponsoringCount = account.num_sponsoring || 0;
  const sponsoredCount = account.num_sponsored || 0;

  const sellingLiabilities = calculateSellingLiabilities(account);

  const totalReserves =
    BASE_ACCOUNT_RESERVES +
    trustlines +
    offers +
    signers +
    dataEntries +
    sponsoringCount -
    sponsoredCount;

  const minimumBalanceXLM = totalReserves * BASE_RESERVE + sellingLiabilities;

  const nativeBalance = getNativeBalance(account);
  const availableBalance = nativeBalance - minimumBalanceXLM;

  return {
    baseReserves: totalReserves,
    trustlines,
    offers,
    signers,
    dataEntries,
    sponsoringCount,
    sponsoredCount,
    sellingLiabilities,
    minimumBalance: totalReserves,
    minimumBalanceXLM,
    availableBalance,
    breakdown: {
      baseAccountCost: BASE_ACCOUNT_RESERVES * BASE_RESERVE,
      trustlinesCost: trustlines * BASE_RESERVE,
      offersCost: offers * BASE_RESERVE,
      signersCost: signers * BASE_RESERVE,
      dataEntriesCost: dataEntries * BASE_RESERVE,
      sponsoringCost: sponsoringCount * BASE_RESERVE,
      sponsoredSavings: sponsoredCount * BASE_RESERVE,
      totalSellingLiabilities: sellingLiabilities,
    },
  };
}
