"use server";

import { analysisService } from "@/server/services/analysisService";
import { AnalyzeStockInput } from "../../types/analyzeStockInput";

export async function analyzeStock(input: AnalyzeStockInput) {
    return await analysisService.analysis(input);
}
