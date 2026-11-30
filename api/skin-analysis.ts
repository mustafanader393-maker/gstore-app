import type { VercelRequest, VercelResponse } from '@vercel/node';
import { GoogleGenAI, ThinkingLevel, Type } from '@google/genai';

interface CatalogProductSummary {
  id: string;
  name: string;
  category: string;
  skinTypes: string[];
  concerns: string[];
  keyIngredients: string;
  priceEgp: number;
}

interface SkinAnalysisRequestBody {
  lang?: 'ar' | 'en';
  answers?: {
    skinType?: string;
    concerns?: string[];
    sensitivity?: string;
    climate?: string;
    routineGoal?: string;
  };
  imageBase64?: string;
  imageMimeType?: string;
  catalog?: CatalogProductSummary[];
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed. Use POST.' });
    return;
  }

  try {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      res.status(503).json({
        error:
          'GEMINI_API_KEY is not configured on Vercel Environment Variables.',
      });
      return;
    }

    const ai = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          

