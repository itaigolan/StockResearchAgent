export type PerformanceResults = {
  stockSymbol: string;

  purchase: number;
  sale: number;
  stockPercentChange: number;
};

export type AnalysisResults = {
  stockPerformanceResults: PerformanceResults[];

  aiSummary: string;
};
