import { AnalyzeStockInput } from "@/types/analyzeStockInput";
import { PerformanceResults } from "@/shared/performanceResults";
import { aiAnalysisService } from "./aiAnalysisService";
import { getStockPerformance } from "../aiTools/getStockPerformance";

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

    // Get stock performance
    const performanceResults = await getStockPerformance(
      stockSymbol,
      purchaseTime,
      saleTime,
    );

    // Invoke research agent
    const response =
      await aiAnalysisService.aiAnalysisSummary(performanceResults);

    performanceResults.aiSummary = response;

    return performanceResults;
  },
};
