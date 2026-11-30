import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Camera,
  Check,
  ImagePlus,
  Loader2,
  Moon,
  RotateCcw,
  ShoppingBag,
  Sun,
  Trash2,
} from 'lucide-react';
import {
  CONCERN_ITEMS,
  FREE_SHIPPING_THRESHOLD_EGP,
  SKIN_TYPE_LABELS,
} from '../i18n/translations';
import {
  Language,
  Product,
  RoutineStep,
  SkinAnalysisResult,
  SkinConcern,
  SkinQuizAnswers,
} from '../types';
import { formatEgp, tText } from '../utils/format';
import { ProductVisual } from './ProductVisual';

interface SkinQuizViewProps {
  lang: Language;
  products: Product[];
  onOpenProduct: (product: Product) => void;
  onAddToCart: (product: Product, variantId?: string, qty?: number) => void;
  onOpenCart: () => void;
  onBackToStore: () => void;
}

const QUIZ_COPY = {
  ar: {
    kicker: 'استشارة العناية الشخصية · مدعومة بالذكاء الاصطناعي',
    title: 'اكتشفي روتين بشرتك المثالي',
    subtitle:
      'أجيبي على ٤ أسئلة سريعة — وأضيفي صورة اختيارية بالكاميرا — ليصمم لكِ مستشار Gstore الذكي روتيناً صباحياً ومسائياً من تركيباتنا النقية.',
    stepOf: 'الخطوة',
    of: 'من',
    next: 'التالي',
    prev: 'السابق',
    analyzeBtn: 'إنشاء روتيني المخصص',
    analyzingTitle: 'جاري تحليل ملف بشرتك وتنسيق الروتين...',
    analyzingSub: 'يتم مطابقة احتياجات بشرتك ومناخ مصر مع أنسب تركيبات Gstore.',
    q1Title: 'ما هو نوع بشرتك الأساسي؟',
    q1Options: [
      { id: 'oily', label: 'دهنية', desc: 'لمعان واضح في معظم الوجه ومسام ظاهرة' },
      { id: 'dry', label: 'جافة', desc: 'إحساس بالشد أو قشور خفيفة بعد الغسل' },
      { id: 'combination', label: 'مختلطة', desc: 'دهنية في منطقة الـ T-Zone وجافة عند الخدين' },
      { id: 'sensitive', label: 'حساسة', desc: 'احمرار سريع أو تأثر بالعطور والجو' },
    ],
    q2Title: 'ما هي أولويات بشرتك الحالية؟ (اختاري حتى ٣)',
    q3Title: 'كيف تصفين حساسية بشرتك وحاجزها الطبيعي؟',
    q3Options: [
      { id: 'calm', label: 'متوازنة ومستقرة', desc: 'نادراً ما تتهيج وتتحمل المكونات الفعالة بسهولة' },
      { id: 'occasional', label: 'حساسة أحياناً', desc: 'احمرار خفيف عند تغير الطقس أو الشمس' },
      { id: 'reactive', label: 'شديدة الحساسية', desc: 'تحتاج تركيبات لطيفة خالية من العطور' },
    ],
    q4Title: 'بيئتك اليومية وتفضيل الروتين',
    climateLabel: 'طبيعة يومك في مصر',
    climateOptions: [
      { id: 'sunny_outdoor', label: 'تعرض للشمس والتنقل', desc: 'أشعة شمس مباشرة وغبار خارجي' },
      { id: 'ac_indoor', label: 'مكاتب وتكييف', desc: 'هواء بارد يسبب جفافاً تدريجياً' },
      { id: 'humid_urban', label: 'أجواء رطبة أو دافئة', desc: 'حاجة لتركيبات مائية خفيفة الامتصاص' },
    ],
    paceLabel: 'طول الروتين المفضل',
    paceOptions: [
      { id: 'minimalist', label: 'روتين مختصر (٢-٣ خطوات)', desc: 'أساسيات سريعة وفعالة' },
      { id: 'complete', label: 'روتين متكامل صباحاً ومساءً', desc: 'عناية شاملة متعددة الخطوات' },
    ],
    q5Title: 'تحليل الكاميرا الاختياري (اختياري)',
    q5Desc:
      'التقطي صورة واضحة في إضاءة طبيعية أو ارفعي صورة لتحليل الملمس والترطيب، أو انتقلي مباشرة للنتيجة.',
    openCamera: 'تشغيل الكاميرا',
    capturePhoto: 'التقاط الصورة',
    uploadPhoto: 'رفع صورة من الجهاز',
    removePhoto: 'إزالة الصورة',
    cameraUnavailable:
      'تعذر الوصول للكاميرا حالياً. يمكنك رفع صورة من جهازك أو المتابعة مباشرة بإجابات الاختبار.',
    photoReady: 'تم تجهيز الصورة للتحليل',
    // Results
    resultKicker: 'الروتين الموصى به خصيصاً لكِ',
    keyFocusLabel: 'التركيز الأساسي',
    climateTipLabel: 'نصيحة المناخ المحلي',
    visualObsLabel: 'ملاحظة تحليل الصورة',
    morningTitle: 'الروتين الصباحي (AM)',
    eveningTitle: 'الروتين المسائي (PM)',
    whyFitsLabel: 'لماذا يناسبكِ:',
    viewProduct: 'تفاصيل المنتج',
    addSingle: 'أضيفي للحقيبة',
    addedSingle: 'تمت الإضافة',
    bundleTitle: 'احصلي على روتينك الكامل بخطوة واحدة',
    bundleSub: 'المنتجات الموصى بها لبشرتك',
    addCompleteRoutine: 'أضيفي الروتين الكامل للحقيبة',
    routineAddedToBag: 'تمت إضافة الروتين للحقيبة',
    unlocksFreeShip: 'يشمل شحن مجاني داخل مصر',
    retakeQuiz: 'إعادة الاختبار',
    browseCatalog: 'تصفحي كل المنتجات',
    retryBtn: 'إعادة المحاولة',
  },
  en: {
    kicker: 'AI Skin Consultation · Personalized Atelier',
    title: 'Discover Your Tailored Skin Routine',
    subtitle:
      'Answer 4 quick questions—plus an optional camera scan—and our AI esthetician will curate a personalized morning & evening ritual from our clean formulations.',
    stepOf: 'Step',
    of: 'of',
    next: 'Continue',
    prev: 'Back',
    analyzeBtn: 'Reveal My Recommended Routine',
    analyzingTitle: 'Analyzing your skin profile...',
    analyzingSub:
      'Matching your skin barrier needs and local climate with Gstore botanical formulations.',
    q1Title: 'What is your primary skin type?',
    q1Options: [
      { id: 'oily', label: 'Oily', desc: 'Noticeable T-zone shine and visible pores' },
      { id: 'dry', label: 'Dry', desc: 'Feels tight, matte, or flaky after cleansing' },
      { id: 'combination', label: 'Combination', desc: 'Balanced or oily T-zone with drier cheeks' },
      { id: 'sensitive', label: 'Sensitive', desc: 'Reacts easily to heat, friction, or fragrance' },
    ],
    q2Title: 'Select your top skin concerns (up to 3)',
    q3Title: 'How resilient is your skin barrier right now?',
    q3Options: [
      { id: 'calm', label: 'Calm & Resilient', desc: 'Rarely flares up; tolerates active serums well' },
      { id: 'occasional', label: 'Occasionally Reactive', desc: 'Mild redness after sun or weather shifts' },
      { id: 'reactive', label: 'Easily Compromised', desc: 'Needs fragrance-free, barrier-calming care' },
    ],
    q4Title: 'Daily environment & preferred routine pace',
    climateLabel: 'Daily Environment',
    climateOptions: [
      { id: 'sunny_outdoor', label: 'Sun & Outdoor Commute', desc: 'Direct UV exposure and city dust' },
      { id: 'ac_indoor', label: 'Air-Conditioned Indoors', desc: 'Dry office air pulling surface moisture' },
      { id: 'humid_urban', label: 'Warm & Humid Climate', desc: 'Needs featherlight, fast-absorbing layers' },
    ],
    paceLabel: 'Routine Preference',
    paceOptions: [
      { id: 'minimalist', label: 'Minimalist (2–3 Steps)', desc: 'Fast, essential daily nourishment' },
      { id: 'complete', label: 'Complete AM / PM Ritual', desc: 'Targeted layering morning and night' },
    ],
    q5Title: 'Optional Camera Skin Scan',
    q5Desc:
      'Optionally capture a natural-light selfie or upload a photo for visual hydration & tone observations—or generate your routine directly from the quiz.',
    openCamera: 'Open Camera',
    capturePhoto: 'Capture Photo',
    uploadPhoto: 'Upload Photo',
    removePhoto: 'Remove Photo',
    cameraUnavailable:
      'Camera access is unavailable in this browser context. You can upload a photo or continue directly with your quiz answers.',
    photoReady: 'Photo ready for AI analysis',
    // Results
    resultKicker: 'Your Personalized Recommended Routine',
    keyFocusLabel: 'Primary Focus',
    climateTipLabel: 'Egypt Climate Note',
    visualObsLabel: 'Visual Scan Observation',
    morningTitle: 'Morning Ritual (AM)',
    eveningTitle: 'Evening Ritual (PM)',
    whyFitsLabel: 'Why it fits:',
    viewProduct: 'View Product',
    addSingle: 'Add to Bag',
    addedSingle: 'Added',
    bundleTitle: 'Complete Your Personalized Routine',
    bundleSub: 'Unique curated products in your edit',
    addCompleteRoutine: 'Add Complete Routine to Bag',
    routineAddedToBag: 'Routine Added to Bag',
    unlocksFreeShip: 'Qualifies for complimentary Egypt shipping',
    retakeQuiz: 'Retake Skin Quiz',
    browseCatalog: 'Browse Full Catalog',
    retryBtn: 'Try Again',
  },
} as const;

export const SkinQuizView: React.FC<SkinQuizViewProps> = ({
  lang,
  products,
  onOpenProduct,
  onAddToCart,
  onOpenCart,
  onBackToStore,
}) => {
  const copy = QUIZ_COPY[lang];
  const NextArrow = lang === 'ar' ? ArrowLeft : ArrowRight;
  const PrevArrow = lang === 'ar' ? ArrowRight : ArrowLeft;

  const [step, setStep] = useState(1); // 1..5, or 6 = result
  const [answers, setAnswers] = useState<SkinQuizAnswers>({
    skinType: 'combination',
    concerns: ['hydration', 'brightening'],
    sensitivity: 'occasional',
    climate: 'sunny_outdoor',
    routineGoal: 'complete',
  });

  // Optional camera / image upload state
  const [cameraActive, setCameraActive] = useState(false);
  const [cameraError, setCameraError] = useState(false);
  const [capturedDataUrl, setCapturedDataUrl] = useState<string | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  // API states
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState('');
  const [result, setResult] = useState<SkinAnalysisResult | null>(null);
  const [addedIds, setAddedIds] = useState<Record<string, boolean>>({});
  const [bundleAdded, setBundleAdded] = useState(false);

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    setCameraActive(false);
  };

  useEffect(() => {
    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop());
      }
    };
  }, []);

  const handleStartCamera = async () => {
    setCameraError(false);
    try {
      if (!navigator.mediaDevices?.getUserMedia) {
        setCameraError(true);
        return;
      }
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'user', width: { ideal: 720 }, height: { ideal: 720 } },
        audio: false,
      });
      streamRef.current = stream;
      setCameraActive(true);
      setTimeout(() => {
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      }, 50);
    } catch {
      setCameraError(true);
      setCameraActive(false);
    }
  };

  const handleCaptureFrame = () => {
    const video = videoRef.current;
    if (!video) return;
    const canvas = document.createElement('canvas');
    const maxDim = 768;
    const vw = video.videoWidth || 640;
    const vh = video.videoHeight || 480;
    const scale = Math.min(1, maxDim / Math.max(vw, vh));
    canvas.width = Math.round(vw * scale);
    canvas.height = Math.round(vh * scale);
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    const dataUrl = canvas.toDataURL('image/jpeg', 0.85);
    setCapturedDataUrl(dataUrl);
    stopCamera();
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const maxDim = 768;
        const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext('2d');
        if (!ctx) return;
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        setCapturedDataUrl(canvas.toDataURL('image/jpeg', 0.85));
        stopCamera();
      };
      if (typeof reader.result === 'string') {
        img.src = reader.result;
      }
    };
    reader.readAsDataURL(file);
  };

  const toggleConcern = (c: SkinConcern) => {
    setAnswers((prev) => {
      const exists = prev.concerns.includes(c);
      if (exists) {
        if (prev.concerns.length === 1) return prev;
        return { ...prev, concerns: prev.concerns.filter((x) => x !== c) };
      }
      if (prev.concerns.length >= 3) {
        return { ...prev, concerns: [...prev.concerns.slice(1), c] };
      }
      return { ...prev, concerns: [...prev.concerns, c] };
    });
  };

  const runAnalysis = async () => {
    stopCamera();
    setLoading(true);
    setApiError('');

    try {
      let imageBase64: string | undefined;
      let imageMimeType: string | undefined;
      if (capturedDataUrl && capturedDataUrl.includes(',')) {
        const [prefix, b64] = capturedDataUrl.split(',');
        const mimeMatch = prefix.match(/data:(.*?);/);
        imageMimeType = mimeMatch ? mimeMatch[1] : 'image/jpeg';
        imageBase64 = b64;
      }

      const catalog = products.map((p) => ({
        id: p.id,
        name: tText(p.name, lang),
        category: p.category,
        skinTypes: p.skinTypes,
        concerns: p.concerns,
        keyIngredients: tText(p.keyIngredients, lang),
        priceEgp: p.priceEgp,
      }));

      const res = await fetch('/api/skin-analysis', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          lang,
          answers,
          imageBase64,
          imageMimeType,
          catalog,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Analysis request failed.');
      }

      setResult(data as SkinAnalysisResult);
      setStep(6);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err: unknown) {
      setApiError(
        err instanceof Error
          ? err.message
          : 'Unable to complete skin consultation right now.'
      );
    } finally {
      setLoading(false);
    }
  };

  const handleAddSingle = (product: Product) => {
    onAddToCart(product, product.variants[0]?.id, 1);
    setAddedIds((prev) => ({ ...prev, [product.id]: true }));
    setTimeout(() => {
      setAddedIds((prev) => ({ ...prev, [product.id]: false }));
    }, 1400);
  };

  const uniqueRecommendedProducts = result
    ? Array.from(
        new Set([
          ...result.morningRoutine.map((s) => s.productId),
          ...result.eveningRoutine.map((s) => s.productId),
        ])
      )
        .map((id) => products.find((p) => p.id === id))
        .filter((p): p is Product => Boolean(p))
    : [];

  const bundleTotalEgp = uniqueRecommendedProducts.reduce(
    (sum, p) => sum + p.priceEgp,
    0
  );

  const handleAddBundle = () => {
    uniqueRecommendedProducts.forEach((p) => {
      if (p.stock > 0) {
        onAddToCart(p, p.variants[0]?.id, 1);
      }
    });
    setBundleAdded(true);
    setTimeout(() => setBundleAdded(false), 1800);
    onOpenCart();
  };

  const renderRoutineStepCard = (stepItem: RoutineStep) => {
    const product = products.find((p) => p.id === stepItem.productId);
    if (!product) return null;
    const isAdded = Boolean(addedIds[product.id]);

    return (
      <div
        key={`${stepItem.stepNumber}-${product.id}`}
        className="flex flex-col gap-4 rounded-xl border border-[#E5DDD3] bg-white p-4 sm:flex-row sm:items-center sm:p-5"
      >
        <button
          type="button"
          onClick={() => onOpenProduct(product)}
          className="aspect-[4/3] w-full shrink-0 overflow-hidden rounded-lg border border-[#E5DDD3] bg-[#F2ECE4] sm:w-36"
        >
          <ProductVisual frame={product.primaryVisual} lang={lang} className="h-full w-full" />
        </button>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-medium text-[#8C6743] tabular-nums">
              0{stepItem.stepNumber} · {stepItem.stepLabel}
            </span>
            <span className="text-sm font-semibold text-[#1C1917] tabular-nums">
              {formatEgp(product.priceEgp, lang)}
            </span>
          </div>

          <button
            type="button"
            onClick={() => onOpenProduct(product)}
            className="mt-1 text-start text-base font-semibold text-[#1C1917] hover:text-[#A67C52] transition-colors"
          >
            {tText(product.name, lang)}
          </button>

          <p className="mt-1.5 text-xs leading-relaxed text-[#44403C]">
            <strong className="font-medium text-[#1C1917]">{copy.whyFitsLabel}</strong>{' '}
            {stepItem.whyItFits}
          </p>
          {stepItem.usageTip && (
            <p className="mt-1 text-[11px] text-[#57534E]">{stepItem.usageTip}</p>
          )}

          <div className="mt-4 flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              disabled={product.stock <= 0}
              onClick={() => handleAddSingle(product)}
              className={`inline-flex h-9 items-center gap-1.5 rounded-lg px-4 text-xs font-medium transition-colors ${
                isAdded
                  ? 'bg-[#A67C52] text-white'
                  : 'bg-[#1C1917] text-[#FAF8F5] hover:bg-[#332E2B]'
              }`}
            >
              {isAdded ? <Check className="h-3.5 w-3.5" /> : <ShoppingBag className="h-3.5 w-3.5" />}
              <span>{isAdded ? copy.addedSingle : copy.addSingle}</span>
            </button>

            <button
              type="button"
              onClick={() => onOpenProduct(product)}
              className="inline-flex h-9 items-center rounded-lg border border-[#DFD5C8] px-3.5 text-xs font-medium text-[#1C1917] transition-colors hover:border-[#A67C52]"
            >
              {copy.viewProduct}
            </button>
          </div>
        </div>
      </div>
    );
  };

  // Result Page
  if (step === 6 && result) {
    return (
      <section className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14">
        <div className="rounded-2xl border border-[#E5DDD3] bg-[#F2ECE4]/70 p-6 sm:p-10">
          <p className="text-xs font-medium tracking-wide text-[#8C6743]">
            {copy.resultKicker}
          </p>
          <h1 className="mt-2 font-editorial text-3xl font-semibold text-[#1C1917] text-balance sm:text-4xl">
            {result.skinProfileTitle}
          </h1>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#44403C]">
            {result.skinSummary}
          </p>

          <div className="mt-6 grid grid-cols-1 gap-4 border-t border-[#DFD5C8] pt-5 sm:grid-cols-2">
            <div>
              <p className="text-xs font-semibold text-[#1C1917]">{copy.keyFocusLabel}</p>
              <p className="mt-1 text-xs leading-relaxed text-[#57534E]">
                {result.keyFocus}
              </p>
            </div>
            <div>
              <p className="text-xs font-semibold text-[#1C1917]">{copy.climateTipLabel}</p>
              <p className="mt-1 text-xs leading-relaxed text-[#57534E]">
                {result.climateTip}
              </p>
            </div>
          </div>

          {result.visualObservation && (
            <div className="mt-4 border-t border-[#DFD5C8] pt-4">
              <p className="text-xs font-semibold text-[#1C1917]">{copy.visualObsLabel}</p>
              <p className="mt-1 text-xs leading-relaxed text-[#57534E]">
                {result.visualObservation}
              </p>
            </div>
          )}
        </div>

        {/* High-Conversion 1-Click Routine Bundle Bar */}
        {uniqueRecommendedProducts.length > 0 && (
          <div className="mt-6 flex flex-col gap-4 rounded-xl border border-[#DFD5C8] bg-white p-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-base font-semibold text-[#1C1917]">{copy.bundleTitle}</h2>
              <p className="mt-0.5 text-xs text-[#57534E] tabular-nums">
                {uniqueRecommendedProducts.length} {copy.bundleSub} ·{' '}
                <strong className="text-[#1C1917]">{formatEgp(bundleTotalEgp, lang)}</strong>
                {bundleTotalEgp >= FREE_SHIPPING_THRESHOLD_EGP && ` · ${copy.unlocksFreeShip}`}
              </p>
            </div>
            <button
              type="button"
              onClick={handleAddBundle}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-[#1C1917] px-6 text-sm font-medium text-[#FAF8F5] transition-colors hover:bg-[#332E2B] whitespace-nowrap shrink-0"
            >
              <ShoppingBag className="h-4 w-4" />
              <span>{bundleAdded ? copy.routineAddedToBag : copy.addCompleteRoutine}</span>
            </button>
          </div>
        )}

        {/* Morning Routine */}
        <div className="mt-10">
          <div className="flex items-center gap-2.5 border-b border-[#E5DDD3] pb-3">
            <Sun className="h-5 w-5 text-[#A67C52]" />
            <h2 className="font-editorial text-2xl font-semibold text-[#1C1917]">
              {copy.morningTitle}
            </h2>
          </div>
          <div className="mt-5 space-y-4">
            {result.morningRoutine.map((s) => renderRoutineStepCard(s))}
          </div>
        </div>

        {/* Evening Routine */}
        <div className="mt-10">
          <div className="flex items-center gap-2.5 border-b border-[#E5DDD3] pb-3">
            <Moon className="h-5 w-5 text-[#8C6743]" />
            <h2 className="font-editorial text-2xl font-semibold text-[#1C1917]">
              {copy.eveningTitle}
            </h2>
          </div>
          <div className="mt-5 space-y-4">
            {result.eveningRoutine.map((s) => renderRoutineStepCard(s))}
          </div>
        </div>

        {/* Footer actions */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-3 border-t border-[#E5DDD3] pt-8">
          <button
            type="button"
            onClick={() => {
              setResult(null);
              setStep(1);
            }}
            className="inline-flex items-center gap-2 rounded-lg border border-[#DFD5C8] bg-white px-5 py-2.5 text-xs font-medium text-[#1C1917] hover:border-[#A67C52]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>{copy.retakeQuiz}</span>
          </button>
          <button
            type="button"
            onClick={onBackToStore}
            className="inline-flex items-center gap-2 rounded-lg bg-[#1C1917] px-5 py-2.5 text-xs font-medium text-[#FAF8F5] hover:bg-[#332E2B]"
          >
            <span>{copy.browseCatalog}</span>
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
      <div className="text-center">
        <p className="text-xs font-medium tracking-wide text-[#8C6743]">{copy.kicker}</p>
        <h1 className="mt-2 font-editorial text-3xl font-semibold text-[#1C1917] text-balance sm:text-4xl">
          {copy.title}
        </h1>
        <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[#57534E]">
          {copy.subtitle}
        </p>
      </div>

      {/* Progress Bar */}
      <div className="mt-8">
        <div className="flex items-center justify-between text-xs text-[#57534E] tabular-nums">
          <span>
            {copy.stepOf} {step} {copy.of} 5
          </span>
          <span>{Math.round((step / 5) * 100)}%</span>
        </div>
        <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#E5DDD3]">
          <div
            className="h-full rounded-full bg-[#A67C52] transition-all duration-300"
            style={{ width: `${(step / 5) * 100}%` }}
          />
        </div>
      </div>

      {/* Quiz Card */}
      <div className="mt-6 rounded-2xl border border-[#E5DDD3] bg-white p-6 sm:p-8">
        {loading ? (
          <div className="flex flex-col items-center justify-center py-14 text-center">
            <Loader2 className="h-8 w-8 animate-spin text-[#A67C52]" />
            <h2 className="mt-4 font-editorial text-2xl font-semibold text-[#1C1917]">
              {copy.analyzingTitle}
            </h2>
            <p className="mt-2 max-w-md text-xs leading-relaxed text-[#57534E]">
              {copy.analyzingSub}
            </p>
          </div>
        ) : (
          <>
            {step === 1 && (
              <div>
                <h2 className="text-lg font-semibold text-[#1C1917]">{copy.q1Title}</h2>
                <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {copy.q1Options.map((opt) => {
                    const selected = answers.skinType === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() =>
                          setAnswers((prev) => ({
                            ...prev,
                            skinType: opt.id as SkinQuizAnswers['skinType'],
                          }))
                        }
                        className={`rounded-xl border p-4 text-start transition-colors ${
                          selected
                            ? 'border-[#1C1917] bg-[#FAF8F5] ring-1 ring-[#1C1917]'
                            : 'border-[#E5DDD3] hover:border-[#A67C52]'
                        }`}
                      >
                        <p className="text-sm font-semibold text-[#1C1917]">{opt.label}</p>
                        <p className="mt-1 text-xs text-[#57534E]">{opt.desc}</p>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {step === 2 && (
              <div>
                <h2 className="text-lg font-semibold text-[#1C1917]">{copy.q2Title}</h2>
                <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {CONCERN_ITEMS.map((item) => {
                    const selected = answers.concerns.includes(item.id);
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => toggleConcern(item.id)}
                        className={`flex items-start justify-between gap-3 rounded-xl border p-4 text-start transition-colors ${
                          selected
                            ? 'border-[#1C1917] bg-[#FAF8F5] ring-1 ring-[#1C1917]'
                            : 'border-[#E5DDD3] hover:border-[#A67C52]'
                        }`}
                      >
                        <div>
                          <p className="text-sm font-semibold text-[#1C1917]">
                            {tText(item.title, lang)}
                          </p>
                          <p className="mt-1 text-xs text-[#57534E]">
                            {tText(item.subtitle, lang)}
                          </p>
                        </div>
                        <span
                          className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                            selected
                              ? 'border-[#1C1917] bg-[#1C1917] text-white'
                              : 'border-[#DFD5C8]'
                          }`}
                        >
                          {selected && <Check className="h-3 w-3" />}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {step === 3 && (
              <div>
                <h2 className="text-lg font-semibold text-[#1C1917]">{copy.q3Title}</h2>
                <div className="mt-5 space-y-3">
                  {copy.q3Options.map((opt) => {
                    const selected = answers.sensitivity === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() =>
                          setAnswers((prev) => ({
                            ...prev,
                            sensitivity: opt.id as SkinQuizAnswers['sensitivity'],
                          }))
                        }
                        className={`flex w-full items-center justify-between rounded-xl border p-4 text-start transition-colors ${
                          selected
                            ? 'border-[#1C1917] bg-[#FAF8F5] ring-1 ring-[#1C1917]'
                            : 'border-[#E5DDD3] hover:border-[#A67C52]'
                        }`}
                      >
                        <div>
                          <p className="text-sm font-semibold text-[#1C1917]">{opt.label}</p>
                          <p className="mt-1 text-xs text-[#57534E]">{opt.desc}</p>
                        </div>
                        <span
                          className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                            selected
                              ? 'border-[#1C1917] bg-[#1C1917] text-white'
                              : 'border-[#DFD5C8]'
                          }`}
                        >
                          {selected && <Check className="h-3 w-3" />}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {step === 4 && (
              <div className="space-y-6">
                <h2 className="text-lg font-semibold text-[#1C1917]">{copy.q4Title}</h2>

                <div>
                  <p className="text-xs font-semibold text-[#44403C]">{copy.climateLabel}</p>
                  <div className="mt-2.5 grid grid-cols-1 gap-3 sm:grid-cols-3">
                    {copy.climateOptions.map((opt) => {
                      const selected = answers.climate === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() =>
                            setAnswers((prev) => ({
                              ...prev,
                              climate: opt.id as SkinQuizAnswers['climate'],
                            }))
                          }
                          className={`rounded-xl border p-3.5 text-start transition-colors ${
                            selected
                              ? 'border-[#1C1917] bg-[#FAF8F5] ring-1 ring-[#1C1917]'
                              : 'border-[#E5DDD3] hover:border-[#A67C52]'
                          }`}
                        >
                          <p className="text-xs font-semibold text-[#1C1917]">{opt.label}</p>
                          <p className="mt-1 text-[11px] text-[#57534E]">{opt.desc}</p>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <p className="text-xs font-semibold text-[#44403C]">{copy.paceLabel}</p>
                  <div className="mt-2.5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {copy.paceOptions.map((opt) => {
                      const selected = answers.routineGoal === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() =>
                            setAnswers((prev) => ({
                              ...prev,
                              routineGoal: opt.id as SkinQuizAnswers['routineGoal'],
                            }))
                          }
                          className={`rounded-xl border p-3.5 text-start transition-colors ${
                            selected
                              ? 'border-[#1C1917] bg-[#FAF8F5] ring-1 ring-[#1C1917]'
                              : 'border-[#E5DDD3] hover:border-[#A67C52]'
                          }`}
                        >
                          <p className="text-xs font-semibold text-[#1C1917]">{opt.label}</p>
                          <p className="mt-1 text-[11px] text-[#57534E]">{opt.desc}</p>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {step === 5 && (
              <div>
                <h2 className="text-lg font-semibold text-[#1C1917]">{copy.q5Title}</h2>
                <p className="mt-1.5 text-xs leading-relaxed text-[#57534E]">
                  {copy.q5Desc}
                </p>

                <div className="mt-5 rounded-xl border border-[#E5DDD3] bg-[#FAF8F5] p-5">
                  {capturedDataUrl ? (
                    <div className="flex flex-col items-center gap-4">
                      <img
                        src={capturedDataUrl}
                        alt="Skin consultation preview"
                        className="h-52 w-52 rounded-xl border border-[#DFD5C8] object-cover"
                      />
                      <div className="flex items-center gap-3">
                        <span className="text-xs font-medium text-[#8C6743]">
                          {copy.photoReady}
                        </span>
                        <button
                          type="button"
                          onClick={() => setCapturedDataUrl(null)}
                          className="inline-flex items-center gap-1 text-xs text-[#991B1B] hover:underline"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          <span>{copy.removePhoto}</span>
                        </button>
                      </div>
                    </div>
                  ) : cameraActive ? (
                    <div className="flex flex-col items-center gap-4">
                      <video
                        ref={videoRef}
                        autoPlay
                        playsInline
                        muted
                        className="h-60 w-full max-w-sm rounded-xl border border-[#DFD5C8] bg-black object-cover scale-x-[-1]"
                      />
                      <div className="flex gap-3">
                        <button
                          type="button"
                          onClick={handleCaptureFrame}
                          className="inline-flex items-center gap-2 rounded-lg bg-[#1C1917] px-5 py-2.5 text-xs font-medium text-[#FAF8F5]"
                        >
                          <Camera className="h-4 w-4" />
                          <span>{copy.capturePhoto}</span>
                        </button>
                        <button
                          type="button"
                          onClick={stopCamera}
                          className="rounded-lg border border-[#DFD5C8] px-4 py-2.5 text-xs font-medium text-[#57534E]"
                        >
                          {copy.prev}
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center justify-center gap-4 py-4 text-center">
                      <div className="flex flex-wrap items-center justify-center gap-3">
                        <button
                          type="button"
                          onClick={handleStartCamera}
                          className="inline-flex h-10 items-center gap-2 rounded-lg border border-[#1C1917] bg-white px-4 text-xs font-medium text-[#1C1917] hover:bg-[#1C1917] hover:text-white transition-colors"
                        >
                          <Camera className="h-4 w-4" />
                          <span>{copy.openCamera}</span>
                        </button>

                        <label className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-lg border border-[#DFD5C8] bg-white px-4 text-xs font-medium text-[#1C1917] hover:border-[#A67C52] transition-colors">
                          <ImagePlus className="h-4 w-4" />
                          <span>{copy.uploadPhoto}</span>
                          <input
                            type="file"
                            accept="image/*"
                            onChange={handleFileUpload}
                            className="hidden"
                          />
                        </label>
                      </div>

                      {cameraError && (
                        <p className="max-w-md text-xs text-[#8C6743]">
                          {copy.cameraUnavailable}
                        </p>
                      )}
                    </div>
                  )}
                </div>

                {/* Quick Summary of Selected Answers */}
                <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-[#57534E]">
                  <span>{tText(SKIN_TYPE_LABELS[answers.skinType], lang)}</span>
                  <span aria-hidden="true">·</span>
                  <span>
                    {answers.concerns
                      .map((cid) => {
                        const found = CONCERN_ITEMS.find((c) => c.id === cid);
                        return found ? tText(found.title, lang) : cid;
                      })
                      .join(' / ')}
                  </span>
                </div>
              </div>
            )}

            {apiError && (
              <div
                role="alert"
                className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-[#DC2626]/30 bg-[#FEF2F2] px-4 py-3 text-xs text-[#991B1B]"
              >
                <span>{apiError}</span>
                <button
                  type="button"
                  onClick={runAnalysis}
                  className="font-semibold underline"
                >
                  {copy.retryBtn}
                </button>
              </div>
            )}

            {/* Navigation Footer */}
            <div className="mt-8 flex items-center justify-between border-t border-[#E5DDD3] pt-5">
              {step > 1 ? (
                <button
                  type="button"
                  onClick={() => {
                    stopCamera();
                    setStep((s) => s - 1);
                  }}
                  className="inline-flex h-10 items-center gap-2 rounded-lg border border-[#DFD5C8] px-4 text-xs font-medium text-[#1C1917] hover:border-[#A67C52]"
                >
                  <PrevArrow className="h-4 w-4" />
                  <span>{copy.prev}</span>
                </button>
              ) : (
                <div />
              )}

              {step < 5 ? (
                <button
                  type="button"
                  onClick={() => setStep((s) => s + 1)}
                  className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#1C1917] px-5 text-xs font-medium text-[#FAF8F5] hover:bg-[#332E2B]"
                >
                  <span>{copy.next}</span>
                  <NextArrow className="h-4 w-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={runAnalysis}
                  className="inline-flex h-11 items-center gap-2 rounded-lg bg-[#A67C52] px-6 text-xs font-semibold text-white transition-colors hover:bg-[#8C6743]"
                >
                  <span>{copy.analyzeBtn}</span>
                  <NextArrow className="h-4 w-4" />
                </button>
              )}
            </div>
          </>
        )}
      </div>
    </section>
  );
};
