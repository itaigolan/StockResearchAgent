import { AnalyzeStockInput } from "@/types/analyzeStockInput";
import { marketDataService } from "./marketDataService";

export const analysisService = {
  analysis: async (input: AnalyzeStockInput) => {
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

    // TODO:fetch stock prices
    const analysisData = await marketDataService.getAnalysisData(
      stockSymbol,
      purchaseTime,
      saleTime,
    );

    // TODO:calculate performance

    // TODO:eventually invoke research agent

    // TODO:save results
  },
};
