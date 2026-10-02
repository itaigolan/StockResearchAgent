import { getRangeInterval, Interval } from "@/types/interval";
import { Candle, twelveDataApiService } from "./twelveDataApiService";
import { getEndOfDay, getStartOfDay, parseUtcDateTime } from "@/util/date";

export type ResolvedPrice = {
  requestedTime: Date;
  actualTime: string;
  price: number;
  interval: Interval;
};

export type MarketAnalysisData = {
  stockSymbol: string;

  purchase: ResolvedPrice;
  sale: ResolvedPrice;

  stockHistory: Candle[];
  spyHistory: Candle[];

  interval: Interval;
};

/**
 * Explicitly find the closest candle at or
 * before the requested transaction time.
 */
const findClosestPrice = (
  values: Candle[],
  requestedTime: Date,
  interval: Interval,
): ResolvedPrice => {
  const requestedMs = requestedTime.getTime();

  const closestCandle = values.reduce((closest, current) => {
    const closestDiff = Math.abs(
      parseUtcDateTime(closest.datetime).getTime() - requestedMs,
    );

    const currentDiff = Math.abs(
      parseUtcDateTime(current.datetime).getTime() - requestedMs,
    );

    return currentDiff < closestDiff ? current : closest;
  });

  return {
    requestedTime,
    actualTime: closestCandle.datetime,
    price: closestCandle.close,
    interval,
  };
};

export const marketDataService = {
  getAnalysisData: async (
    stockSymbol: string,
    purchaseTime: Date,
    saleTime: Date,
  ): Promise<MarketAnalysisData> => {
    const interval = getRangeInterval(purchaseTime, saleTime);

    if (interval !== Interval.ONE_DAY) {
      return marketDataService.getShortTermAnalysis(
        stockSymbol,
        purchaseTime,
        saleTime,
        interval,
      );
    }

    return marketDataService.getLongTermAnalysis(
      stockSymbol,
      purchaseTime,
      saleTime,
    );
  },
  getShortTermAnalysis: async (
    stockSymbol: string,
    purchaseTime: Date,
    saleTime: Date,
    interval: Interval,
  ): Promise<MarketAnalysisData> => {
    const [stockHistory, spyHistory] = await Promise.all([
      twelveDataApiService.fetchTimeSeries(
        stockSymbol,
        purchaseTime,
        saleTime,
        interval,
      ),
      twelveDataApiService.fetchTimeSeries(
        "SPY",
        purchaseTime,
        saleTime,
        interval,
      ),
    ]);

    const purchase = findClosestPrice(stockHistory, purchaseTime, interval);

    const sale = findClosestPrice(stockHistory, saleTime, interval);

    return {
      stockSymbol,
      purchase,
      sale,
      stockHistory,
      spyHistory,
      interval,
    };
  },

  getLongTermAnalysis: async (
    stockSymbol: string,
    purchaseTime: Date,
    saleTime: Date,
  ): Promise<MarketAnalysisData> => {
    /*
     * Long-term analysis:
     *
     * 1. Stock purchase-day minute data
     * 2. Stock sale-day minute data
     * 3. Stock daily history
     * 4. SPY daily history
     *
     * These can all run concurrently.
     */

    const [purchaseResult, saleResult, stockHistory, spyHistory] =
      await Promise.all([
        marketDataService.getTransactionPrice(stockSymbol, purchaseTime),
        marketDataService.getTransactionPrice(stockSymbol, saleTime),

        twelveDataApiService.fetchTimeSeries(
          stockSymbol,
          getStartOfDay(purchaseTime),
          getEndOfDay(saleTime),
          Interval.ONE_DAY,
        ),

        twelveDataApiService.fetchTimeSeries(
          "SPY",
          getStartOfDay(purchaseTime),
          getEndOfDay(saleTime),
          Interval.ONE_DAY,
        ),
      ]);

    return {
      stockSymbol,
      purchase: purchaseResult,
      sale: saleResult,
      stockHistory,
      spyHistory,
      interval: Interval.ONE_DAY,
    };
  },
  getTransactionPrice: async (
    symbol: string,
    time: Date,
  ): Promise<ResolvedPrice> => {
    const values = await twelveDataApiService.fetchTimeSeries(
      symbol,
      getStartOfDay(time),
      getEndOfDay(time),
      Interval.ONE_MIN,
    );

    return findClosestPrice(values, time, Interval.ONE_MIN);
  },
};
