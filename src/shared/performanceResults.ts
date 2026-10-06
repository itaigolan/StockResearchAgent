export type PerformanceResults = {
  stockSymbol: string;

  purchase: number;
  sale: number;
  stockPercentChange: number;

  spyAtPurchase: number;
  spyAtSale: number;
  spyPercentChange: number;

  performanceDiff: number;
};

export type AnalysisResults = {
  stockSymbol: string;

  purchase: number;
  sale: number;
  stockPercentChange: number;

  spyAtPurchase: number;
  spyAtSale: number;
  spyPercentChange: number;

  performanceDiff: number;

  aiSummary: string;
};
