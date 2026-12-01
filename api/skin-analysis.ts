import type { VercelRequest, VercelResponse } from '@vercel/node';
import { GoogleGenAI, Type } from '@google/genai';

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
        error: 'GEMINI_API_KEY is not configured on Vercel Environment Variables.',
      });
      return;
    }

    const ai = new GoogleGenAI({ apiKey });

    const body = (req.body || {}) as SkinAnalysisRequestBody;
    const lang = body.lang === 'en' ? 'en' : 'ar';
    const answers = body.answers || {};
    const catalog = Array.isArray(body.catalog) ? body.catalog.slice(0, 25) : [];

    if (catalog.length === 0) {
      res.status(400).json({ error: 'Product catalog is required for routine matching.' });
      return;
    }

    const validIds = new Set(catalog.map((p) => p.id));

    const systemInstruction =
      lang === 'ar'
        ? 'أنتِ خبيرة عناية بالبشرة في Gstore. حللي البيانات والصورة (إن وُجدت) واختاري منتجات من القائمة المزودة فقط لروتين صباحي ومسائي مختصر وواضح بالعربية.'
        : 'You are a skincare specialist at Gstore. Analyze the inputs and photo (if provided) and select products strictly from the provided catalog for a concise morning and evening routine.';

    const compactCatalog = catalog.map((p) => ({
      id: p.id,
      name: p.name,
      category: p.category,
      concerns: p.concerns?.slice(0, 3) || [],
    }));

    const promptText = `Skin: ${answers.skinType || 'combination'} | Concerns: ${(answers.concerns || []).join(', ') || 'hydration'} | Sensitivity: ${answers.sensitivity || 'moderate'} | Climate: ${answers.climate || 'urban_sun'} | Goal: ${answers.routineGoal || 'complete'} | Photo: ${body.imageBase64 ? 'Yes' : 'No'}
Catalog: ${JSON.stringify(compactCatalog)}
Choose 2 items for morningRoutine and 2 items for eveningRoutine using exact catalog ids. Keep text brief.`;

    const parts: Array<{ text: string } | { inlineData: { mimeType: string; data: string } }> = [];

    if (body.imageBase64 && body.imageMimeType) {
      const cleanBase64 = body.imageBase64.includes(',')
        ? body.imageBase64.split(',')[1]
        : body.imageBase64;
      parts.push({
        inlineData: {
          mimeType: body.imageMimeType,
          data: cleanBase64,
        },
      });
    }
    parts.push({ text: promptText });

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: { parts },
      config: {
        systemInstruction,
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            skinProfileTitle: { type: Type.STRING },
            skinSummary: { type: Type.STRING },
            keyFocus: { type: Type.STRING },
            climateTip: { type: Type.STRING },
            visualObservation: { type: Type.STRING },
            morningRoutine: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  stepNumber: { type: Type.INTEGER },
                  stepLabel: { type: Type.STRING },
                  productId: { type: Type.STRING },
                  whyItFits: { type: Type.STRING },
                  usageTip: { type: Type.STRING },
                },
                required: ['stepNumber', 'stepLabel', 'productId', 'whyItFits', 'usageTip'],
              },
            },
            eveningRoutine: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  stepNumber: { type: Type.INTEGER },
                  stepLabel: { type: Type.STRING },
                  productId: { type: Type.STRING },
                  whyItFits: { type: Type.STRING },
                  usageTip: { type: Type.STRING },
                },
                required: ['stepNumber', 'stepLabel', 'productId', 'whyItFits', 'usageTip'],
              },
            },
          },
          required: [
            'skinProfileTitle',
            'skinSummary',
            'keyFocus',
            'climateTip',
            'morningRoutine',
            'eveningRoutine',
          ],
        },
      },
    });

    const rawText = (response.text ?? '{}').trim();
    const parsed = JSON.parse(rawText);

    const fallbackId = catalog[0].id;
    const sanitizeSteps = (steps: unknown) => {
      if (!Array.isArray(steps)) return [];
      return steps.map((s: Record<string, unknown>, idx: number) => ({
        stepNumber: typeof s.stepNumber === 'number' ? s.stepNumber : idx + 1,
        stepLabel: String(s.stepLabel || `Step ${idx + 1}`),
        productId:
          typeof s.productId === 'string' && validIds.has(s.productId)
            ? s.productId
            : catalog[idx % catalog.length]?.id || fallbackId,
        whyItFits: String(s.whyItFits || ''),
        usageTip: String(s.usageTip || ''),
      }));
    };

    res.status(200).json({
      skinProfileTitle: String(parsed.skinProfileTitle || ''),
      skinSummary: String(parsed.skinSummary || ''),
      keyFocus: String(parsed.keyFocus || ''),
      climateTip: String(parsed.climateTip || ''),
      visualObservation: parsed.visualObservation ? String(parsed.visualObservation) : undefined,
      morningRoutine: sanitizeSteps(parsed.morningRoutine),
      eveningRoutine: sanitizeSteps(parsed.eveningRoutine),
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Failed to generate skin analysis.';
    console.error('[Gstore AI Skin Analysis Error]', err);
    res.status(500).json({ error: message });
  }
      }
      
