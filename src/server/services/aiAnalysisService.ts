import { PerformanceResults } from "@/shared/performanceResults";
import OpenAI from "openai";

const API_MODEL = "openrouter/free";

const openai = new OpenAI({
  apiKey: process.env.OPENROUTER_API_KEY,
  baseURL: "https://openrouter.ai/api/v1",
});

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
