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
