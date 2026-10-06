import { PerformanceResults } from "@/shared/performanceResults";
import OpenAI from "openai";
import {
  ChatCompletionMessage,
  ChatCompletionMessageParam,
  ChatCompletionTool,
} from "openai/resources";

const API_MODEL = "openrouter/free";

const openai = new OpenAI({
  apiKey: process.env.OPENROUTER_API_KEY,
  baseURL: "https://openrouter.ai/api/v1",
});

const tools: ChatCompletionTool[] = [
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
  analyzeStock: async (
    stockSymbol: string,
    purchaseTime: Date,
    saleTime: Date,
  ) => {
    const userMessage = {
      role: "user",
      content: `Analyze ${stockSymbol} from ${purchaseTime} to ${saleTime}.
        Use the getStockPerformance tool to obtain the performance data.
        After receiving the tool result, summarize the result in 2-3 sentences.
        Only state facts contained in the tool result.
        Do not speculate about causes or momentum.
        Do not give investment advice.`,
    } as ChatCompletionMessageParam;

    const res = await openai.chat.completions.create({
      model: API_MODEL,
      messages: [userMessage],
      tools,
    });

    return {
      userMessage,
      assistantMessage: res.choices[0].message,
    };
  },
  continueWithToolResult: async (
    userMessage: ChatCompletionMessageParam,
    assistantMessage: ChatCompletionMessage,
    toolResult: PerformanceResults,
  ) => {
    const toolCall = assistantMessage.tool_calls?.[0];

    if (!toolCall || toolCall.type !== "function") {
      throw new Error("Expected a function tool call");
    }

    const response = await openai.chat.completions.create({
      model: API_MODEL,
      messages: [
        userMessage,
        assistantMessage,
        {
          role: "tool",
          tool_call_id: toolCall.id,
          content: JSON.stringify(toolResult),
        },
      ],
    });

    return response;
  },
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
