
import { GoogleGenAI } from "@google/genai";

export async function getFinancialInsights(data: any) {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const prompt = `Analyze this financial data:
    Current Balance: $${data.balance}
    Recent Transactions: ${JSON.stringify(data.transactions)}
    Investments: ${JSON.stringify(data.investments)}
    
    Provide a brief (max 100 words) summary of the user's financial health, identifying one major spending trend and one investment opportunity. Keep it professional and encouraging.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });

    return response.text;
  } catch (error) {
    console.error("AI Insight Error:", error);
    return "Unable to generate smart insights at this moment. Please check back later.";
  }
}
