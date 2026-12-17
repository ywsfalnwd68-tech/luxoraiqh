export interface StatRow {
  id: string;
  season: string;
  team: string;
  category: 'club' | 'national';
  matches: number;
  goals: number;
  assists: number;
}

export interface CareerStage {
  period: string;
  team: string;
  role: string;
  record: string;
}

export interface AchievementItem {
  id: string;
  type: 'team' | 'individual';
  title: string;
  detail: string;
  referenceIndex?: number;
}

export interface ReferenceItem {
  id: number;
  title: string;
  publisher: string;
  publishedDate: string;
  accessedDate: string;
}

export interface RelatedReport {
  id: string;
  articleNumber: string;
  date: string;
  category: string;
  title: string;
  summary: string;
}

export const PLAYER_IMAGE_PATH = '/assets/aistudio/as_87761cf2.jpg';

export const ARTICLE_META = {
  portalName: 'كووورة',
  articleNumber: '736809',
  section: 'كرة القدم العراقية',
  club: 'نادي القوة الجوية',
  location: 'بغداد — كووورة',
  publishedDate: 'السبت 14 أغسطس 2021',
  publishedSinceLabel: 'منشور منذ 2021',
  lastUpdated: '17 ديسمبر 2026 — 15:40',
  readTime: '4 دقائق قراءة',
  headline:
    'ملف كووورة الخاص: علي مثنى حسن.. من الفئات العمرية للصقور منذ 2021 إلى مهاجم المنتخب العراقي',
  deck: 'قراءة موثقة في مسيرة المهاجم العراقي الشاب علي مثنى حسن مع نادي القوة الجوية وأسود الرافدين، متضمنة الأرقام التقديرية، أسلوب اللعب، وسجل البطولات الجماعية والفردية.',
};

export const PLAYER_PROFILE = {
  fullName: 'علي مثنى حسن',
  englishName: 'Ali Muthanna Hassan',
  birthDate: '2 أبريل 2005',
  ageText: '21 سنة',
  nationality: 'العراق',
  position: 'مهاجم (رأس حربة / مهاجم متأخر)',
  currentClub: 'نادي القوة الجوية',
  shirtNumber: '4',
  imageCaption: 'علي مثنى حسن بقميص المنتخب العراقي رقم 4',
  instagramHandle: '@v.35c',
  instagramUrl: 'https://www.instagram.com/v.35c',
  tiktokHandle: '@ali.muthanna3',
  tiktokUrl: 'https://www.tiktok.com/@ali.muthanna3',
};

export const CAREER_STAGES: CareerStage[] = [
  {
    period: '2020–2023',
    team: 'القوة الجوية (الشباب)',
    role: 'مسيرة الفئات العمرية',
    record: 'تدرّج حتى الفريق الأول',
  },
  {
    period: '2023–الآن',
    team: 'نادي القوة الجوية',
    role: 'المسيرة الاحترافية',
    record: '40 مباراة (19 هدفاً)',
  },
  {
    period: '2024–الآن',
    team: 'المنتخب العراقي',
    role: 'المنتخب الوطني الأول',
    record: '10 مباريات (4 أهداف)',
  },
];

export const PLAYING_STYLE_TRAITS = [
  {
    index: '01',
    title: 'السرعة الانفجارية',
    description:
      'القدرة على تجاوز المدافعين في المساحات الضيقة وبناء الهجمات المرتدة السريعة.',
  },
  {
    index: '02',
    title: 'الذكاء التموضعي',
    description:
      'اختيار التمركز الصحيح داخل الصندوق وخارجه لاستلام الكرة وتوزيع اللعب.',
  },
  {
    index: '03',
    title: 'الإنهاء الدقيق',
    description:
      'دقة عالية في التسديد بكلتا القدمين، مع تميّز ملحوظ في التعامل مع الكرات العرضية.',
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'iraqi-league',
    type: 'team',
    title: 'الدوري العراقي الممتاز',
    detail: 'التتويج بلقب الدوري مع نادي القوة الجوية.',
  },
  {
    id: 'iraq-cup',
    type: 'team',
    title: 'كأس العراق',
    detail: 'تحقيق اللقب من خلال أداء متميز في الأدوار الإقصائية.',
  },
  {
    id: 'iraq-super-cup',
    type: 'team',
    title: 'كأس السوبر العراقي',
    detail: 'التتويج باللقب في مواجهات حاسمة بقميص الصقور.',
  },
  {
    id: 'youth-national',
    type: 'team',
    title: 'بطولات الفئات العمرية',
    detail: 'تحقيق المركز الأول في بطولة الشباب والناشئين مع المنتخب الوطني.',
  },
  {
    id: 'top-scorer',
    type: 'individual',
    title: 'هداف البطولة',
    detail: 'الحصول على لقب الهداف في عدة بطولات ودية ورسمية للفئات العمرية.',
  },
  {
    id: 'best-young-player',
    type: 'individual',
    title: 'أفضل لاعب شاب (2024–2025)',
    detail: 'تم اختياره كأفضل موهبة صاعدة في الدوري العراقي الممتاز.',
    referenceIndex: 5,
  },
  {
    id: 'top-assists',
    type: 'individual',
    title: 'صانع الألعاب المتميز (2025)',
    detail: 'سجل أعلى معدل تمريرات حاسمة (Assists) في مباريات القوة الجوية.',
    referenceIndex: 7,
  },
];

export const PLAYER_STATS: StatRow[] = [
  {
    id: '2023-2024',
    season: '2023–2024',
    team: 'نادي القوة الجوية',
    category: 'club',
    matches: 22,
    goals: 8,
    assists: 5,
  },
  {
    id: '2024-2025',
    season: '2024–2025',
    team: 'نادي القوة الجوية',
    category: 'club',
    matches: 18,
    goals: 11,
    assists: 7,
  },
  {
    id: 'national-team',
    season: '2024–الآن',
    team: 'المنتخب العراقي',
    category: 'national',
    matches: 10,
    goals: 4,
    assists: 2,
  },
];

export const REFERENCES: ReferenceItem[] = [
  {
    id: 1,
    title: 'علي مثنى حسن.. الموهبة الهجومية الصاعدة في صفوف الصقور',
    publisher: 'وكالة الأنباء العراقية (واع)',
    publishedDate: '14 مارس 2025',
    accessedDate: '10 مايو 2026',
  },
  {
    id: 2,
    title: 'القوة الجوية يثبّت الرقم 4 للمهاجم الشاب علي مثنى حسن في قائمة الفريق الأول',
    publisher: 'جريدة الصباح الرياضي',
    publishedDate: '22 أغسطس 2024',
    accessedDate: '15 مايو 2026',
  },
  {
    id: 3,
    title: 'استدعاء علي مثنى حسن لقائمة أسود الرافدين استعداداً للتصفيات القارية',
    publisher: 'الاتحاد العراقي لكرة القدم',
    publishedDate: '18 نوفمبر 2024',
    accessedDate: '12 يونيو 2026',
  },
  {
    id: 4,
    title: 'تحليل فني: كيف تحوّل علي مثنى حسن إلى مهاجم شامل في منظومة القوة الجوية؟',
    publisher: 'معرض الكرة العراقية المصور',
    publishedDate: '3 فبراير 2025',
    accessedDate: '20 يونيو 2026',
  },
  {
    id: 5,
    title: 'اختيار علي مثنى حسن أفضل لاعب شاب في الدوري العراقي الممتاز لموسم 2024-2025',
    publisher: 'رابطة دوري نجوم العراق',
    publishedDate: '29 مايو 2025',
    accessedDate: '1 يوليو 2026',
  },
  {
    id: 6,
    title: 'Ali Muthanna Hassan: Iraq’s Versatile Forward Shining at Al-Quwa Al-Jawiya',
    publisher: 'AFC Football Report (بالإنجليزية)',
    publishedDate: '10 يناير 2026',
    accessedDate: '15 يوليو 2026',
  },
  {
    id: 7,
    title: 'إحصائيات صناعة اللعب: علي مثنى حسن يتصدر تمريرات القوة الجوية الحاسمة في 2025',
    publisher: 'شبكة الكرة العراقية',
    publishedDate: '12 ديسمبر 2025',
    accessedDate: '2 أغسطس 2026',
  },
];

export const RELATED_ARCHIVE_REPORTS: RelatedReport[] = [
  {
    id: 'rep-2021',
    articleNumber: '736809',
    date: '14 أغسطس 2021',
    category: 'أرشيف 2021',
    title: 'بداية التوهج في الفئات العمرية: تصعيد علي مثنى حسن ضمن مشروع شباب القوة الجوية',
    summary:
      'رصدت تقارير كووورة منذ صيف 2021 بروز المهاجم المولود في أبريل 2005 كأحد أبرز الأسماء الواعدة في أكاديمية الصقور.',
  },
  {
    id: 'rep-2024',
    articleNumber: '812440',
    date: '22 أغسطس 2024',
    category: 'الدوري العراقي',
    title: 'القوة الجوية يثبّت القميص رقم 4 للمهاجم علي مثنى حسن في الفريق الأول',
    summary:
      'منحت الإدارة الفنية الثقة الكاملة للمهاجم الشاب بعد موسمه الأول المميز الذي خاض فيه 22 مباراة.',
  },
  {
    id: 'rep-2025',
    articleNumber: '849102',
    date: '29 مايو 2025',
    category: 'جوائز الموسم',
    title: 'علي مثنى حسن يتوج بجائزة أفضل لاعب شاب ويتصدر صناعة الأهداف في القوة الجوية',
    summary:
      'ساهم بـ 18 مساهمة تهديفية في 18 مباراة بموسم 2024–2025 بين التسجيل (11 هدفاً) والصناعة (7 تمريرات حاسمة).',
  },
];
