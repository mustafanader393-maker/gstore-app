import { Order, Product } from '../types';

export const HERO_IMAGE_PATH = '/src/assets/images/hero_gstore_editorial_1796072922486.jpg';

export const STUDIO_IMAGE_PRESETS = {
  hyaluronic: '/src/assets/images/product_hyaluronic_serum_1796072922401.jpg',
  velvetCream: '/src/assets/images/product_velvet_cream_1796072923211.jpg',
  radianceOil: '/src/assets/images/product_radiance_oil_1796072924296.jpg',
  satinTint: '/src/assets/images/product_satin_tint_1796072924806.jpg',
  ritualSet: '/src/assets/images/product_ritual_set_1796072924856.jpg',
};

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'gst-hyaluronic-serum',
    sku: 'GST-SRM-01',
    name: {
      ar: 'سيروم ندى النيل بالهيالورونيك النقي',
      en: 'Nile Dew Pure Hyaluronic Serum',
    },
    tagline: {
      ar: 'ترطيب عميق متعدد الطبقات بفيتامين B5',
      en: 'Multi-molecular deep hydration with Vitamin B5',
    },
    category: 'serums',
    skinTypes: ['dry', 'combination', 'sensitive', 'oily'],
    concerns: ['hydration', 'sensitive'],
    priceEgp: 1250,
    sizeLabel: { ar: '٣٠ مل / ٥٠ مل', en: '30ml / 50ml' },
    stock: 42,
    rating: 4.9,
    reviewCount: 184,
    isBestSeller: true,
    isNewArrival: false,
    primaryVisual: {
      type: 'image',
      src: STUDIO_IMAGE_PRESETS.hyaluronic,
      alt: {
        ar: 'سيروم ندى النيل بالهيالورونيك النقي',
        en: 'Nile Dew Pure Hyaluronic Serum frosted dropper bottle',
      },
    },
    gallery: [
      {
        type: 'image',
        src: STUDIO_IMAGE_PRESETS.hyaluronic,
        alt: { ar: 'سيروم ندى النيل بالهيالورونيك', en: 'Nile Dew Hyaluronic Serum studio view' },
      },
      {
        type: 'image',
        src: STUDIO_IMAGE_PRESETS.hyaluronic,
        zoom: true,
        alt: { ar: 'تفاصيل القوام والقطارة', en: 'Dropper & texture close-up' },
      },
      {
        type: 'botanical',
        title: { ar: 'مختبر النقاء · ٢٪ هيالورونيك', en: 'Purity Lab · 2% Hyaluronic Complex' },
        actives: ['Sodium Hyaluronate 2%', 'D-Panthenol B5', 'Damask Rose Hydrosol'],
        note: {
          ar: 'يمتص خلال ١٠ ثوانٍ دون أي ملمس دهني في الأجواء الحارة.',
          en: 'Absorbs in 10 seconds with zero tackiness in warm climates.',
        },
      },
    ],
    variants: [
      { id: 'v-30ml', label: { ar: '٣٠ مل — الحجم القياسي', en: '30ml — Standard' }, priceEgp: 1250 },
      { id: 'v-50ml', label: { ar: '٥٠ مل — حجم التوفير', en: '50ml — Atelier Size' }, priceEgp: 1790 },
    ],
    description: {
      ar: 'تركيبة مائية حريرية تجمع بين ٣ أوزان جزيئية من حمض الهيالورونيك لتغذية الطبقات السطحية والعميقة من البشرة. يمنح امتلاءً فورياً ونعومة مخملية تدوم طوال اليوم.',
      en: 'A featherlight water-silk serum combining three molecular weights of hyaluronic acid to replenish both surface and deeper epidermal hydration for lasting plumpness.',
    },
    keyIngredients: {
      ar: '٢٪ حمض الهيالورونيك متعدد الأوزان، ١.٥٪ بانثينول (فيتامين B5)، ماء الورد الدمشقي المقطر، مستخلص الشاي الأبيض.',
      en: '2% Multi-Molecular Hyaluronic Acid, 1.5% Panthenol (Pro-Vitamin B5), Organic Damask Rose Hydrosol, White Tea Extract.',
    },
    howToUse: {
      ar: 'توضع ٣ إلى ٤ قطرات صباحاً ومساءً على بشرة رطبة قليلاً بعد الغسول، ثم يُتبع بكريم الترطيب.',
      en: 'Press 3–4 drops onto slightly damp skin morning and evening after cleansing, followed by moisturizer.',
    },
    reviews: [
      {
        id: 'rev-1',
        author: 'نور الهدى م.',
        rating: 5,
        date: '2026-10-18',
        verifiedSkinType: 'combination',
        comment: {
          ar: 'خفيف جداً على البشرة في حر القاهرة ويعطي امتلاء ونضارة واضحة من أول أسبوع.',
          en: 'So weightless even in Cairo heat. Gives an immediate plump glow without stickiness.',
        },
      },
      {
        id: 'rev-2',
        author: 'Yasmine K.',
        rating: 5,
        date: '2026-11-02',
        verifiedSkinType: 'sensitive',
        comment: {
          ar: 'بشرتي حساسة جداً ولم يسبب أي تهيج، خالٍ من العطور القوية.',
          en: 'Zero irritation on my reactive skin and layers cleanly under sunscreen.',
        },
      },
    ],
  },
  {
    id: 'gst-velvet-cream',
    sku: 'GST-SKN-02',
    name: {
      ar: 'كريم الحاجز المخملي بالسيراميد',
      en: 'Velvet Ceramide Barrier Cream',
    },
    tagline: {
      ar: 'إصلاح حاجز البشرة وتهدئة الجفاف بتركيبة خفيفة',
      en: 'Whipped barrier restoration with triple ceramides',
    },
    category: 'skincare',
    skinTypes: ['dry', 'sensitive', 'combination'],
    concerns: ['hydration', 'anti-aging', 'sensitive'],
    priceEgp: 1480,
    sizeLabel: { ar: '٥٠ مل', en: '50ml' },
    stock: 28,
    rating: 4.8,
    reviewCount: 132,
    isBestSeller: true,
    isNewArrival: false,
    primaryVisual: {
      type: 'image',
      src: STUDIO_IMAGE_PRESETS.velvetCream,
      alt: {
        ar: 'كريم الحاجز المخملي بالسيراميد',
        en: 'Velvet Ceramide Barrier Cream ceramic jar',
      },
    },
    gallery: [
      {
        type: 'image',
        src: STUDIO_IMAGE_PRESETS.velvetCream,
        alt: { ar: 'كريم الحاجز المخملي', en: 'Velvet Ceramide Barrier Cream' },
      },
      {
        type: 'image',
        src: STUDIO_IMAGE_PRESETS.velvetCream,
        zoom: true,
        alt: { ar: 'قوام الكريم المخملي', en: 'Whipped cream texture detail' },
      },
      {
        type: 'botanical',
        title: { ar: 'تركيبة السيراميد الثلاثي', en: 'Triple Ceramide Matrix' },
        actives: ['Ceramide NP · AP · EOP', 'Squalane 5%', 'Centella Asiatica'],
        note: {
          ar: 'يعيد بناء الحاجز الواقي خلال ٤٨ ساعة ويحمي من الجفاف.',
          en: 'Clinically supports barrier recovery within 48 hours.',
        },
      },
    ],
    variants: [
      { id: 'v-50ml', label: { ar: '٥٠ مل — عبوة سيراميك', en: '50ml — Ceramic Jar' }, priceEgp: 1480 },
      { id: 'v-refill', label: { ar: '٥٠ مل — عبوة إعادة تعبئة', en: '50ml — Eco Refill Pod' }, priceEgp: 1290 },
    ],
    description: {
      ar: 'كريم مرطب غني بالسيراميد الثلاثي والسكوالين النباتي، يُهدئ الاحمرار ويعيد للبشرة مرونتها دون سد المسام.',
      en: 'A cushiony barrier cream enriched with bio-identical ceramides and plant squalane to calm redness and lock in moisture without heaviness.',
    },
    keyIngredients: {
      ar: 'سيراميد NP و AP و EOP، سكوالين الزيتون النقي ٥٪، مستخلص السنتيلا أسياتيكا، زبدة الشيا المكررة.',
      en: 'Ceramide NP/AP/EOP Complex, 5% Olive Squalane, Centella Asiatica Extract, Shea Butter Esters.',
    },
    howToUse: {
      ar: 'تُؤخذ كمية بحجم حبة اللوز وتُوزع بلطف على الوجه والرقبة كخطوة أخيرة صباحاً ومساءً.',
      en: 'Warm an almond-sized amount between fingertips and press gently onto face and neck morning and night.',
    },
    reviews: [
      {
        id: 'rev-3',
        author: 'مريم عادل',
        rating: 5,
        date: '2026-10-29',
        verifiedSkinType: 'dry',
        comment: {
          ar: 'أفضل كريم مرطب جربته للبشرة الجافة، ملمسه ناعم جداً والعبوة فخمة.',
          en: 'My dry skin drinks this up. Rich enough for winter yet breathable.',
        },
      },
    ],
  },
  {
    id: 'gst-radiance-oil',
    sku: 'GST-SRM-03',
    name: {
      ar: 'إكسير الإشراقة بالزعفران وثمر الورد',
      en: 'Saffron & Rosehip Radiance Elixir',
    },
    tagline: {
      ar: 'زيت ليلي نباتي لتوحيد اللون والإشراقة الذهبية',
      en: 'Cold-pressed botanical facial oil for luminous tone',
    },
    category: 'serums',
    skinTypes: ['dry', 'combination', 'all'],
    concerns: ['brightening', 'anti-aging'],
    priceEgp: 1690,
    sizeLabel: { ar: '٣٠ مل', en: '30ml' },
    stock: 19,
    rating: 4.9,
    reviewCount: 96,
    isBestSeller: false,
    isNewArrival: true,
    primaryVisual: {
      type: 'image',
      src: STUDIO_IMAGE_PRESETS.radianceOil,
      alt: {
        ar: 'إكسير الإشراقة بالزعفران وثمر الورد',
        en: 'Saffron & Rosehip Radiance Elixir amber bottle',
      },
    },
    gallery: [
      {
        type: 'image',
        src: STUDIO_IMAGE_PRESETS.radianceOil,
        alt: { ar: 'إكسير الإشراقة الذهبية', en: 'Saffron & Rosehip Radiance Elixir' },
      },
      {
        type: 'image',
        src: STUDIO_IMAGE_PRESETS.radianceOil,
        zoom: true,
        alt: { ar: 'زجاجة العنبر النقية', en: 'Amber glass pipette detail' },
      },
      {
        type: 'botanical',
        title: { ar: 'عصر بارد · ١٠٠٪ نباتي', en: 'Cold-Pressed · 100% Botanical' },
        actives: ['Saffron Stigma Infusion', 'Wild Rosehip Oil', 'Stabilized Vitamin C'],
        note: {
          ar: 'يحارب البهتان والبقع الداكنة أثناء تجدد البشرة الليلي.',
          en: 'Targets dullness and uneven tone during overnight cellular renewal.',
        },
      },
    ],
    variants: [
      { id: 'v-30ml', label: { ar: '٣٠ مل — زجاجة عنبرية', en: '30ml — Amber Glass' }, priceEgp: 1690 },
    ],
    description: {
      ar: 'مزيج مركّز من زيت ثمر الورد البري وخلاصة خيوط الزعفران وفيتامين C القابل للذوبان في الدهون، يمنح بشرتك إشراقة ناعمة ومظهراً مشدوداً.',
      en: 'A cold-pressed elixir of wild rosehip seed oil, saffron infusion, and oil-soluble Vitamin C ester to brighten uneven tone and nourish overnight.',
    },
    keyIngredients: {
      ar: 'زيت ثمر الورد العضوي، منقوع خيوط الزعفران، فيتامين C (THD Ascorbate)، زيت الجوجوبا الذهبي.',
      en: 'Organic Rosehip Seed Oil, Saffron Extract, THD Ascorbate (Vitamin C), Golden Jojoba Esters.',
    },
    howToUse: {
      ar: 'تُدلك ٣ قطرات ليلاً فوق الكريم المرطب أو بمفردها بحركات تصاعدية لطيفة.',
      en: 'Warm 3 drops in palms and press over moisturizer or damp skin every evening.',
    },
    reviews: [
      {
        id: 'rev-4',
        author: 'Laila Mansour',
        rating: 5,
        date: '2026-11-12',
        verifiedSkinType: 'combination',
        comment: {
          ar: 'أصحو صباحاً وبشرتي متوهجة ومرتاحة جداً بدون أي لمعان زائد.',
          en: 'I wake up with genuinely rested, glowing skin—never clogs pores.',
        },
      },
    ],
  },
  {
    id: 'gst-satin-tint',
    sku: 'GST-MKP-04',
    name: {
      ar: 'تنت الشفاه والخدود الحريري',
      en: 'Silk Cloud Lip & Cheek Tint',
    },
    tagline: {
      ar: 'لون طبيعي قابل للبناء بلمسة مرطبة تدوم ٨ ساعات',
      en: 'Buildable cashmere color infused with jojoba & peptides',
    },
    category: 'makeup',
    skinTypes: ['all', 'dry', 'combination', 'sensitive'],
    concerns: ['hydration', 'brightening'],
    priceEgp: 890,
    sizeLabel: { ar: '٤.٥ جم', en: '4.5g' },
    stock: 54,
    rating: 4.9,
    reviewCount: 218,
    isBestSeller: true,
    isNewArrival: true,
    primaryVisual: {
      type: 'image',
      src: STUDIO_IMAGE_PRESETS.satinTint,
      alt: {
        ar: 'تنت الشفاه والخدود الحريري',
        en: 'Silk Cloud Lip & Cheek Tint champagne tube',
      },
    },
    gallery: [
      {
        type: 'image',
        src: STUDIO_IMAGE_PRESETS.satinTint,
        alt: { ar: 'تنت الشفاه والخدود الحريري', en: 'Silk Cloud Lip & Cheek Tint' },
      },
      {
        type: 'image',
        src: STUDIO_IMAGE_PRESETS.satinTint,
        zoom: true,
        alt: { ar: 'درجة روز وود الكريمية', en: 'Creamy satin pigment swatch' },
      },
      {
        type: 'botanical',
        title: { ar: 'مكياج معزز بالعناية', en: 'Skincare-Infused Pigment' },
        actives: ['Tripeptide-1', 'Jojoba Wax', 'Vitamin E Tocopherol'],
        note: {
          ar: 'يندمج بأطراف الأصابع بسلاسة ويغذي الشفاه دون تشقق.',
          en: 'Blends effortlessly with fingertips while conditioning lips all day.',
        },
      },
    ],
    variants: [
      {
        id: 'shade-rose',
        label: { ar: 'روز الصحراء (Desert Rose)', en: 'Desert Rose' },
        priceEgp: 890,
        swatchHex: '#B57B74',
      },
      {
        id: 'shade-fig',
        label: { ar: 'تين دافئ (Warm Fig)', en: 'Warm Fig' },
        priceEgp: 890,
        swatchHex: '#945652',
      },
      {
        id: 'shade-peach',
        label: { ar: 'خوخ ناعم (Bare Peach)', en: 'Bare Peach' },
        priceEgp: 890,
        swatchHex: '#D19A82',
      },
    ],
    description: {
      ar: 'مستحضر ثنائي الاستخدام للشفاه والخدود بقوام كريمي يتحول إلى لمسة ساتان ناعمة. غني بالببتيدات وزيت الجوجوبا ليمنح تورداً صحياً طبيعياً.',
      en: 'A dual-purpose lip and cheek tint with a weightless cashmere finish. Enriched with conditioning peptides and jojoba for a natural second-skin flush.',
    },
    keyIngredients: {
      ar: 'ببتيدات مرطبة، شمع الجوجوبا الطبيعي، فيتامين E، أصباغ معدنية نقية.',
      en: 'Conditioning Tripeptide, Natural Jojoba Wax, Vitamin E, Clean Mineral Pigments.',
    },
    howToUse: {
      ar: 'تُربت نقطة صغيرة على الوجنتين أو الشفاه وتُدمج بأطراف الأصابع أو الفرشاة.',
      en: 'Dab gently onto cheeks or lips and blend seamlessly with clean fingertips.',
    },
    reviews: [
      {
        id: 'rev-5',
        author: 'هنا شريف',
        rating: 5,
        date: '2026-11-14',
        verifiedSkinType: 'combination',
        comment: {
          ar: 'درجة Desert Rose مثالية للاستخدام اليومي، ما بتخططش في الشفايف أبداً.',
          en: 'Desert Rose is the most flattering everyday shade. Zero dryness!',
        },
      },
    ],
  },
  {
    id: 'gst-cairo-ritual-set',
    sku: 'GST-SET-05',
    name: {
      ar: 'مجموعة طقوس إشراقة القاهرة المتكاملة',
      en: 'The Cairo Glow Ritual Set',
    },
    tagline: {
      ar: 'روتين ٣ خطوات متكامل: غسول، رذاذ إشراقة، وسيروم ليلي',
      en: '3-step complete routine: Cleanser, Mist & Illuminating Serum',
    },
    category: 'sets',
    skinTypes: ['all', 'dry', 'combination', 'sensitive'],
    concerns: ['hydration', 'brightening', 'anti-aging'],
    priceEgp: 3200,
    compareAtEgp: 3750,
    sizeLabel: { ar: '٣ منتجات كاملة + صندوق هدايا', en: '3 Full-Size + Linen Gift Box' },
    stock: 15,
    rating: 5.0,
    reviewCount: 74,
    isBestSeller: true,
    isNewArrival: false,
    primaryVisual: {
      type: 'image',
      src: STUDIO_IMAGE_PRESETS.ritualSet,
      alt: {
        ar: 'مجموعة طقوس إشراقة القاهرة المتكاملة',
        en: 'The Cairo Glow Ritual Set linen box and bottles',
      },
    },
    gallery: [
      {
        type: 'image',
        src: STUDIO_IMAGE_PRESETS.ritualSet,
        alt: { ar: 'مجموعة الهدايا الفاخرة', en: 'The Cairo Glow Ritual Set' },
      },
      {
        type: 'image',
        src: STUDIO_IMAGE_PRESETS.ritualSet,
        zoom: true,
        alt: { ar: 'تفاصيل الزجاجات الفاخرة', en: 'Set bottles close-up' },
      },
      {
        type: 'botanical',
        title: { ar: 'هدية متكاملة · توفير ١٥٪', en: 'Curated Ritual · Save 15%' },
        actives: ['Nourishing Cleanser 200ml', 'Radiance Mist 100ml', 'Illuminating Serum 30ml'],
        note: {
          ar: 'تأتي في صندوق كتان أنيق مع شريط ساتان وبطاقة إهداء.',
          en: 'Presented in a keepsake linen gift box with satin ribbon.',
        },
      },
    ],
    variants: [
      { id: 'set-std', label: { ar: 'المجموعة الكاملة (٣ قطع)', en: 'Complete 3-Piece Set' }, priceEgp: 3200 },
    ],
    description: {
      ar: 'مجموعة متكاملة تجمع أساسيات العناية اليومية في صندوق كتان فاخر: غسول مغذي ٢٠٠ مل، رذاذ الإشراقة ١٠٠ مل، وسيروم التفتيح ٣٠ مل. مثالية كهدية راقية أو لبداية روتين متكامل.',
      en: 'Our signature three-step curation housed in a woven linen keepsake box: Nourishing Cleanser (200ml), Radiance Mist (100ml), and Illuminating Serum (30ml).',
    },
    keyIngredients: {
      ar: 'النياسيناميد، ماء زهر البرتقال، حمض الهيالورونيك، مستخلص العرقسوس، الشوفان المهدئ.',
      en: 'Niacinamide, Neroli Blossom Water, Hyaluronic Acid, Licorice Root Extract, Colloidal Oat.',
    },
    howToUse: {
      ar: '١) نظفي البشرة بالغسول ٢) رشي رذاذ الإشراقة ٣) طبقي ٣ قطرات من السيروم.',
      en: '1) Cleanse gently 2) Mist with Radiance Mist 3) Press 3 drops of Illuminating Serum.',
    },
    reviews: [
      {
        id: 'rev-6',
        author: 'Dina El-Sayed',
        rating: 5,
        date: '2026-11-19',
        verifiedSkinType: 'dry',
        comment: {
          ar: 'اشتريتها هدية لأختي والتغليف كان مبهر جداً كأنه من بوتيك عالمي.',
          en: 'Bought as a bridal gift—the linen packaging and scent are extraordinary.',
        },
      },
    ],
  },
  {
    id: 'gst-niacinamide-drops',
    sku: 'GST-SRM-06',
    name: {
      ar: 'قطرات النياسيناميد ١٠٪ والزنك المنقية',
      en: 'Clarifying Niacinamide 10% + Zinc Drops',
    },
    tagline: {
      ar: 'تقليل مظهر المسام وتوازن الزيوت للبشرة المختلطة والدهنية',
      en: 'Pore-refining clarity & sebum balance without dryness',
    },
    category: 'serums',
    skinTypes: ['oily', 'combination'],
    concerns: ['acne', 'brightening'],
    priceEgp: 980,
    sizeLabel: { ar: '٣٠ مل', en: '30ml' },
    stock: 36,
    rating: 4.8,
    reviewCount: 112,
    isBestSeller: false,
    isNewArrival: true,
    primaryVisual: {
      type: 'studio',
      variant: 'clarifying-drops',
      alt: {
        ar: 'قطرات النياسيناميد ١٠٪ والزنك',
        en: 'Clarifying Niacinamide 10% + Zinc Drops bottle',
      },
    },
    gallery: [
      {
        type: 'studio',
        variant: 'clarifying-drops',
        alt: { ar: 'قطرات النياسيناميد المنقية', en: 'Clarifying Niacinamide Bottle' },
      },
      {
        type: 'botanical',
        title: { ar: 'نقاء متوازن · ١٠٪ نياسيناميد', en: 'Balanced Clarity · 10% B3' },
        actives: ['Niacinamide 10%', 'Zinc PCA 1%', 'Willow Bark Extract'],
        note: {
          ar: 'يهدئ الحبوب النشطة ويقلل اللمعان خلال ١٤ يوماً.',
          en: 'Visibly calms blemishes and refines T-zone shine in 14 days.',
        },
      },
    ],
    variants: [
      { id: 'v-30ml', label: { ar: '٣٠ مل — زجاج مصنفر', en: '30ml — Frosted Glass' }, priceEgp: 980 },
    ],
    description: {
      ar: 'سيروم متوازن بتركيز ١٠٪ من فيتامين B3 والزنك PCA لتقليل مظهر المسام الواسعة، تهدئة الحبوب، وتوحيد ملمس البشرة دون تجفيفها.',
      en: 'A clinical-grade 10% Vitamin B3 and 1% Zinc PCA serum designed to decongest pores, balance excess sebum, and fade post-blemish marks gently.',
    },
    keyIngredients: {
      ar: '١٠٪ نياسيناميد نقي، ١٪ زنك PCA، مستخلص لحاء الصفصاف الأبيض، ألانتوين مهدئ.',
      en: '10% Pure Niacinamide, 1% Zinc PCA, White Willow Bark Extract, Soothing Allantoin.',
    },
    howToUse: {
      ar: 'توضع ٣ قطرات على المناطق المعرضة للمعان أو كامل الوجه قبل المرطب.',
      en: 'Apply 3 drops across the face or T-zone morning and evening prior to moisturizer.',
    },
    reviews: [
      {
        id: 'rev-7',
        author: 'سارة طارق',
        rating: 5,
        date: '2026-11-08',
        verifiedSkinType: 'oily',
        comment: {
          ar: 'قلل لمعان منطقة الـ T-Zone بشكل ملحوظ بدون ما يقشر بشرتي.',
          en: 'Tamed my T-zone shine within two weeks with zero flaking.',
        },
      },
    ],
  },
  {
    id: 'gst-milk-cleanser',
    sku: 'GST-SKN-07',
    name: {
      ar: 'غسول الحليب النباتي بالبابونج والشوفان',
      en: 'Chamomile Botanical Milk Cleanser',
    },
    tagline: {
      ar: 'تنظيف لطيف يذيب المكياج ويحافظ على رطوبة البشرة',
      en: 'pH-balanced soothing cleanse for reactive & dry skin',
    },
    category: 'skincare',
    skinTypes: ['sensitive', 'dry', 'combination'],
    concerns: ['sensitive', 'hydration'],
    priceEgp: 760,
    sizeLabel: { ar: '١٥٠ مل', en: '150ml' },
    stock: 48,
    rating: 4.9,
    reviewCount: 89,
    isBestSeller: false,
    isNewArrival: false,
    primaryVisual: {
      type: 'studio',
      variant: 'milk-cleanser',
      alt: {
        ar: 'غسول الحليب النباتي بالبابونج',
        en: 'Chamomile Botanical Milk Cleanser pump bottle',
      },
    },
    gallery: [
      {
        type: 'studio',
        variant: 'milk-cleanser',
        alt: { ar: 'غسول الحليب النباتي بالبابونج', en: 'Chamomile Milk Cleanser' },
      },
      {
        type: 'botanical',
        title: { ar: 'درجة حموضة متوازنة pH 5.5', en: 'pH 5.5 Barrier-Safe Cleanse' },
        actives: ['Roman Chamomile', 'Colloidal Oat Milk', 'Glycerin'],
        note: {
          ar: 'خالي من السلفات والصابون؛ لا يسبب أي شد بعد الشطف.',
          en: 'Sulfate-free and soap-free; leaves skin supple after rinsing.',
        },
      },
    ],
    variants: [
      { id: 'v-150ml', label: { ar: '١٥٠ مل — عبوة بمضخة', en: '150ml — Pump Bottle' }, priceEgp: 760 },
    ],
    description: {
      ar: 'غسول حليبي فائق النعومة بخلاصة البابونج الروماني وحليب الشوفان، يزيل الشوائب والمكياج الخفيف دون الإخلال بحاجز البشرة الطبيعي.',
      en: 'A silky, non-foaming milk cleanser infused with Roman chamomile and colloidal oat to dissolve daily impurities while leaving the skin barrier calm and cushioned.',
    },
    keyIngredients: {
      ar: 'مستخلص البابونج الروماني، حليب الشوفان المهدئ، جلسرين نباتي، بيسابولول.',
      en: 'Roman Chamomile Extract, Colloidal Oat Milk, Plant Glycerin, Natural Bisabolol.',
    },
    howToUse: {
      ar: 'يُدلك بلطف على بشرة مبللة أو جافة بحركات دائرية ثم يُشطف بماء فاتر.',
      en: 'Massage 1–2 pumps onto damp or dry skin in gentle circles, then rinse with lukewarm water.',
    },
    reviews: [
      {
        id: 'rev-8',
        author: 'Nadine H.',
        rating: 5,
        date: '2026-10-25',
        verifiedSkinType: 'sensitive',
        comment: {
          ar: 'ناعم كالحرير ولا يترك أي إحساس بالجفاف بعد الغسل.',
          en: 'So gentle on rosacea-prone skin. Zero tightness after rinsing.',
        },
      },
    ],
  },
  {
    id: 'gst-mineral-veil',
    sku: 'GST-MKP-08',
    name: {
      ar: 'حجاب البشرة المعدني المضيء SPF 30',
      en: 'Luminous Mineral Skin Veil SPF 30',
    },
    tagline: {
      ar: 'تغطية شفافة موحدة للون البشرة مع حماية معدنية من الشمس',
      en: 'Breathable sheer tint with non-nano zinc protection',
    },
    category: 'makeup',
    skinTypes: ['all', 'oily', 'sensitive', 'combination'],
    concerns: ['brightening', 'sensitive', 'anti-aging'],
    priceEgp: 1350,
    sizeLabel: { ar: '٤٠ مل', en: '40ml' },
    stock: 25,
    rating: 4.8,
    reviewCount: 64,
    isBestSeller: false,
    isNewArrival: true,
    primaryVisual: {
      type: 'studio',
      variant: 'mineral-veil',
      shadeHex: '#DFC5AD',
      alt: {
        ar: 'حجاب البشرة المعدني المضيء',
        en: 'Luminous Mineral Skin Veil SPF 30',
      },
    },
    gallery: [
      {
        type: 'studio',
        variant: 'mineral-veil',
        shadeHex: '#DFC5AD',
        alt: { ar: 'حجاب البشرة المعدني', en: 'Luminous Mineral Skin Veil' },
      },
      {
        type: 'botanical',
        title: { ar: 'حماية معدنية بدون أثر أبيض', en: 'Zero-Cast Mineral SPF 30' },
        actives: ['Non-Nano Zinc Oxide', 'Niacinamide 2%', 'Squalane'],
        note: {
          ar: 'يتأقلم بسلاسة مع درجات البشرة المصرية والشرق أوسطية.',
          en: 'Flexible pigments tailored to Middle Eastern & Mediterranean undertones.',
        },
      },
    ],
    variants: [
      {
        id: 'shade-ivory',
        label: { ar: 'رمال عاجية (Ivory Sand)', en: 'Ivory Sand' },
        priceEgp: 1350,
        swatchHex: '#E8D3BF',
      },
      {
        id: 'shade-honey',
        label: { ar: 'بيج عسلي (Honey Beige)', en: 'Honey Beige' },
        priceEgp: 1350,
        swatchHex: '#D5B08C',
      },
      {
        id: 'shade-amber',
        label: { ar: 'عنبر دافئ (Warm Amber)', en: 'Warm Amber' },
        priceEgp: 1350,
        swatchHex: '#B68A65',
      },
    ],
    description: {
      ar: 'مرطب ملون خفيف الوزن يوفر حماية معدنية واسعة الطيف SPF 30، يوحد لون البشرة ويخفي الاحمرار بلمسة صحية طبيعية بدون تكتل.',
      en: 'A breathable tinted serum-veil delivering broad-spectrum mineral SPF 30. Blurs redness and evens tone with a natural skin-like satin glow.',
    },
    keyIngredients: {
      ar: 'أكسيد الزنك غير النانوي ١٥٪، نياسيناميد ٢٪، سكوالين خفيف، فيتامين E.',
      en: '15% Non-Nano Zinc Oxide, 2% Niacinamide, Weightless Squalane, Vitamin E.',
    },
    howToUse: {
      ar: 'تُرج العبوة جيداً ويُوزع بالتساوي على الوجه والرقبة قبل التعرض للشمس بـ ١٥ دقيقة.',
      en: 'Shake well and blend evenly over moisturized skin 15 minutes before sun exposure.',
    },
    reviews: [
      {
        id: 'rev-9',
        author: 'ريم مصطفى',
        rating: 5,
        date: '2026-11-21',
        verifiedSkinType: 'combination',
        comment: {
          ar: 'بديل ممتاز لكريم الأساس الثقيل في الصباح، درجة Honey Beige طبيعية جداً.',
          en: 'Replaced my daily foundation completely. Honey Beige melts right in.',
        },
      },
    ],
  },
];

export const INITIAL_ORDERS: Order[] = [
  {
    id: 'GST-1042',
    createdAt: '2026-11-26T14:20:00Z',
    status: 'out_for_delivery',
    paymentMethod: 'cod',
    customer: {
      fullName: 'مريم طارق عبد الله',
      countryCode: '+20',
      phone: '01012345678',
      altPhone: '01223456789',
      governorate: 'cairo',
      streetAddress: '٢٢ شارع المعز، الزمالك، الدور الثالث، شقة ٦',
      notes: 'الاتصال قبل الوصول بنصف ساعة',
    },
    items: [
      {
        productId: 'gst-hyaluronic-serum',
        variantId: 'v-30ml',
        name: INITIAL_PRODUCTS[0].name,
        variantLabel: INITIAL_PRODUCTS[0].variants[0].label,
        priceEgp: 1250,
        quantity: 1,
        visual: INITIAL_PRODUCTS[0].primaryVisual,
      },
      {
        productId: 'gst-satin-tint',
        variantId: 'shade-rose',
        name: INITIAL_PRODUCTS[3].name,
        variantLabel: INITIAL_PRODUCTS[3].variants[0].label,
        priceEgp: 890,
        quantity: 1,
        visual: INITIAL_PRODUCTS[3].primaryVisual,
      },
    ],
    subtotalEgp: 2140,
    discountEgp: 0,
    shippingEgp: 0,
    totalEgp: 2140,
  },
  {
    id: 'GST-1046',
    createdAt: '2026-11-28T09:45:00Z',
    status: 'preparing',
    paymentMethod: 'card',
    customer: {
      fullName: 'Yara Hassan Mansour',
      countryCode: '+20',
      phone: '01198765432',
      governorate: 'alexandria',
      streetAddress: '45 Corniche Road, Kafr Abdo, Building 9, Floor 5, Apt 12',
    },
    items: [
      {
        productId: 'gst-cairo-ritual-set',
        variantId: 'set-std',
        name: INITIAL_PRODUCTS[4].name,
        variantLabel: INITIAL_PRODUCTS[4].variants[0].label,
        priceEgp: 3200,
        quantity: 1,
        visual: INITIAL_PRODUCTS[4].primaryVisual,
      },
    ],
    subtotalEgp: 3200,
    discountEgp: 320,
    shippingEgp: 0,
    totalEgp: 2880,
    promoCode: 'GSTORE10',
  },
  {
    id: 'GST-1048',
    createdAt: '2026-11-29T16:10:00Z',
    status: 'confirmed',
    paymentMethod: 'cod',
    customer: {
      fullName: 'فرح محمود الشناوي',
      countryCode: '+20',
      phone: '01555443322',
      governorate: 'giza',
      streetAddress: '٨ شارع جامعة الدول العربية، المهندسين، بجوار صيدلية سيف',
    },
    items: [
      {
        productId: 'gst-velvet-cream',
        variantId: 'v-50ml',
        name: INITIAL_PRODUCTS[1].name,
        variantLabel: INITIAL_PRODUCTS[1].variants[0].label,
        priceEgp: 1480,
        quantity: 1,
        visual: INITIAL_PRODUCTS[1].primaryVisual,
      },
    ],
    subtotalEgp: 1480,
    discountEgp: 0,
    shippingEgp: 75,
    totalEgp: 1555,
  },
  {
    id: 'GST-1049',
    createdAt: '2026-11-23T11:00:00Z',
    status: 'delivered',
    paymentMethod: 'card',
    customer: {
      fullName: 'ليلى كريم فؤاد',
      countryCode: '+20',
      phone: '01099887766',
      governorate: 'mansoura',
      streetAddress: 'شارع الجمهورية، أمام بوابة الجامعة، برج النخيل، الدور السابع',
    },
    items: [
      {
        productId: 'gst-radiance-oil',
        variantId: 'v-30ml',
        name: INITIAL_PRODUCTS[2].name,
        variantLabel: INITIAL_PRODUCTS[2].variants[0].label,
        priceEgp: 1690,
        quantity: 1,
        visual: INITIAL_PRODUCTS[2].primaryVisual,
      },
    ],
    subtotalEgp: 1690,
    discountEgp: 0,
    shippingEgp: 0,
    totalEgp: 1690,
  },
];
