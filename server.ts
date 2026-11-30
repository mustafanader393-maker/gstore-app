import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, ThinkingLevel, Type } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    },
  },
});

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

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '10mb' }));

  app.post('/api/skin-analysis', async (req, res) => {
    try {
      if (!process.env.GEMINI_API_KEY) {
        res.status(503).json({
          error:
            'GEMINI_API_KEY is not configured on the server. Please add it in Settings > Secrets.',
        });
        return;
      }

      const body = (req.body || {}) as SkinAnalysisRequestBody;
      const lang = body.lang === 'en' ? 'en' : 'ar';
      const answers = body.answers || {};
      const catalog = Array.isArray(body.catalog) ? body.catalog : [];

      if (catalog.length === 0) {
        res.status(400).json({ error: 'Product catalog is required for routine matching.' });
        return;
      }

      const validIds = new Set(catalog.map((p) => p.id));

      const systemInstruction =
        lang === 'ar'
          ? `أنتِ خبيرة عناية بالبشرة معتمدة في بوتيك Gstore الفاخر بالقاهرة. مهمتك تحليل إجابات العميلة (والصورة المرفقة إن وُجدت) وتصميم روتين صباحي ومسائي شخصي باستخدام منتجات Gstore المتاحة فقط في القائمة المزودة.
يجب أن تكون جميع النصوص باللغة العربية الفصحى العصرية الأنيقة والمطمئنة.
اختاري دائماً معرفات منتجات (productId) موجودة حرفياً في القائمة المزودة. لا تخترعي أي منتج غير موجود.
اجعلي كل خطوة واضحة ومختصرة وعملية.`
          : `You are a lead clinical esthetician at Gstore, a luxury clean-skincare boutique in Cairo. Analyze the customer's quiz responses (and facial photo if provided) to curate a personalized morning and evening routine exclusively from the provided Gstore catalog.
Tone: warm, editorial, trustworthy, concise.
Strictly select productId values that exist verbatim in the provided catalog.`;

      const promptText = `
Customer Consultation Input:
- Skin Type: ${answers.skinType || 'combination'}
- Primary Concerns: ${(answers.concerns || []).join(', ') || 'hydration'}
- Sensitivity Level: ${answers.sensitivity || 'moderate'}
- Daily Environment / Climate: ${answers.climate || 'urban_sun'}
- Routine Preference: ${answers.routineGoal || 'complete'}
- Photo Provided: ${body.imageBase64 ? 'Yes (analyze visible hydration, redness, shine, or texture gently without medical diagnosis)' : 'No'}

Available Gstore Catalog (JSON):
${JSON.stringify(catalog, null, 2)}

Instructions:
1. Recommend 2 to 3 products for morningRoutine and 2 to 3 products for eveningRoutine.
2. Only use exact productId values from the Available Gstore Catalog above.
3. Provide a clear skinProfileTitle, skinSummary (2-3 sentences), keyFocus, and climateTip tailored to Egypt's climate.
`;

      const parts: Array<{ text: string } | { inlineData: { mimeType: string; data: string } }> = [];

      if (body.imageBase64 && body.imageMimeType) {
        parts.push({
          inlineData: {
            mimeType: body.imageMimeType,
            data: body.imageBase64,
          },
        });
      }
      parts.push({ text: promptText });

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: { parts },
        config: {
          systemInstruction,
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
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

      // Sanitize routine steps to ensure every productId exists in the live catalog
      const fallbackId = catalog[0].id;
      const sanitizeSteps = (steps: unknown): Array<{
        stepNumber: number;
        stepLabel: string;
        productId: string;
        whyItFits: string;
        usageTip: string;
      }> => {
        if (!Array.isArray(steps)) return [];
        return steps.map((s: Record<string, unknown>, idx: number) => {
          const pid = typeof s.productId === 'string' && validIds.has(s.productId)
            ? s.productId
            : catalog[idx % catalog.length]?.id || fallbackId;
          return {
            stepNumber: typeof s.stepNumber === 'number' ? s.stepNumber : idx + 1,
            stepLabel: String(s.stepLabel || `Step ${idx + 1}`),
            productId: pid,
            whyItFits: String(s.whyItFits || ''),
            usageTip: String(s.usageTip || ''),
          };
        });
      };

      res.json({
        skinProfileTitle: String(parsed.skinProfileTitle || ''),
        skinSummary: String(parsed.skinSummary || ''),
        keyFocus: String(parsed.keyFocus || ''),
        climateTip: String(parsed.climateTip || ''),
        visualObservation: parsed.visualObservation ? String(parsed.visualObservation) : undefined,
        morningRoutine: sanitizeSteps(parsed.morningRoutine),
        eveningRoutine: sanitizeSteps(parsed.eveningRoutine),
      });
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : 'Failed to generate skin analysis.';
      console.error('[Gstore AI Skin Analysis Error]', err);
      res.status(500).json({ error: message });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Gstore server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
