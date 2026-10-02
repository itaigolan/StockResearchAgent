import { AnalyzeStockInput } from "@/types/analyzeStockInput";
import { marketDataService } from "./marketDataService";
import { calculatePercentChange } from "@/util/calculate";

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

    // Fetch market data for analysis
    const analysisData = await marketDataService.getAnalysisData(
      stockSymbol,
      purchaseTime,
      saleTime,
    );

    // Calculate stock performance
    const stockPercentChange = calculatePercentChange(analysisData.purchase.price, analysisData.sale.price);
    const spyPercentChange = calculatePercentChange(analysisData.spyAtPurchase.price, analysisData.spyAtSale.price);

    const performanceDiff = stockPercentChange - spyPercentChange;

    console.log('purchase', analysisData.purchase.price)
    console.log('sale', analysisData.sale.price)
    console.log('stockPercentChange', stockPercentChange)
    console.log('purchase', analysisData.spyAtPurchase.price)
    console.log('sale', analysisData.spyAtSale.price)
    console.log('spyPercentChange', spyPercentChange)
    console.log('performanceDiff', performanceDiff)
    // TODO:eventually invoke research agent

    // TODO:save results
  },
};
