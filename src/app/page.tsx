"use client";

import { useState } from "react";
import { analyzeStock } from "./actions/analyzeStock";
import { PerformanceResults } from "@/shared/performanceResults";

export default function Main() {
  const [stockSymbol, setStockSymbol] = useState("");
  const [purchaseTime, setPurchaseTime] = useState("");
  const [saleTime, setSaleTime] = useState("");
  const [performanceResults, setPerformanceResults] =
    useState<PerformanceResults | null>(null);

  const requestStockAnalysis = async (
    e: React.SubmitEvent<HTMLFormElement>,
  ) => {
    e.preventDefault();
    const result = await analyzeStock({
      stockSymbol,
      purchaseTime,
      saleTime: saleTime || undefined,
    });

    setPerformanceResults(result);
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-zinc-950 px-4">
      <div className="w-full max-w-lg">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-semibold tracking-tight text-white">
            Stock Research Assistant
          </h1>

          <p className="mt-2 text-sm text-zinc-400">
            Analyze what happened to a stock during your investment period.
          </p>
        </div>

        <form
          onSubmit={requestStockAnalysis}
          className="space-y-6 rounded-xl border border-zinc-800 bg-zinc-900 p-8 shadow-xl"
        >
          <div>
            <label
              htmlFor="stockSymbol"
              className="mb-2 block text-sm font-medium text-zinc-200"
            >
              Stock Symbol
            </label>

            <input
              id="stockSymbol"
              type="text"
              value={stockSymbol}
              required
              placeholder="AAPL"
              onChange={(e) =>
                setStockSymbol(e.target.value.trim().toUpperCase())
              }
              className="w-full rounded-lg border border-zinc-700 bg-zinc-950 px-4 py-3 text-white placeholder-zinc-600 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
            />
          </div>

          <div>
            <label
              htmlFor="purchaseTime"
              className="mb-2 block text-sm font-medium text-zinc-200"
            >
              Purchase Time
            </label>

            <input
              id="purchaseTime"
              type="datetime-local"
              value={purchaseTime}
              required
              onClick={(e) => e.currentTarget.showPicker()}
              onChange={(e) => setPurchaseTime(e.target.value)}
              className="w-full rounded-lg border border-zinc-700 bg-zinc-950 px-4 py-3 text-white outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
            />
          </div>

          <div>
            <div className="mb-2 flex items-center justify-between">
              <label
                htmlFor="saleTime"
                className="text-sm font-medium text-zinc-200"
              >
                Sale Time
              </label>

              <span className="text-xs text-zinc-500">Optional</span>
            </div>

            <input
              id="saleTime"
              type="datetime-local"
              onClick={(e) => e.currentTarget.showPicker()}
              value={saleTime}
              onChange={(e) => setSaleTime(e.target.value)}
              className="w-full rounded-lg border border-zinc-700 bg-zinc-950 px-4 py-3 text-white outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
            />

            <p className="mt-2 text-xs text-zinc-500">
              Leave blank to analyze performance through the current date.
            </p>
          </div>

          <button
            type="submit"
            className="w-full cursor-pointer rounded-lg bg-blue-600 px-4 py-3 font-medium text-white transition hover:bg-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-zinc-900"
          >
            Analyze Stock
          </button>
        </form>

        {performanceResults && (
          <div className="mt-8 rounded-xl border border-zinc-800 bg-zinc-900 p-8">
            <h2 className="mb-6 text-xl font-semibold text-white">
              Performance Results
            </h2>

            <div className="overflow-hidden rounded-lg border border-zinc-800">
              <table className="w-full text-left">
                <thead className="bg-zinc-800/50 text-sm text-zinc-400">
                  <tr>
                    <th className="px-4 py-3 font-medium">Asset</th>
                    <th className="px-4 py-3 text-right font-medium">
                      Purchase
                    </th>
                    <th className="px-4 py-3 text-right font-medium">Sale</th>
                    <th className="px-4 py-3 text-right font-medium">
                      Performance
                    </th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-zinc-800 text-white">
                  <tr>
                    <td className="px-4 py-4 font-medium">
                      {performanceResults.stockSymbol}
                    </td>
                    <td className="px-4 py-4 text-right">
                      ${performanceResults.purchase.toFixed(2)}
                    </td>
                    <td className="px-4 py-4 text-right">
                      ${performanceResults.sale.toFixed(2)}
                    </td>
                    <td className="px-4 py-4 text-right font-medium">
                      {performanceResults.stockPercentChange >= 0 ? "+" : ""}
                      {performanceResults.stockPercentChange.toFixed(2)}%
                    </td>
                  </tr>

                  <tr>
                    <td className="px-4 py-4 font-medium">SPY</td>
                    <td className="px-4 py-4 text-right">
                      ${performanceResults.spyAtPurchase.toFixed(2)}
                    </td>
                    <td className="px-4 py-4 text-right">
                      ${performanceResults.spyAtSale.toFixed(2)}
                    </td>
                    <td className="px-4 py-4 text-right font-medium">
                      {performanceResults.spyPercentChange >= 0 ? "+" : ""}
                      {performanceResults.spyPercentChange.toFixed(2)}%
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="mt-6 border-t border-zinc-800 pt-5">
              <p className="text-sm text-zinc-400">Performance vs. SPY</p>

              <p className="mt-1 text-lg font-medium text-white">
                {performanceResults.stockSymbol}{" "}
                {performanceResults.performanceDiff >= 0
                  ? "outperformed"
                  : "underperformed"}{" "}
                SPY by {Math.abs(performanceResults.performanceDiff).toFixed(2)} percentage points.
                <br/>
                {performanceResults.aiSummary}
              </p>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
