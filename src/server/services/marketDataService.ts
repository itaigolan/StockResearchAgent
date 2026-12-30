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

  const eligibleValues = values.filter(
    (candle) => parseUtcDateTime(candle.datetime).getTime() <= requestedMs,
  );

  const closestCandle = eligibleValues.reduce((closest, current) =>
    parseUtcDateTime(current.datetime).getTime() >
    parseUtcDateTime(closest.datetime).getTime()
      ? current
      : closest,
  );

  if (!closestCandle) {
    throw new Error("No candle found at or before requested time");
  }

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
    const stockHistory = await twelveDataApiService.fetchTimeSeries(
      stockSymbol,
      purchaseTime,
      saleTime,
      interval,
    );

    const purchase = findClosestPrice(stockHistory, purchaseTime, interval);

    const sale = findClosestPrice(stockHistory, saleTime, interval);

    return {
      stockSymbol,
      purchase,
      sale,
      stockHistory,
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
     *
     * These can all run concurrently.
     */

    const [purchase, sale, stockHistory] = await Promise.all([
      marketDataService.getPriceAtTime(stockSymbol, purchaseTime),
      marketDataService.getPriceAtTime(stockSymbol, saleTime),

      twelveDataApiService.fetchTimeSeries(
        stockSymbol,
        getStartOfDay(purchaseTime),
        getEndOfDay(saleTime),
        Interval.ONE_DAY,
      ),
    ]);

    return {
      stockSymbol,
      purchase,
      sale,
      stockHistory,
      interval: Interval.ONE_DAY,
    };
  },
  getPriceAtTime: async (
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
