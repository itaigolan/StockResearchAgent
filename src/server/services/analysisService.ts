import { AnalyzeStockInput } from "@/types/analyzeStockInput";
import { AnalysisResults } from "@/shared/performanceResults";
import { aiAnalysisService } from "./aiAnalysisService";
import { getStockPerformance } from "../aiTools/getStockPerformance";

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
    const analysisMessage = await aiAnalysisService.analyzeStock(
      stockSymbol,
      purchaseTime,
      saleTime,
    );

    const toolCall = analysisMessage.assistantMessage.tool_calls?.[0];

    let performanceResults;

    if (toolCall && toolCall.type === "function") {
      const args = JSON.parse(toolCall.function.arguments);
      console.log('call getStockPerformance with ', args)

      // Get stock performance
      performanceResults = await getStockPerformance(
        args.stockSymbol,
        new Date(args.purchaseTime),
        new Date(args.saleTime),
      );
    }

    // TODO:create analysis record

    // TODO: get sector ETF and pass to marketDataService

    // Invoke research agent
    let analysisResults = null;
    if (performanceResults) {
      const response =
        await aiAnalysisService.continueWithToolResult(analysisMessage.userMessage, analysisMessage.assistantMessage, performanceResults);
      analysisResults = { ...performanceResults, aiSummary: response.choices[0].message.content ?? '' };
    }

    return analysisResults;
  },
};
