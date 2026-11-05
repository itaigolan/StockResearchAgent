import { AnalyzeStockInput } from "@/types/analyzeStockInput";
import { AnalysisResults } from "@/shared/performanceResults";
import { aiAnalysisService } from "./aiAnalysisService";

export const analysisService = {
  analysis: async (
    input: AnalyzeStockInput,
  ): Promise<AnalysisResults | null> => {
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

    // Call ai to analyze the stock
    const analysisResults = await aiAnalysisService.analyzeStock(
      stockSymbol,
      purchaseTime,
      saleTime,
    );

    // TODO: Create analysis record

    return analysisResults;
  },
};
