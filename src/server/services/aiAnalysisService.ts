import { PerformanceResults } from "@/shared/performanceResults";
import OpenAI from "openai";

const API_MODEL = "openrouter/free";

const openai = new OpenAI({
  apiKey: process.env.OPENROUTER_API_KEY,
  baseURL: "https://openrouter.ai/api/v1",
});

const tools = [
  {
    type: "function",
    function: {
      name: "getStockPerformance",
      description:
        "Gets the historical performance of a stock compared with SPY.",
      parameters: {
        type: "object",
        properties: {
          stockSymbol: {
            type: "string",
            description: "The stock ticker symbol, such as NVDA.",
          },
          purchaseTime: {
            type: "string",
            description: "The purchase date and time in ISO 8601 format.",
          },
          saleTime: {
            type: "string",
            description: "The sale date and time in ISO 8601 format.",
          },
        },
        required: ["stockSymbol", "purchaseTime", "saleTime"],
      },
    },
  },
];

export const aiAnalysisService = {
  aiAnalysisSummary: async (
    performanceResults: PerformanceResults,
  ): Promise<string> => {
    const response = await openai.responses.create({
      model: API_MODEL,
      input: `${performanceResults.stockSymbol} returned ${performanceResults.stockPercentChange}%.
      SPY returned ${performanceResults.spyPercentChange}%.

        Explain the difference in 2-3 sentences. Do not speculate about the causes.
    `,
    });

    return response.output_text;
  },
};
