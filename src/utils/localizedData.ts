import {
  ExportCommodity,
  ExportWorkflowStep,
  BuyerTestimonial,
  GalleryItem,
  ServiceItem,
  BlogPost,
  ProductCategory,
  StrategicPartner
} from '../types';
import { formatLocalizedDate } from '../i18n/config';
import { SupportedLanguage } from '../i18n/translations';
import { getCategoryLabel } from '../i18n/categoryLabels';

export function getLocalizedProductCategory(cat: ProductCategory, lang: string): ProductCategory {
  const safeLang = (lang || 'en') as SupportedLanguage;
  const fallbackMapped = getCategoryLabel('product', cat.name, safeLang);
  const hasExplicitMapped =
    fallbackMapped && fallbackMapped.trim().toLowerCase() !== cat.name.trim().toLowerCase();

  let localizedName = cat.name;
  let localizedDescription = cat.description || '';

  if (safeLang === 'id') {
    localizedName = cat.name;
    localizedDescription = cat.description || cat.descriptionEn || '';
  } else if (safeLang === 'ar') {
    localizedName = cat.nameAr || (hasExplicitMapped ? fallbackMapped : '') || cat.nameEn || cat.name;
    localizedDescription = cat.descriptionAr || cat.descriptionEn || cat.description || '';
  } else if (safeLang === 'en') {
    localizedName = cat.nameEn || (hasExplicitMapped ? fallbackMapped : '') || cat.name;
    localizedDescription = cat.descriptionEn || cat.description || '';
  } else {
    localizedName = (hasExplicitMapped ? fallbackMapped : '') || cat.nameEn || cat.name;
    localizedDescription = cat.descriptionEn || cat.description || '';
  }

  return {
    ...cat,
    name: localizedName,
    description: localizedDescription
  };
}

export function getLocalizedCommodity(c: ExportCommodity, lang: string): ExportCommodity {
  const isId = lang === 'id';
  const isAr = lang === 'ar';
  const isZh = lang === 'zh';
  const spec = c.specification || {};

  let name = c.name;
  let origin = c.origin || 'Indonesia';
  let description = c.description || '';
  let supplyCapacity = c.supplyCapacity;
  let grade = spec.grade;
  let packaging = spec.packaging || c.packaging;
  let colorTexture = spec.colorTexture;
  let moq = spec.moq;
  let shelfLife = spec.shelfLife;

  if (isId) {
    name = c.indonesianName || c.name;
    return {
      ...c,
      name,
      origin,
      description,
      supplyCapacity,
      specification: {
        ...spec,
        grade,
        packaging,
        colorTexture,
        moq,
        shelfLife
      }
    };
  }

  if (isAr) {
    // Legacy fallbacks for seed records when Supabase columns lack Arabic overrides
    switch (c.id) {
      case 'exp-jambal-roti':
        name = c.nameAr || 'سمك الثريدفين المملح الفاخر (جامبال روتي)';
        origin = c.originAr || 'بانغانداران وسيلاكاب، جاوة الغربية، إندونيسيا';
        description = c.descriptionAr || 'سمك جامبال روتي المملح من الدرجة الأولى من مياه بانغانداران وسيلاكاب. لحم سميك وطري مع تمليح طبيعي بملح البحر النقي وخالٍ 100% من الفورمالين.';
        supplyCapacity = c.supplyCapacityAr || '25 طن متري / شهرياً';
        grade = spec.gradeAr || 'درجة أولى ممتازة للتصدير (فيليه سميك)';
        packaging = spec.packagingAr || 'تغليف مفرغ غذائي 500 جم، 1 كجم، 5 كجم / كرتون تصدير 10 كجم';
        moq = moq || '500 كجم (شحن جزئي LCL) / حاوية كاملة 1 FCL';
        shelfLife = shelfLife || '12 شهراً في مكان جاف وبارد';
        colorTexture = spec.colorTextureAr || 'أبيض كريمي ناصع، ملمس متماسك، رائحة بحرية زكية';
        break;
      case 'exp-cumi-sero':
        name = c.nameAr || 'حبار كاليماري طبيعي مجفف بالشمس (سيرو)';
        origin = c.originAr || 'موانئ بحر جاوة وسوندا، إندونيسيا';
        description = c.descriptionAr || 'حبار بحري طازج يتم صيده وتجفيفه في نفس اليوم تحت أشعة الشمس الساحلية. نكهة بحرية سكرية طبيعية دون إفراط في الملوحة، ومثالي للمطاعم والتوزيع.';
        supplyCapacity = c.supplyCapacityAr || '40 طن متري / شهرياً';
        grade = spec.gradeAr || 'درجة أولى ممتازة A (طول 12 - 18 سم)';
        packaging = spec.packagingAr || 'أكياس مفرغة 1 كجم + كرتون مقوى 10 كجم';
        moq = moq || '500 كجم LCL / حاوية 20 قدماً كاملة';
        shelfLife = shelfLife || '18 شهراً في بيئة محكمة الإغلاق';
        colorTexture = spec.colorTextureAr || 'شفاف مائل للبني الفاتح، خالي من أي مسحوق أبيض كيميائي';
        break;
      case 'exp-fish-maw':
        name = c.nameAr || 'حويصلات الأسماك الفاخرة المجففة (فيش ماو كروكر وقاروص)';
        origin = c.originAr || 'ميراوكي (بابوا) وبونتياناك (كاليمنتان)، إندونيسيا';
        description = c.descriptionAr || 'حويصلات سباحة غنية بالكولاجين النقي يتم فرزها يدوياً قطعة قطعة بعناية فائقة لتلبية متطلبات الفنادق الفاخرة ومطاعم الشرق الأقصى والعلاجات التقليدية.';
        supplyCapacity = c.supplyCapacityAr || '5 أطنان متري / شهرياً';
        grade = spec.gradeAr || 'درجة إمبريالية أولى (جدار سميك، لون عنبري، كولاجين عميق)';
        packaging = spec.packagingAr || 'صناديق خشبية فاخرة 1 كجم / كراتين شحن جوي 10 كجم';
        moq = moq || '25 كجم عبر الشحن الجوي السريع / 100 كجم شحن مجمع';
        shelfLife = shelfLife || '5 سنوات (تزداد قيمتها مع مرور الوقت)';
        colorTexture = spec.colorTextureAr || 'أصفر ذهبي ناصع، خالي من بقع الدم، سميك جداً';
        break;
      case 'exp-teripang':
        name = c.nameAr || 'خيار البحر المجفف الطبيعي (تيريبانغ باوت وساندفيش)';
        origin = c.originAr || 'جزر آرو (مالوكو) وكوبانغ، إندونيسيا';
        description = c.descriptionAr || 'خيار البحر البري المجموع يدوياً من أعماق الشعاب المرجانية النقية. مسلوق ومجفف باحترافية مع نسبة تمدد فائقة تزيد عن 6 أضعاف عند إعادة الترطيب.';
        supplyCapacity = c.supplyCapacityAr || '8 أطنان متري / شهرياً';
        grade = spec.gradeAr || 'سوبر درجة أولى (20-30 حبة/كجم و 40-50 حبة/كجم)';
        packaging = spec.packagingAr || 'تعبئة مفرغة 1 كجم + كرتون رئيسي 20 كجم';
        moq = moq || '50 كجم عبر الشحن الجوي / 500 كجم بحري';
        shelfLife = shelfLife || '36 شهراً في عبوة محكمة الإغلاق';
        colorTexture = spec.colorTextureAr || 'أسود رمادي نظيف، شكل متناسق وخالٍ من الشقوق';
        break;
      case 'exp-teri-asin':
        name = c.nameAr || 'أنشوجة بيضاء مجففة سوبر (تيري ناسي وميدان)';
        origin = c.originAr || 'بيلاوان (سومطرة الشمالية) وتوبان، إندونيسيا';
        description = c.descriptionAr || 'أنشوجة بيضاء فاخرة مجففة بتقنية القباب الشمسية الحديثة. لون عاجي طبيعي دون مبيضات، ونكهة مقرمشة خفيفة الملوحة ومفضلة في الأسواق الآسيوية وسلاسل الهايبرماركت.';
        supplyCapacity = c.supplyCapacityAr || '80 طن متري / شهرياً';
        grade = spec.gradeAr || 'سوبر AAA (طول 1.5 - 2.5 سم، حبات كاملة وبيضاء)';
        packaging = spec.packagingAr || 'أكياس فاكيوم 100غ/250غ/500غ / كرتون تصدير 10 كجم';
        moq = moq || '500 كجم LCL / حاوية 20 قدماً كاملة (12 طناً)';
        shelfLife = shelfLife || '12 شهراً في بيئة جافة / 24 شهراً في التبريد';
        colorTexture = spec.colorTextureAr || 'أبيض عاجي طبيعي، مقرمش، خالٍ من الفورمالين والمبيضات';
        break;
      case 'exp-udang-ebi':
        name = c.nameAr || 'روبيان بحري أحمر مجفف طبيعي (إيبي ممتاز)';
        origin = c.originAr || 'باغان سيابي-آبي (رياو) وتاراكان (كاليمنتان الشمالية)';
        description = c.descriptionAr || 'جمبري مجفف درجة أولى من صيد المياه الساحلية الضحلة، بمذاق حلو ونقي وطبيعي خالٍ من الملونات الاصطناعية ومحسنات الطعم.';
        supplyCapacity = c.supplyCapacityAr || '50 طن متري / شهرياً';
        grade = spec.gradeAr || 'سوبر درجة A (لون برتقالي محمر طبيعي، مقشر ونظيف)';
        packaging = spec.packagingAr || 'أكياس بولي إيثيلين غذائي 5 كجم + كرتون رئيسي 20 كجم';
        moq = moq || '1000 كجم LCL / حاوية 20 قدماً (15 طناً)';
        shelfLife = shelfLife || '12 شهراً في مكان بارد وجاف';
        colorTexture = spec.colorTextureAr || 'برتقالي مائل للحمرة، رائحة ذكية، خالٍ تماماً من الملونات';
        break;
      case 'exp-tenggiri-kering':
        name = c.nameAr || 'فيليه سمك الكنعد والماكريل الأسباني المملح المجفف';
        origin = c.originAr || 'بحر جاوة ومضيق سوندا، إندونيسيا';
        description = c.descriptionAr || 'شرائح فيليه سمك التنجيري (الكنعد) المملحة بأجود ملح بحري نقي. لحم متماسك ورائحة زكية، مناسب للفنادق والمطاعم.';
        supplyCapacity = c.supplyCapacityAr || '35 طن متري / شهرياً';
        grade = spec.gradeAr || 'درجة A فيليه سميك (منظف بدون حسك رئيسي وبدون قشور)';
        packaging = spec.packagingAr || 'تغليف فردي بالانكماش الحراري + كرتون رئيسي 10 كجم';
        moq = moq || '1000 كجم / حاوية 20 قدماً (14 طناً)';
        shelfLife = shelfLife || '10 أشهر في مكان جاف ومضبوط الحرارة';
        colorTexture = spec.colorTextureAr || 'لحم أبيض ناصع، متماسك وغير متفتت، خالٍ من الفورمالين';
        break;
      case 'exp-ikan-gabus':
        name = c.nameAr || 'فيليه سمك رأس الأفعى النهري المجفف (غابوس)';
        origin = c.originAr || 'بالمبانغ وبانجارماسين وبحيرة توبا، إندونيسيا';
        description = c.descriptionAr || 'سمك رأس الأفعى النهري الغني بالبروتين والألبومين الصحي، مقطوع بنمط الفراشة ومجفف بعناية فائقة. رائج ومطلوب في قطاع التغذية العلاجية والمأكولات التقليدية.';
        supplyCapacity = c.supplyCapacityAr || '30 طن متري / شهرياً';
        grade = spec.gradeAr || 'درجة A فراشة مفتوحة (بدون رأس وعظام شوكية)';
        packaging = spec.packagingAr || 'أكياس مفرغة 250غ/500غ + كرتون رئيسي 15 كجم';
        moq = moq || '500 كجم LCL / حاوية 10 أطنان كاملة';
        shelfLife = shelfLife || '12 شهراً في بيئة تخزين جافة';
        colorTexture = spec.colorTextureAr || 'بني فاتح طبيعي، مجفف ومقرمش، غني بالألبومين';
        break;
      default:
        name = c.nameAr || c.name;
        origin = c.originAr || c.originEn || c.origin || 'Indonesia';
        description = c.descriptionAr || c.descriptionEn || c.description || '';
        supplyCapacity = c.supplyCapacityAr || c.supplyCapacityEn || c.supplyCapacity;
        grade = spec.gradeAr || spec.gradeEn || spec.grade;
        packaging = spec.packagingAr || spec.packagingEn || spec.packaging || c.packaging;
        colorTexture = spec.colorTextureAr || spec.colorTextureEn || spec.colorTexture;
        break;
    }
  } else {
    // English & International locales (en, zh, ja, ko, es, fr, de, vi, ru)
    // Prefer verified Supabase multilingual columns (nameZh for zh, *En for English/global fallback)
    switch (c.id) {
      case 'exp-jambal-roti':
        name = (isZh && c.nameZh) ? c.nameZh : (c.name || 'Salted Threadfin Fillet (Jambal Roti Super Export)');
        origin = c.originEn || origin || 'Pangandaran & Cilacap, West Java, Indonesia';
        description = c.descriptionEn || description || 'Imperial grade salted threadfin fish sustainably harvested from the pristine waters of West Java. Firm texture, naturally cured with pure sea salt, 100% formalin-free.';
        supplyCapacity = c.supplyCapacityEn || supplyCapacity || '25 Metric Tons / Month';
        grade = spec.gradeEn || grade || 'Grade A Super Export (Thick Fillet Cut)';
        packaging = spec.packagingEn || packaging || 'Food-Grade Vacuum Bag (500g, 1kg, 5kg) / Master Carton 10kg';
        moq = moq || '500 Kg (LCL) / 1 x 20ft FCL Container';
        shelfLife = shelfLife || '12 Months in cool, dry storage';
        colorTexture = spec.colorTextureEn || colorTexture || 'Clean Ivory White, Firm Texture, Non-Formalin';
        break;
      case 'exp-cumi-sero':
        name = (isZh && c.nameZh) ? c.nameZh : (c.name || 'Sun-Dried Coastal Squid (Cumi Sero Grade A)');
        origin = c.originEn || origin || 'Java Sea & Sunda Strait, Indonesia';
        description = c.descriptionEn || description || 'Fresh day-catch squid harvested via traditional sero fish traps, cleaned and sun-dried immediately under coastal sunshine. Retains natural marine umami sweetness without excess salinity.';
        supplyCapacity = c.supplyCapacityEn || supplyCapacity || '40 Metric Tons / Month';
        grade = spec.gradeEn || grade || 'Super Grade A (12 - 18 cm Length)';
        packaging = spec.packagingEn || packaging || 'Vacuum Pouch (1 Kg) + 10 Kg Master Carton';
        moq = moq || '500 Kg (LCL) / 1 x 20ft FCL';
        shelfLife = shelfLife || '18 Months in airtight sealed packaging';
        colorTexture = spec.colorTextureEn || colorTexture || 'Translucent Amber-Brown, Free from Chemical Residues';
        break;
      case 'exp-fish-maw':
        name = (isZh && c.nameZh) ? c.nameZh : (c.name || 'Indonesian Premium Dried Fish Maw (Gulama & Croaker)');
        origin = c.originEn || origin || 'Merauke (Papua), Riau, & West Kalimantan, Indonesia';
        description = c.descriptionEn || description || 'Deep-sea and river fish maw rich in pure bio-collagen. Meticulously inspected and graded piece-by-piece by veteran specialists for haute cuisine, luxury banquet soups, and wellness.';
        supplyCapacity = c.supplyCapacityEn || supplyCapacity || '5 Metric Tons / Month';
        grade = spec.gradeEn || grade || 'Imperial First Grade (Thick Wall, Clean Amber Hue, High Collagen)';
        packaging = spec.packagingEn || packaging || 'Luxury Wood Case (1 Kg) / Air Cargo Carton (10 Kg)';
        moq = moq || '25 Kg via Priority Air Freight / 100 Kg Consolidated';
        shelfLife = shelfLife || '5 Years (develops higher gastronomic value with age)';
        colorTexture = spec.colorTextureEn || colorTexture || 'Clear Golden Amber, Zero Blood Stains, Thick Wall';
        break;
      case 'exp-teripang':
        name = (isZh && c.nameZh) ? c.nameZh : (c.name || 'Wild-Harvested Dried Sea Cucumber (Sandfish & Teatfish)');
        origin = c.originEn || origin || 'Aru Islands (Maluku) & Kupang, Indonesia';
        description = c.descriptionEn || description || 'Wild sea cucumber harvested by traditional divers across pristine coral reefs. Boiled, cured, and dried with an expansion ratio exceeding 6x upon rehydration.';
        supplyCapacity = c.supplyCapacityEn || supplyCapacity || '8 Metric Tons / Month';
        grade = spec.gradeEn || grade || 'Super Grade 1 (20-30 pcs/kg & 40-50 pcs/kg)';
        packaging = spec.packagingEn || packaging || 'Vacuum Sealed Pack 1 Kg + Master Carton 20 Kg';
        moq = moq || '50 Kg (Via Air Cargo Express) / 500 Kg Ocean Freight';
        shelfLife = shelfLife || '36 Months in airtight dry container';
        colorTexture = spec.colorTextureEn || colorTexture || 'Clean Ash Black, Symmetrical Shape, Crack-Free';
        break;
      case 'exp-teri-asin':
        name = (isZh && c.nameZh) ? c.nameZh : (c.name || 'Super White Dried Anchovy (Teri Nasi & Medan Anchovy)');
        origin = c.originEn || origin || 'Belawan (North Sumatra) & Tuban (East Java), Indonesia';
        description = c.descriptionEn || description || 'Super AAA grade white anchovies dried using enclosed Solar Dome technology. Natural ivory color without chemical bleaches, crispy texture, low sodium, ideal for Asian supermarkets.';
        supplyCapacity = c.supplyCapacityEn || supplyCapacity || '80 Metric Tons / Month';
        grade = spec.gradeEn || grade || 'Super AAA Grade (1.5 - 2.5 cm, Intact & Clean White)';
        packaging = spec.packagingEn || packaging || '100g/250g/500g Vacuum Pouch / 10 Kg Master Carton';
        moq = moq || '500 Kg (LCL) / 1 x 20ft FCL Container (12 MT)';
        shelfLife = shelfLife || '12 Months dry room temp / 24 Months chilled';
        colorTexture = spec.colorTextureEn || colorTexture || 'Natural Ivory White, Crispy, Formalin-Free, Zero Bleach';
        break;
      case 'exp-udang-ebi':
        name = (isZh && c.nameZh) ? c.nameZh : (c.name || 'Super Red Sun-Dried Prawns / Dried Shrimp (Ebi Super)');
        origin = c.originEn || origin || 'Bagan Siapi-api (Riau) & Tarakan, Indonesia';
        description = c.descriptionEn || description || 'Top-tier sun-dried prawns caught in coastal waters. Cleanly shelled with a natural sweet-savory flavor and no artificial dyes, widely used in XO sauces and gourmet cooking.';
        supplyCapacity = c.supplyCapacityEn || supplyCapacity || '50 Metric Tons / Month';
        grade = spec.gradeEn || grade || 'Super Grade A (Natural Reddish-Orange, Cleanly Shelled)';
        packaging = spec.packagingEn || packaging || 'Food-Grade Polythene Bag (5 Kg) + 20 Kg Master Box';
        moq = moq || '1,000 Kg (LCL) / 1 x 20ft FCL (15 MT)';
        shelfLife = shelfLife || '12 Months in cool dry room';
        colorTexture = spec.colorTextureEn || colorTexture || 'Reddish-Orange, Pleasant Aroma, Zero Artificial Colorants';
        break;
      case 'exp-tenggiri-kering':
        name = (isZh && c.nameZh) ? c.nameZh : (c.name || 'Salted Spanish Mackerel Fillet (Tenggiri Papan Cut)');
        origin = c.originEn || origin || 'Java Sea & Sunda Strait, Indonesia';
        description = c.descriptionEn || description || 'Fresh Spanish mackerel fillets salted with pure marine salt. Dense, savory meat free from fishy odor, favored by hotels and seafood restaurants across Southeast Asia.';
        supplyCapacity = c.supplyCapacityEn || supplyCapacity || '35 Metric Tons / Month';
        grade = spec.gradeEn || grade || 'Grade A Thick Cut Fillet (Clean, Scaleless, Deboned Center)';
        packaging = spec.packagingEn || packaging || 'Individual Shrink Wrap + 10 Kg Master Carton';
        moq = moq || '1,000 Kg / 1 x 20ft Container (14 MT)';
        shelfLife = shelfLife || '10 Months in temperature-controlled dry storage';
        colorTexture = spec.colorTextureEn || colorTexture || 'Lustrous White Meat, Firm & Savory, Non-Formalin';
        break;
      case 'exp-ikan-gabus':
        name = (isZh && c.nameZh) ? c.nameZh : (c.name || 'Sun-Dried Snakehead Fish Fillet (Ikan Gabus Rawa)');
        origin = c.originEn || origin || 'Palembang (South Sumatra) & Lake Toba, Indonesia';
        description = c.descriptionEn || description || 'Fresh swamp snakehead fish prized for its high protein and albumin content, butterfly-split and sun-dried to crisp perfection. Popular among health-conscious culinary buyers.';
        supplyCapacity = c.supplyCapacityEn || supplyCapacity || '30 Metric Tons / Month';
        grade = spec.gradeEn || grade || 'Grade A Butterfly Cut (Headless, Cleaned Butterfly Cut)';
        packaging = spec.packagingEn || packaging || 'Vacuum Bag 250g/500g + Master Box 15 Kg';
        moq = moq || '500 Kg LCL / 10 Metric Tons FCL';
        shelfLife = shelfLife || '12 Months in cool storage';
        colorTexture = spec.colorTextureEn || colorTexture || 'Natural Light Brown, Crispy, Rich in Natural Albumin';
        break;
      default:
        name = (isZh && c.nameZh) ? c.nameZh : c.name;
        origin = c.originEn || origin;
        description = c.descriptionEn || description;
        supplyCapacity = c.supplyCapacityEn || supplyCapacity;
        grade = spec.gradeEn || grade;
        packaging = spec.packagingEn || packaging;
        colorTexture = spec.colorTextureEn || colorTexture;
        break;
    }
  }

  return {
    ...c,
    name,
    origin,
    description,
    supplyCapacity,
    specification: {
      ...c.specification,
      grade,
      packaging,
      moq,
      shelfLife,
      colorTexture
    }
  };
}

export function getLocalizedArticle(post: BlogPost, lang: string): BlogPost {
  const safeLang = (lang || 'en') as SupportedLanguage;
  const formattedDate = formatLocalizedDate(
    post.createdAt,
    safeLang === 'ar'
      ? post.publishedAtAr || post.publishedAtEn || post.publishedAt
      : safeLang === 'id'
        ? post.publishedAt
        : post.publishedAtEn || post.publishedAt,
    safeLang
  );

  if (safeLang === 'id') {
    return {
      ...post,
      publishedAt: formattedDate
    };
  }

  if (safeLang === 'ar') {
    return {
      ...post,
      title: post.titleAr || post.titleEn || post.title,
      excerpt: post.excerptAr || post.excerptEn || post.excerpt,
      content: post.contentAr || post.contentEn || post.content,
      readTime: post.readTimeAr || post.readTimeEn || post.readTime,
      publishedAt: formattedDate,
      author: {
        ...post.author,
        role: post.author?.roleAr || post.author?.roleEn || post.author?.role || ''
      }
    };
  }

  return {
    ...post,
    title: post.titleEn || post.title,
    excerpt: post.excerptEn || post.excerpt,
    content: post.contentEn || post.content,
    readTime: post.readTimeEn || post.readTime,
    publishedAt: formattedDate,
    author: {
      ...post.author,
      role: post.author?.roleEn || post.author?.role || ''
    }
  };
}

export function getLocalizedWorkflowStep(step: ExportWorkflowStep, lang: string): ExportWorkflowStep {
  if (lang === 'id') {
    return step;
  }

  if (lang === 'ar') {
    if (step.titleAr) {
      return {
        ...step,
        title: step.titleAr,
        subtitle: step.subtitleAr || step.subtitleEn || step.subtitle,
        description: step.descriptionAr || step.descriptionEn || step.description,
        keyAction: step.keyActionAr || step.keyActionEn || step.keyAction,
        complianceDoc: step.complianceDocAr || step.complianceDocEn || step.complianceDoc
      };
    }

    switch (step.stepNumber) {
      case '01':
        return {
          ...step,
          title: 'التوريد المباشر واختيار الصيد الطازج',
          subtitle: 'اختيار المواد الخام وفرز الجودة الأولية',
          description: 'يتم فرز الأسماك المصطادة فور وصول قوارب الصيادين إلى موانئ الإنزال. نختار فقط الأسماك الطازجة الخالية من أي تلف لضمان أعلى مواصفات التصدير.',
          keyAction: 'فحص نضارة الخياشيم، مرونة اللحم، وإجراء اختبار فوري لخلو الشحنة من الفورمالين.',
          complianceDoc: 'سجل استلام المواد الخام الطازجة وتقرير الفرز الميداني'
        };
      case '02':
        return {
          ...step,
          title: 'التمليح الصحي والتجفيف بالقباب الشمسية',
          subtitle: 'تجفيف نقي في بيئة مغلقة وصديقة للبيئة',
          description: 'تتم عملية التمليح باستخدام ملح البحر النقي الغذائي، تليها مرحلة التجفيف في قباب الطاقة الشمسية (Solar Dome) المعزولة عن الأتربة والحشرات والتلوث.',
          keyAction: 'مراقبة نسبة الرطوبة (< 14%) ومستويات الجفاف بواسطة أجهزة قياس الرطوبة الرقمية.',
          complianceDoc: 'سجل ضبط درجات حرارة التجفيف وبطاقة مراقبة الجودة'
        };
      case '03':
        return {
          ...step,
          title: 'الفحص المخبري والتحقق من السلامة',
          subtitle: 'شهادة الحجر الصحي BKIPM ومعايير HACCP الفئة A',
          description: 'تخضع كل دفعة إنتاجية للتحليل في مختبرات مستقلة معتمدة لضمان الخلو التام من الفورمالين، المعادن الثقيلة، والتأكد من أمان نسب الهستامين.',
          keyAction: 'إصدار شهادة التحليل الرسمية (COA) واعتماد الكشف البيطري الصحي للأسماك.',
          complianceDoc: 'الشهادة الصحية البيطرية الرسمية (BKIPM HC) وشهادة فحص ISO 17025'
        };
      case '04':
        return {
          ...step,
          title: 'التغليف المفرغ وممتصات الرطوبة الغذائية',
          subtitle: 'إحكام الإغلاق الفراغي وكراتين التصدير المقواة',
          description: 'تعبئة في أكياس عازلة عالية الجودة ومفرغة من الهواء أو عبوات تجزئة بملصق بيانات غذائية متعدد اللغات، مع ممتصات الرطوبة وكراتين 5 طبقات مقواة.',
          keyAction: 'الختم الحراري الفراغي التلقائي، الفحص عبر كاشف المعادن الصناعي، والترميز بالباركود.',
          complianceDoc: 'بيان التعبئة (Packing List)، شهادة الوزن، وشهادة فحص جودة التعبئة'
        };
      case '05':
        return {
          ...step,
          title: 'تحميل الحاويات الجافة والشحن الدولي',
          subtitle: 'تسيير الحاويات البحرية والشحن الجوي السريع',
          description: 'تحميل الحاويات البحرية في ميناء تانجونغ بريوك أو مطار سوكارنو هاتا عبر المسار الجمركي الأخضر وجداول الملاحة الدولية المنظمة إلى ميناء وجهتك.',
          keyAction: 'إصدار إشعار التصدير الجمركي (PEB)، شهادة المنشأ (Form E/D/AK)، والتتبع الملاحي الحي.',
          complianceDoc: 'بوليصة الشحن البحرية (B/L) أو الجوية (AWB)، شهادة المنشأ الرسمية (COO)'
        };
    }
  }

  if (step.titleEn) {
    return {
      ...step,
      title: step.titleEn,
      subtitle: step.subtitleEn || step.subtitle,
      description: step.descriptionEn || step.description,
      keyAction: step.keyActionEn || step.keyAction,
      complianceDoc: step.complianceDocEn || step.complianceDoc
    };
  }

  switch (step.stepNumber) {
    case '01':
      return {
        ...step,
        title: 'Fisherman Sourcing & Fresh Catch Selection',
        subtitle: 'Raw Material Selection & Quality Sorting',
        description: 'Fish are sorted immediately upon boat landings at regional fishing ports. We select only prime, fresh catches with zero initial degradation to guarantee export excellence.',
        keyAction: 'Verification of gill freshness, flesh firmness, and rapid preliminary chemical screening.',
        complianceDoc: 'Raw Material Reception Log & QC Sorting Report'
      };
    case '02':
      return {
        ...step,
        title: 'Hygienic Salting & Solar Dome Drying',
        subtitle: 'Eco-Friendly, Enclosed Hygienic Dehydration',
        description: 'Salting utilizes pure food-grade sea salt, followed by controlled drying inside polycarbonate Solar Domes fully protected from dust, insects, and coastal rain.',
        keyAction: 'Digital moisture meter verification (< 14% moisture) and hourly temperature logging.',
        complianceDoc: 'Drying Temperature Monitor & Internal Quality Control Card'
      };
    case '03':
      return {
        ...step,
        title: 'Laboratory Testing & Chemical-Free Audit',
        subtitle: 'BKIPM Quarantine Certification & HACCP Grade A',
        description: 'Every production lot is audited in independent accredited laboratories to ensure zero formalin, heavy metals compliance, and safe histamine thresholds.',
        keyAction: 'Issuance of official Certificate of Analysis (COA) and fishery veterinary clearance.',
        complianceDoc: 'Official BKIPM Health Certificate (HC) & ISO 17025 COA'
      };
    case '04':
      return {
        ...step,
        title: 'Airtight Vacuum Sealing & Food-Grade Desiccant',
        subtitle: 'High-Barrier Vacuum Packing & Export Cartons',
        description: 'Packaging uses high-barrier vacuum barrier film or retail-ready branded pouches with export nutrition panels, food-grade desiccants, and heavy 5-ply master cartons.',
        keyAction: 'Automated vacuum sealing, industrial metal detection, and multilingual regulatory labeling.',
        complianceDoc: 'Packing List, Weight Slips & Certificate of Packaging Quality'
      };
    case '05':
      return {
        ...step,
        title: 'Dry Container Loading & Global Voyage Dispatch',
        subtitle: 'Scheduled FCL Ocean Freight & Priority Air Cargo',
        description: 'Container stuffing at Tanjung Priok Port or Soekarno-Hatta Air Cargo Terminal with priority customs green channel and direct sailings to your destination port.',
        keyAction: 'PEB customs filing, Form E/D/AK Certificate of Origin, and real-time container tracking.',
        complianceDoc: 'Ocean Bill of Lading (B/L) / Airway Bill (AWB), COO Form E, & Customs Clearance'
      };
  }

  return step;
}

export function getLocalizedTestimonial(t: BuyerTestimonial, lang: string): BuyerTestimonial {
  if (lang === 'id') {
    return t;
  }

  if (lang === 'ar') {
    if (t.commentAr) {
      return {
        ...t,
        buyerRole: t.buyerRoleAr || t.buyerRoleEn || t.buyerRole,
        country: t.countryAr || t.countryEn || t.country,
        commodityPurchased: t.commodityPurchasedAr || t.commodityPurchasedEn || t.commodityPurchased,
        volumeAnnually: t.volumeAnnuallyAr || t.volumeAnnuallyEn || t.volumeAnnually,
        comment: t.commentAr
      };
    }

    switch (t.id) {
      case 'test-1':
        return {
          ...t,
          buyerRole: 'المدير التنفيذي وكبير مسؤولي المشتريات',
          country: 'هونغ كونغ (Sheung Wan)',
          commodityPurchased: 'حويصلات الأسماك الفاخرة وخيار البحر الإندونيسي',
          volumeAnnually: '18 طن متري / سنوياً (شحن جوي وبحري)',
          comment: 'شركة Dried Seafood Global هي شريكنا الأوثق والمفضل لتوريد حويصلات الأسماك الفاخرة وخيار البحر الإندونيسي إلى أسواق هونغ كونغ. جودة التجفيف ممتازة، ونظيفة تماماً من الشوائب والدم، والجدار سميك وغني. أوراق الحجر الصحي BKIPM وتراخيص CITES مكتملة دائماً مما يضمن تخليصاً سلساً دون تأخير.'
        };
      case 'test-2':
        return {
          ...t,
          buyerRole: 'مدير المشتريات والتوريد',
          country: 'سنغافورة (Singapore)',
          commodityPurchased: 'الأنشوجة البيضاء الفاخرة (تيري ناسي) وسمك جامبال المملح',
          volumeAnnually: '120 طن متري / سنوياً (حاويات كاملة منتظمة)',
          comment: 'نحن نورد الأنشوجة البيضاء وسمك جامبال روتي المملح لسلاسل السوبرماركت والمطاعم في سنغافورة. منتجات Dried Seafood Global بيضاء ونقية وخالية تماماً من المبيضات، ومستوى الملوحة مضبوط تماماً وفق رغبة المستهلكين. تصل الحاويات دائماً في حالة جافة ومثالية.'
        };
      case 'test-3':
        return {
          ...t,
          buyerRole: 'المدير العام لواردات المأكولات البحرية',
          country: 'الصين (قوانغتشو)',
          commodityPurchased: 'حبار سيرو مجفف بالشمس وكاليماري درجة أولى',
          volumeAnnually: '8 حاويات 40 قدماً مكعبة / سنوياً',
          comment: 'يمتاز الحبار المجفف الإندونيسي بنكهة حلوة طبيعية محبوبة جداً في أسواق غوانغدونغ. بفضل شهادة المنشأ Form E الصادرة من Dried Seafood Global، نستفيد من الإعفاء الجمركي الكامل (تعريفة 0%). تعاملهم راقٍ وتوريدهم منتظم على مدار العام.'
        };
      case 'test-4':
        return {
          ...t,
          buyerRole: 'مدير توزيع المنتجات الآسيوية',
          country: 'الولايات المتحدة (لوس أنجلوس، كاليفورنيا)',
          commodityPurchased: 'عبوات تجزئة مفرغة من الأنشوجة والماكريل المملح',
          volumeAnnually: '35 طن متري / سنوياً',
          comment: 'منتجات الأسماك المجففة المعبأة بتفريغ الهواء مسجلة رسمياً لدى إدارة الغذاء والدواء الأمريكية (US FDA). يعشق الجالية الآسيوية والمستهلكون في كاليفورنيا جودتها ونكهتها الأصيلة والنظيفة. فريق خدمة العملاء والاستجابة السريعة لعروض الأسعار ممتاز وموثوق للغاية.'
        };
    }
  }

  if (t.commentEn) {
    return {
      ...t,
      buyerRole: t.buyerRoleEn || t.buyerRole,
      country: t.countryEn || t.country,
      commodityPurchased: t.commodityPurchasedEn || t.commodityPurchased,
      volumeAnnually: t.volumeAnnuallyEn || t.volumeAnnually,
      comment: t.commentEn
    };
  }

  switch (t.id) {
    case 'test-1':
      return {
        ...t,
        buyerRole: 'Managing Director & Head Buyer',
        country: 'Hong Kong SAR (Sheung Wan District)',
        commodityPurchased: 'Imperial Grade Dried Fish Maw & Sandfish Sea Cucumber',
        volumeAnnually: '18 Metric Tons / Year (Air Cargo & Ocean FCL)',
        comment: 'Dried Seafood Global is our prime trusted partner for supplying premium fish maw and wild sea cucumber from Indonesia to Hong Kong. The drying purity is flawless, clean of blood stains, and thick. CITES and BKIPM Health Certificates are always complete, making customs clearance smooth and predictable.'
      };
    case 'test-2':
      return {
        ...t,
        buyerRole: 'Procurement Director',
        country: 'Singapore',
        commodityPurchased: 'Super White Anchovy (Teri Nasi) & Salted Fish Fillets',
        volumeAnnually: '120 Metric Tons / Year (Regular FCL Containers)',
        comment: 'We supply super white anchovies and salted fish to supermarket chains and gourmet dining groups across Singapore. Products from Dried Seafood Global are consistently clean, free of chemical bleaches, and lightly salted to match our regional consumer palates. Container arrivals are kept perfectly dry.'
      };
    case 'test-3':
      return {
        ...t,
        buyerRole: 'General Manager of Seafood Imports',
        country: 'China (Guangzhou Seafood Center)',
        commodityPurchased: 'Sun-Dried Coastal Squid Sero & Baby Cuttlefish Grade A',
        volumeAnnually: '8 x 40ft High Cube Containers / Year',
        comment: 'Sun-dried squid from Indonesia carries a natural umami sweetness that is in high demand across Guangdong markets. Through Form E certificates provided by Dried Seafood Global, we enjoy zero-duty customs preferential tariffs. Their rapid response and consistent batch quality are unmatched.'
      };
    case 'test-4':
      return {
        ...t,
        buyerRole: 'Director of Asian Food Distribution',
        country: 'United States (Los Angeles, CA)',
        commodityPurchased: 'Retail-Pack Vacuum Dried Anchovy & Salted Mackerel Fillet',
        volumeAnnually: '35 Metric Tons / Year',
        comment: 'The vacuum-sealed retail packs from Dried Seafood Global are officially registered with the US FDA. Asian food connoisseurs and diaspora communities in California appreciate the authentic taste, hygienic processing, and non-formalin assurance. Their 24/7 RFQ team and communication are outstanding.'
      };
  }

  return t;
}

export function getLocalizedGalleryItem(item: GalleryItem, lang: string): GalleryItem {
  const safeLang = (lang || 'en') as SupportedLanguage;
  const formattedDate = formatLocalizedDate(
    item.date && /^\d{4}-\d{2}-\d{2}/.test(item.date) ? item.date : undefined,
    safeLang === 'ar'
      ? item.dateAr || item.dateEn || item.date
      : safeLang === 'id'
        ? item.date
        : item.dateEn || item.date,
    safeLang
  );

  if (safeLang === 'id') {
    return {
      ...item,
      date: formattedDate
    };
  }

  if (safeLang === 'ar') {
    if (item.titleAr || item.descriptionAr) {
      return {
        ...item,
        title: item.titleAr || item.titleEn || item.title,
        location: item.locationAr || item.locationEn || item.location,
        description: item.descriptionAr || item.descriptionEn || item.description,
        date: formattedDate
      };
    }

    switch (item.id) {
      case 'gal-1':
        return {
          ...item,
          title: 'فرز وتجفيف الأنشوجة البيضاء الفاخرة (تيري ناسي)',
          location: 'مراكز تجهيز موانئ موارا بارو وبيلاوان، إندونيسيا',
          date: '15 أغسطس 2025',
          description: 'عملية انتقاء وفرز دقيقة لأسماك الأنشوجة البيضاء النقية المجففة على رفوف شبكية من الستانلس ستيل الصحي والمقاوم للصدأ بدون أي مواد حافظة.',
          tags: ['أنشوجة بيضاء فاخرة', 'سلامة غذائية', 'فرز يدوي دقيق', 'درجة أولى A']
        };
      case 'gal-2':
        return {
          ...item,
          title: 'مستودعات مكيفة ومضبوطة الرطوبة بمعايير HACCP',
          location: 'المنطقة الصناعية البحرية في ماروندا، جاكرتا',
          date: '10 يوليو 2025',
          description: 'مستودعات تخزين جافة بمساحة 18,500 متر مربع مزودة بمعدات تحكم متطورة بالرطوبة (RH < 55%) للحفاظ على جودة ونكهة الأسماك المجففة.',
          tags: ['مستودعات مضبوطة الرطوبة', 'معايير HACCP الفئة A', 'خالية من الآفات', 'معقمة بالكامل']
        };
      case 'gal-3':
        return {
          ...item,
          title: 'تصنيف وفرز حويصلات الأسماك الفاخرة (فيش ماو)',
          location: 'منشأة التصدير الفاخر في موارا بارو، جاكرتا',
          date: '02 مايو 2025',
          description: 'فحص سماكة وشفافية ونقاء حويصلات الأسماك الفاخرة المخصصة لمطاعم الفنادق الراقية وسوق هونغ كونغ الدولية.',
          tags: ['حويصلات أسماك فاخرة', 'كولاجين طبيعي', 'تجارة هونغ كونغ', 'أصناف بحرية نادرة']
        };
      case 'gal-4':
        return {
          ...item,
          title: 'تحميل حاويات التصدير البحرية في الميناء الدولي',
          location: 'محطة الحاويات بميناء تانجونغ بريوك جاكرتا',
          date: '28 يونيو 2025',
          description: 'تحميل حاوية 40 قدماً مكعبة مجهزة بممتصات الرطوبة الصناعية لشحنة أسماك جامبال وماكريل متجهة إلى لوس أنجلوس، الولايات المتحدة.',
          tags: ['تصدير حاويات FCL', 'ميناء تانجونغ بريوك', 'امتصاص الرطوبة', 'شحن بحري دولي']
        };
      default:
        return {
          ...item,
          title: item.titleEn || item.title,
          location: item.locationEn || item.location,
          description: item.descriptionEn || item.description,
          date: formattedDate
        };
    }
  }

  // English & international locales: Supabase fields first, then legacy seed fallbacks
  if (item.titleEn || item.descriptionEn) {
    return {
      ...item,
      title: item.titleEn || item.title,
      location: item.locationEn || item.location,
      description: item.descriptionEn || item.description,
      date: formattedDate
    };
  }

  switch (item.id) {
    case 'gal-1':
      return {
        ...item,
        title: 'Super White Anchovy Sorting & Solar Drying Center',
        location: 'Muara Baru & Belawan Coastal Processing Centers',
        date: 'August 15, 2025',
        description: 'Careful hand-sorting of premium white anchovies dried hygienically on food-grade stainless steel mesh tables without chemical preservatives.',
        tags: ['Super White Anchovy', 'Food Safety', 'Hand-Sorted', 'Grade A']
      };
    case 'gal-2':
      return {
        ...item,
        title: 'Dehumidified Storage Facility Under HACCP Protocols',
        location: 'Marunda Marine Industrial Zone, North Jakarta',
        date: 'July 10, 2025',
        description: '18,500 m² humidity-controlled dry warehouse (RH < 55%) protecting dried marine commodities from mold and preserving natural oceanic aroma.',
        tags: ['Dehumidified Storage', 'HACCP Grade A', 'Pest-Free', 'Sanitized']
      };
    case 'gal-3':
      return {
        ...item,
        title: 'Grading of Imperial Dried Fish Maw & Sandfish Sea Cucumber',
        location: 'Premium Export Sorting Facility, Muara Baru, Jakarta',
        date: 'May 02, 2025',
        description: 'Inspection of wall thickness, amber translucency, and low moisture in premium fish maw destined for Sheung Wan culinary markets in Hong Kong.',
        tags: ['Fish Maw', 'Isinglass', 'Luxury Seafood', 'Hong Kong Trade']
      };
    case 'gal-4':
      return {
        ...item,
        title: 'Export Container Stuffing with Moisture Desiccants',
        location: 'Tanjung Priok Container Terminal, Jakarta',
        date: 'June 28, 2025',
        description: 'Loading of a 40ft High Cube container carrying salted threadfin fillets with heavy-duty desiccants destined for Los Angeles, USA.',
        tags: ['FCL Export', 'Tanjung Priok', 'Moisture Absorbers', 'USA Shipping']
      };
    default:
      return {
        ...item,
        date: formattedDate
      };
  }
}

export function getLocalizedService(service: ServiceItem, lang: string): ServiceItem {
  if (lang === 'id') return service;
  if (lang === 'ar') {
    return {
      ...service,
      title: service.titleAr || service.titleEn || service.title,
      category: service.categoryAr || service.categoryEn || service.category,
      summary: service.summaryAr || service.summaryEn || service.summary,
      description: service.descriptionAr || service.descriptionEn || service.description
    };
  }
  return {
    ...service,
    title: service.titleEn || service.title,
    category: service.categoryEn || service.category,
    summary: service.summaryEn || service.summary,
    description: service.descriptionEn || service.description
  };
}

export function getLocalizedPartner(partner: StrategicPartner, lang: string): StrategicPartner {
  if (lang === 'id') return partner;
  if (lang === 'ar') {
    return {
      ...partner,
      description: partner.descriptionAr || partner.descriptionEn || partner.description
    };
  }
  return {
    ...partner,
    description: partner.descriptionEn || partner.description
  };
}
