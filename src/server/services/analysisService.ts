import { AnalyzeStockInput } from "@/types/analyzeStockInput";
import { marketDataService } from "./marketDataService";
import { calculatePercentChange } from "@/util/calculate";
import { PerformanceResults } from "@/shared/performanceResults";

export const analysisService = {
  analysis: async (input: AnalyzeStockInput): Promise<PerformanceResults> => {
    // Verify Input
    const stockSymbol = input.stockSymbol.trim().toUpperCase();

    if (!stockSymbol) {
      throw new Error("Stock symbol is required");
    }

    const purchaseTime = new Date(input.purchaseTime);

    const saleTime = input.saleTime ? new Date(input.saleTime) : new Date();

    if (purchaseTime >= saleTime) {
      throw new Error("Purchase time must be before sale time");
    }

    // TODO:create analysis record

    // TODO: get sector ETF and pass to marketDataService

    // Fetch market data for analysis
    const analysisData = await marketDataService.getAnalysisData(
      stockSymbol,
      purchaseTime,
      saleTime,
    );

    // Calculate stock performance
    const stockPercentChange = calculatePercentChange(
      analysisData.purchase.price,
      analysisData.sale.price,
    );
    const spyPercentChange = calculatePercentChange(
      analysisData.spyAtPurchase.price,
      analysisData.spyAtSale.price,
    );

    const performanceDiff = stockPercentChange - spyPercentChange;

    return {
      stockSymbol: stockSymbol,
      purchase: analysisData.purchase.price,
      sale: analysisData.sale.price,
      stockPercentChange: stockPercentChange,
      spyAtPurchase: analysisData.spyAtPurchase.price,
      spyAtSale: analysisData.spyAtSale.price,
      spyPercentChange: spyPercentChange,
      performanceDiff: performanceDiff,
    };
    // TODO:eventually invoke research agent

    // TODO:save results
  },
};
