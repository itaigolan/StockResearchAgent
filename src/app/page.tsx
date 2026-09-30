"use client";

import { useState } from "react";

export default function Main() {
  const [stockSymbol, setStockSymbol] = useState("");
  const [purchaseTime, setPurchaseTime] = useState("");
  const [saleTime, setSaleTime] = useState("");

  const analyzeStock = (e: React.SubmitEvent) => {
    e.preventDefault();
    console.log("analyzeStock");
    console.log("stockSymbol", stockSymbol);
    console.log("purchaseTime", purchaseTime);
    console.log("saleTime", saleTime);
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
          onSubmit={analyzeStock}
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
              onChange={(e) => setStockSymbol(e.target.value.toUpperCase())}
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
      </div>
    </main>
  );
}