"use server";

import { analysis } from "@/server/analysisService";
import { AnalyzeStockInput } from "../../types/analyzeStockInput";

export async function analyzeStock(input: AnalyzeStockInput) {
    return await analysis(input);
}
