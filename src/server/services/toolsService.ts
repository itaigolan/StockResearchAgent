import { ChatCompletionTool } from "openai/resources";
import { getStockPerformance } from "../aiTools/getStockPerformance";

export const tools: ChatCompletionTool[] = [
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

export const toolsService = {
  callTool: async (toolName: string, args: any) => {
    switch (toolName) {
      case "getStockPerformance":
        return await getStockPerformance(
          args.stockSymbol,
          new Date(args.purchaseTime),
          new Date(args.saleTime),
        );

      // case "getBenchmarkPerformance":
      //   result = await getBenchmarkPerformance(
      //     toolArgs.benchmarkSymbol,
      //     new Date(toolArgs.purchaseTime),
      //     new Date(toolArgs.saleTime),
      //   );
      //   break;

      default:
        throw new Error(`Unknown tool: ${toolName}`);
    }
  },
};
