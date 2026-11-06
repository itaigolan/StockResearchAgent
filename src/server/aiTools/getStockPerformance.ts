import { calculatePercentChange } from "@/util/calculate";
import { marketDataService } from "../services/marketDataService";
import { PerformanceResults } from "@/shared/performanceResults";

export const getStockPerformance = async (
  stockSymbol: string,
  purchaseTime: Date,
  saleTime: Date,
): Promise<PerformanceResults> => {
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

  return {
    stockSymbol,
    purchase: analysisData.purchase.price,
    sale: analysisData.sale.price,
    stockPercentChange: stockPercentChange,
  };
};
