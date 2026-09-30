import { AnalyzeStockInput } from "@/types/analyzeStockInput";
import { marketDataService } from "./marketDataService";

export const analysisService = {
  analysis: async (input: AnalyzeStockInput) => {
    const stockSymbol = input.stockSymbol.trim().toUpperCase();

    if (!stockSymbol) {
      throw new Error("Stock symbol is required");
    }

    const purchaseTime = new Date(input.purchaseTime);

    const saleTime = input.saleTime ? new Date(input.saleTime) : new Date();

    if (saleTime > purchaseTime) {
      throw new Error("Purchase time must be before sale time");
    }

    // TODO:create analysis record

    // TODO:fetch stock prices
    
    // TODO:calculate performance

    // TODO:eventually invoke research agent

    // TODO:save results
  },
};
