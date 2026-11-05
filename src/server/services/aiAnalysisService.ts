import {
  AnalysisResults,
  PerformanceResults,
} from "@/shared/performanceResults";
import OpenAI from "openai";
import {
  ChatCompletionMessageParam,
} from "openai/resources";
import { tools, toolsService } from "./toolsService";

const API_MODEL = "openrouter/free";

const openai = new OpenAI({
  apiKey: process.env.OPENROUTER_API_KEY,
  baseURL: "https://openrouter.ai/api/v1",
});

export const aiAnalysisService = {
  analyzeStock: async (
    stockSymbol: string,
    purchaseTime: Date,
    saleTime: Date,
  ): Promise<AnalysisResults> => {
    const userMessage: ChatCompletionMessageParam = {
      role: "user",
      content: `Analyze ${stockSymbol} from ${purchaseTime} to ${saleTime}.
      Use the available tools to obtain the performance data.
      After receiving the tool results, summarize in 2-3 sentences.
      Only state facts contained in the tool results.
      Do not speculate about causes or momentum.
      Do not give investment advice.`,
    };

    const messageHistory: ChatCompletionMessageParam[] = [userMessage];
    let performanceResults: PerformanceResults | null = null;

    // Make initial request to openai
    let response = await openai.chat.completions.create({
      model: API_MODEL,
      messages: messageHistory,
      tools,
    });

    while (true) {
      const choice = response.choices[0];
      const assistantMessage = choice.message;

      // If the ai is making a tool call request then perform the request
      if (choice.finish_reason === "tool_calls") {
        // Add the response from the ai to conversation history
        messageHistory.push(assistantMessage);

        const toolCalls = assistantMessage.tool_calls ?? [];
        for (const toolCall of toolCalls) {
          if (toolCall.type !== "function") {
            throw new Error("Expected a function tool call");
          }

          const toolArgs = JSON.parse(toolCall.function.arguments);
          const toolName = toolCall.function.name;

          console.log("AI called", toolName, "with", toolArgs);

          const result = await toolsService.callTool(toolName, toolArgs);
          performanceResults = result;

          // Add tool response to message history
          messageHistory.push({
            role: "tool",
            tool_call_id: toolCall.id,
            content: JSON.stringify(result),
          });
        }
      } else if (choice.finish_reason === "stop") {
        if (!assistantMessage.content) {
          throw new Error("AI returned an empty summary");
        }

        if (!performanceResults) {
          throw new Error("Stock performance data was not retrieved");
        }

        return {
          ...performanceResults,
          aiSummary: assistantMessage.content,
        };
      } else {
        throw new Error(`Unexpected AI finish reason: ${choice.finish_reason}`);
      }

      // Continue the conversation with the tool results
      response = await openai.chat.completions.create({
        model: API_MODEL,
        messages: messageHistory,
        tools,
      });
    }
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
