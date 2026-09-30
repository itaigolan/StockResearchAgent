"use server";

import { analysisService } from "@/server/analysisService";
import { AnalyzeStockInput } from "../../types/analyzeStockInput";

export async function analyzeStock(input: AnalyzeStockInput) {
    return await analysisService.analysis(input);
}
