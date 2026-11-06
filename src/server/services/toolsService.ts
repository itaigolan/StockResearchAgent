import { ChatCompletionTool } from "openai/resources";
import { getStockPerformance } from "../aiTools/getStockPerformance";

enum Tools {
  GET_STOCK_PERFORMANCE = "getStockPerformance",
}

export const tools: ChatCompletionTool[] = [
  {
    type: "function",
    function: {
      name: Tools.GET_STOCK_PERFORMANCE,
      description: "Gets the historical performance of a stock.",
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

export const toolsService = {
  callTool: async (toolName: string, toolArgs: any) => {
    switch (toolName) {
      case Tools.GET_STOCK_PERFORMANCE:
        return await getStockPerformance(
          toolArgs.stockSymbol,
          new Date(toolArgs.purchaseTime),
          new Date(toolArgs.saleTime),
        );

      default:
        throw new Error(`Unknown tool: ${toolName}`);
    }
  },
};
