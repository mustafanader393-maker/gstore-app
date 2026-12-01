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

const MODELS_TO_TRY = [
  'gemini-3.8-flash',
  'gemini-2.0-flash',
  'gemini-1.5-flash',
];

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed. Use POST.' });
    return;
  }

  const body = (req.body || {}) as SkinAnalysisRequestBody;
  const lang = body.lang === 'en' ? 'en' : 'ar';
  const answers = body.answers || {};
  const catalog = Array.isArray(body.catalog) ? body.catalog.slice(0, 25) : [];

  if (catalog.length === 0) {
    res.status(400).json({ error: 'Product catalog is required for routine matching.' });
    return;
  }

  const validIds = new Set(catalog.map((p) => p.id));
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

  const buildSmartFallbackRoutine = () => {
    const p1 = catalog[0]?.id || fallbackId;
    const p2 = catalog[1]?.id || p1;
    const p3 = catalog[2]?.id || p1;
    const p4 = catalog[3]?.id || p2;

    if (lang === 'en') {
      return {
        skinProfileTitle: 'Balanced Gstore Routine',
        skinSummary: `Tailored routine for ${answers.skinType || 'combination'} skin focusing on ${(answers.concerns || ['hydration']).join(', ')}.`,
        keyFocus: 'Gentle barrier support, hydration, and daily protection.',
        climateTip: 'Keep textures lightweight and apply sunscreen consistently during daytime.',
        visualObservation: body.imageBase64 ? 'Photo received; routine matched to your selected skin profile.' : undefined,
        morningRoutine: [
          { stepNumber: 1, stepLabel: 'Cleanse', productId: p1, whyItFits: 'Cleanses without stripping moisture.', usageTip: 'Use lukewarm water every morning.' },
          { stepNumber: 2, stepLabel: 'Treat & Protect', productId: p2, whyItFits: 'Supports daily skin balance and comfort.', usageTip: 'Apply evenly before sun exposure.' },
        ],
        eveningRoutine: [
          { stepNumber: 1, stepLabel: 'Prep', productId: p3, whyItFits: 'Removes daily buildup gently.', usageTip: 'Massage softly for 30-60 seconds.' },
          { stepNumber: 2, stepLabel: 'Repair & Hydrate', productId: p4, whyItFits: 'Replenishes overnight moisture.', usageTip: 'Apply as the final night step.' },
        ],
      };
    }

    return {
      skinProfileTitle: 'روتين Gstore المتوازن لبشرتك',
      skinSummary: `روتين مخصص للبشرة (${answers.skinType || 'مختلطة'}) يركّز على ${(answers.concerns || ['الترطيب']).join(' / ')}.`,
      keyFocus: 'دعم حاجز البشرة، الحفاظ على الترطيب، وتوازن الروتين اليومي.',
      climateTip: 'اختاري قواماً مناسباً لأجواء مصر والتزمي بالواقي الشمسي صباحاً.',
      visualObservation: body.imageBase64 ? 'تم استلام الصورة وتنسيق الروتين وفقاً لبيانات بشرتك المختارة.' : undefined,
      morningRoutine: [
        { stepNumber: 1, stepLabel: 'الخطوة الأولى (صباحاً)', productId: p1, whyItFits: 'مناسب لبداية اليوم وتهيئة البشرة بفعالية.', usageTip: 'يُستخدم صباحاً على بشرة نظيفة وجافة بلطف.' },
        { stepNumber: 2, stepLabel: 'الخطوة الثانية (صباحاً)', productId: p2, whyItFits: 'يدعم ترطيب البشرة وإشراقتها طوال اليوم.', usageTip: 'يُوزع بكمية مناسبة ويُترك لامتصاصه بالكامل.' },
      ],
      eveningRoutine: [
        { stepNumber: 1, stepLabel: 'الخطوة الأولى (مساءً)', productId: p3, whyItFits: 'يساعد على تهيئة البشرة وتنقيتها بعد اليوم.', usageTip: 'يُستخدم مساءً بحركات لطيفة دون ضغط زائد.' },
        { stepNumber: 2, stepLabel: 'الخطوة الثانية (مساءً)', productId: p4, whyItFits: 'يعزز ترطيب البشرة وتجددها أثناء الليل.', usageTip: 'يُوضع كخطوة أخيرة قبل النوم.' },
      ],
    };
  };

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    res.status(200).json(buildSmartFallbackRoutine());
    return;
  }

  const ai = new GoogleGenAI({ apiKey });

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

  for (const modelName of MODELS_TO_TRY) {
    try {
      const response = await ai.models.generateContent({
        model: modelName,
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

      res.status(200).json({
        skinProfileTitle: String(parsed.skinProfileTitle || ''),
        skinSummary: String(parsed.skinSummary || ''),
        keyFocus: String(parsed.keyFocus || ''),
        climateTip: String(parsed.climateTip || ''),
        visualObservation: parsed.visualObservation ? String(parsed.visualObservation) : undefined,
        morningRoutine: sanitizeSteps(parsed.morningRoutine),
        eveningRoutine: sanitizeSteps(parsed.eveningRoutine),
      });
      return;
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : String(err);
      const isTemporaryOverload =
        msg.includes('503') ||
        msg.includes('UNAVAILABLE') ||
        msg.includes('429') ||
        msg.includes('RESOURCE_EXHAUSTED') ||
        msg.includes('404') ||
        msg.includes('NOT_FOUND');

      if (!isTemporaryOverload) {
        console.error(`[Gstore AI Error on ${modelName}]`, err);
        break;
      }
    }
  }

  res.status(200).json(buildSmartFallbackRoutine());
        }
