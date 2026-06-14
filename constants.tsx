
import { Law, DataCategory, Feature } from './types';

export interface AppCategory {
  id: string;
  labelEn: string;
  labelAr: string;
  icon: string;
  triggers: string[];
}

export const APP_CATEGORIES: AppCategory[] = [
  { id: 'general', labelEn: 'General App', labelAr: 'تطبيق عام', icon: 'LayoutGrid', triggers: [] },
  { id: 'business', labelEn: 'Business', labelAr: 'أعمال', icon: 'Building', triggers: [] },
  { id: 'finance', labelEn: 'Finance / FinTech', labelAr: 'مالية / تقنية مالية', icon: 'CreditCard', triggers: ['casl', 'can_spam'] },
  { id: 'ecommerce', labelEn: 'Shopping / E-commerce', labelAr: 'تسوق / متجر إلكتروني', icon: 'CreditCard', triggers: ['can_spam', 'casl', 'right_portability'] },
  { id: 'games_action', labelEn: 'Game: Action', labelAr: 'ألعاب: حركة', icon: 'Target', triggers: ['unity_unreal', 'google_play', 'apple_store'] },
  { id: 'games_educational', labelEn: 'Game: Educational', labelAr: 'ألعاب: تعليمية', icon: 'Baby', triggers: ['coppa', 'age_design_code', 'ferpa'] },
  { id: 'social', labelEn: 'Social Media', labelAr: 'تواصل اجتماعي', icon: 'Share2', triggers: ['dsa', 'dma', 'pipl'] },
  { id: 'health', labelEn: 'Health & Fitness', labelAr: 'صحة ولياقة', icon: 'Baby', triggers: ['hipaccess', 'australia_health', 'biometric_policy'] },
  { id: 'medical', labelEn: 'Medical', labelAr: 'طبي', icon: 'ShieldCheck', triggers: ['hipaccess', 'medical_disclaimer'] },
  { id: 'educational', labelEn: 'Education', labelAr: 'تعليم', icon: 'ShieldCheck', triggers: ['ferpa', 'coppa'] },
  { id: 'productivity', labelEn: 'Productivity', labelAr: 'إنتاجية', icon: 'LayoutGrid', triggers: [] },
  { id: 'tools', labelEn: 'Tools / Utilities', labelAr: 'أدوات / خدمات', icon: 'Fingerprint', triggers: [] },
  { id: 'entertainment', labelEn: 'Entertainment', labelAr: 'ترفيه', icon: 'Megaphone', triggers: ['admob', 'google_play', 'apple_store', 'cookies_policy'] },
  { id: 'music_audio', labelEn: 'Music & Audio', labelAr: 'موسيقى وصوت', icon: 'Music2', triggers: [] },
  { id: 'video_players', labelEn: 'Video Players', labelAr: 'مشغلات فيديو', icon: 'Youtube', triggers: [] },
  { id: 'travel_local', labelEn: 'Travel & Local', labelAr: 'سفر ومحلي', icon: 'MapPin', triggers: [] },
  { id: 'food_drink', labelEn: 'Food & Drink', labelAr: 'طعام وشراب', icon: 'Palmtree', triggers: [] },
  { id: 'news_magazines', labelEn: 'News & Magazines', labelAr: 'أخبار ومجلات', icon: 'Megaphone', triggers: [] },
  { id: 'auto_vehicles', labelEn: 'Auto & Vehicles', labelAr: 'سيارات ومركبات', icon: 'Building', triggers: [] }
];

export const SOCIAL_PLATFORMS = [
  { id: 'facebook', label: 'Facebook', icon: 'Facebook' },
  { id: 'instagram', label: 'Instagram', icon: 'Instagram' },
  { id: 'twitter', label: 'X (Twitter)', icon: 'Twitter' },
  { id: 'linkedin', label: 'LinkedIn', icon: 'Linkedin' },
  { id: 'tiktok', label: 'TikTok', icon: 'Music2' },
  { id: 'youtube', label: 'YouTube', icon: 'Youtube' },
  { id: 'whatsapp', label: 'WhatsApp', icon: 'MessageCircle' },
  { id: 'telegram', label: 'Telegram', icon: 'Send' },
  { id: 'snapchat', label: 'Snapchat', icon: 'Fingerprint' }
];

export const APP_FEATURES: Feature[] = [
  // Monetization
  { id: 'ads', labelEn: 'Third-party Ads', labelAr: 'إعلانات أطراف ثالثة', icon: 'Megaphone', triggers: ['admob', 'meta_sdk'] },
  { id: 'payments', labelEn: 'In-App Purchases', labelAr: 'مشتريات داخل التطبيق', icon: 'CreditCard' },
  { id: 'subscriptions', labelEn: 'Recurring Subscriptions', labelAr: 'اشتراكات دورية', icon: 'RefreshCw' },
  { id: 'donations', labelEn: 'Donations/Tips', labelAr: 'تبرعات / دعم', icon: 'Heart' },
  // Account
  { id: 'account', labelEn: 'User Registration', labelAr: 'تسجيل حساب مستخدم', icon: 'UserCircle' },
  { id: 'social_login', labelEn: 'Social Login (SSO)', labelAr: 'تسجيل دخول اجتماعي', icon: 'Share2' },
  { id: 'guest_mode', labelEn: 'Guest Access', labelAr: 'وضع الضيف', icon: 'User' },
  // Connectivity & Sync
  { id: 'cloud_sync', labelEn: 'Cloud Data Sync', labelAr: 'مزامنة بيانات سحابية', icon: 'Database' },
  { id: 'offline_mode', labelEn: 'Offline Local DB', labelAr: 'قاعدة بيانات محلية', icon: 'ShieldCheck' },
  { id: 'realtime_db', labelEn: 'Real-time Updates', labelAr: 'تحديثات لحظية', icon: 'Zap' },
  // Hardware
  { id: 'camera', labelEn: 'Camera & Video', labelAr: 'الكاميرا والفيديو', icon: 'Camera' },
  { id: 'mic', labelEn: 'Microphone / Voice', labelAr: 'الميكروفون / الصوت', icon: 'Mic' },
  { id: 'gps', labelEn: 'Precise GPS Location', labelAr: 'موقع جغرافي دقيق', icon: 'MapPin' },
  { id: 'bg_location', labelEn: 'Background Location', labelAr: 'الموقع في الخلفية', icon: 'Map' },
  { id: 'bluetooth', labelEn: 'Bluetooth / BLE', labelAr: 'البلوتوث', icon: 'Bluetooth' },
  { id: 'nfc', labelEn: 'NFC Scanning', labelAr: 'مسح NFC', icon: 'Nfc' },
  { id: 'biometric', labelEn: 'Biometric (Face/Finger)', labelAr: 'البصمة الحيوية', icon: 'Fingerprint' },
  // AI & Analytics
  { id: 'ai_chatbot', labelEn: 'AI Chatbots', labelAr: 'روبوتات الذكاء الاصطناعي', icon: 'Bot' },
  { id: 'analytics', labelEn: 'Usage Analytics', labelAr: 'تحليلات الاستخدام', icon: 'Target' },
  { id: 'crash_logs', labelEn: 'Error Reporting', labelAr: 'تقارير الأخطاء', icon: 'AlertTriangle' },
  // Social & Interactivity
  { id: 'chat_msg', labelEn: 'Live Chat Messaging', labelAr: 'المراسلة الفورية', icon: 'MessageCircle' },
  { id: 'user_posts', labelEn: 'User-Generated Content', labelAr: 'محتوى المستخدم', icon: 'LayoutGrid' },
  { id: 'ratings', labelEn: 'Ratings & Reviews', labelAr: 'التقييمات والمراجعات', icon: 'Star' },
  { id: 'push', labelEn: 'Push Notifications', labelAr: 'تنبيهات عاجلة', icon: 'Bell' },
  { id: 'newsletters', labelEn: 'Email Campaigns', labelAr: 'حملات بريدية', icon: 'Mail' }
];

export const AUDIENCES: Feature[] = [
  // Major
  { id: 'eu', labelEn: 'EU (GDPR)', labelAr: 'أوروبا (GDPR)', icon: 'Flag', triggers: ['gdpr'] },
  { id: 'uk', labelEn: 'UK (UK-GDPR)', labelAr: 'بريطانيا (UK-GDPR)', icon: 'Flag', triggers: ['uk_gdpr'] },
  { id: 'usa_ca', labelEn: 'USA: CA (CCPA)', labelAr: 'أمريكا: كاليفورنيا', icon: 'Map', triggers: ['ccpa'] },
  { id: 'usa_va', labelEn: 'USA: VA (VCDPA)', labelAr: 'أمريكا: فرجينيا', icon: 'Map', triggers: ['vcdpa'] },
  { id: 'usa_co', labelEn: 'USA: CO (CPA)', labelAr: 'أمريكا: كولورادو', icon: 'Map', triggers: ['usa_cpa'] },
  // Middle East
  { id: 'sa', labelEn: 'Saudi Arabia (PDPL)', labelAr: 'السعودية (نظام البيانات)', icon: 'Building', triggers: ['ndmo'] },
  { id: 'ae', labelEn: 'UAE (Federal Data Law)', labelAr: 'الإمارات (القانون الاتحادي)', icon: 'Palmtree', triggers: ['uae_data_law'] },
  { id: 'qa', labelEn: 'Qatar (PDPPL)', labelAr: 'قطر (حماية البيانات)', icon: 'Building', triggers: ['qatar_law'] },
  { id: 'eg', labelEn: 'Egypt (DPL)', labelAr: 'مصر (حماية البيانات)', icon: 'Flag', triggers: ['egypt_dpl'] },
  { id: 'bh', labelEn: 'Bahrain (PDPL)', labelAr: 'البحرين (حماية البيانات)', icon: 'Building', triggers: ['bahrain_law'] },
  { id: 'kw', labelEn: 'Kuwait (Privacy)', labelAr: 'الكويت (الخصوصية)', icon: 'Building', triggers: ['kuwait_law'] },
  { id: 'jo', labelEn: 'Jordan (Data Protection)', labelAr: 'الأردن (حماية البيانات)', icon: 'Flag', triggers: ['jordan_law'] },
  // Asia & Oceania
  { id: 'cn', labelEn: 'China (PIPL)', labelAr: 'الصين (PIPL)', icon: 'Globe', triggers: ['pipl'] },
  { id: 'jp', labelEn: 'Japan (APPI)', labelAr: 'اليابان (APPI)', icon: 'Flag', triggers: ['appi'] },
  { id: 'in', labelEn: 'India (DPDP)', labelAr: 'الهند (DPDP)', icon: 'Globe', triggers: ['dpdp_india'] },
  { id: 'sg', labelEn: 'Singapore (PDPA)', labelAr: 'سنغافورة (PDPA)', icon: 'Building', triggers: ['pdpa_sg'] },
  { id: 'kr', labelEn: 'South Korea (PIPA)', labelAr: 'كوريا الجنوبية (PIPA)', icon: 'Globe', triggers: ['korea_pipa'] },
  { id: 'au', labelEn: 'Australia (Privacy Act)', labelAr: 'أستراليا (Privacy Act)', icon: 'Globe', triggers: ['australia_privacy'] },
  { id: 'nz', labelEn: 'New Zealand (Privacy Act)', labelAr: 'نيوزيلندا (Privacy Act)', icon: 'Globe', triggers: ['nz_privacy'] },
  // Americas
  { id: 'ca', labelEn: 'Canada (PIPEDA)', labelAr: 'كندا (PIPEDA)', icon: 'Flag', triggers: ['pipeda'] },
  { id: 'br', labelEn: 'Brazil (LGPD)', labelAr: 'البرازيل (LGPD)', icon: 'Globe', triggers: ['lgpd'] },
  { id: 'mx', labelEn: 'Mexico (LFPDPPP)', labelAr: 'المكسيك (LFPDPPP)', icon: 'Globe', triggers: ['mexico_law'] },
  { id: 'ar', labelEn: 'Argentina (Data Law)', labelAr: 'الأرجنتين (قانون البيانات)', icon: 'Globe', triggers: ['argentina_law'] },
  { id: 'cl', labelEn: 'Chile (Privacy)', labelAr: 'تشيلي (الخصوصية)', icon: 'Globe', triggers: ['chile_law'] },
  { id: 'co', labelEn: 'Colombia (Habeas Data)', labelAr: 'كولومبيا (Habeas Data)', icon: 'Globe', triggers: ['colombia_law'] },
  // Africa
  { id: 'za', labelEn: 'South Africa (POPIA)', labelAr: 'جنوب أفريقيا (POPIA)', icon: 'Globe', triggers: ['popia'] },
  { id: 'ng', labelEn: 'Nigeria (NDPR)', labelAr: 'نيجيريا (NDPR)', icon: 'Globe', triggers: ['nigeria_ndpr'] },
  { id: 'ke', labelEn: 'Kenya (Data Protection)', labelAr: 'كينيا (حماية البيانات)', icon: 'Globe', triggers: ['kenya_law'] },
  { id: 'ma', labelEn: 'Morocco (09-08)', labelAr: 'المغرب (قانون 09-08)', icon: 'Flag', triggers: ['morocco_law'] },
  { id: 'global', labelEn: 'Universal Global Protect', labelAr: 'الحماية العالمية الشاملة', icon: 'Globe', triggers: ['gdpr', 'ccpa', 'lgpd', 'ndmo'] }
];

export const LAWS: Law[] = [
  // EUROPE
  { 
    id: 'gdpr', nameEn: 'GDPR (EU)', nameAr: 'اللائحة العامة (أوروبا)', region: 'EU', categoryEn: 'Europe', categoryAr: 'أوروبا', color: 'blue', 
    descriptionEn: 'General Data Protection Regulation', descriptionAr: 'اللائحة العامة لحماية البيانات في الاتحاد الأوروبي.',
    simplifiedExplanationEn: 'The gold standard for privacy. Requires strict consent, data portability, and the right to erasure for all EU users.',
    simplifiedExplanationAr: 'المعيار الذهبي للخصوصية. يتطلب موافقة صريحة، وحق المستخدم في نقل بياناته أو حذفها بالكامل لمواطني الاتحاد الأوروبي.'
  },
  { 
    id: 'uk_gdpr', nameEn: 'UK-GDPR', nameAr: 'اللائحة البريطانية', region: 'UK', categoryEn: 'Europe', categoryAr: 'أوروبا', color: 'indigo', 
    descriptionEn: 'United Kingdom Data Protection Act', descriptionAr: 'قانون حماية البيانات في المملكة المتحدة بعد البريكست.',
    simplifiedExplanationEn: 'Mirror of GDPR for the UK. Ensures UK citizens maintain high privacy standards post-Brexit.',
    simplifiedExplanationAr: 'نسخة موازية للقانون الأوروبي خاصة بالمملكة المتحدة، تضمن استمرارية معايير الخصوصية العالية بعد الخروج من الاتحاد.'
  },
  { 
    id: 'swiss_fadp', nameEn: 'FADP (Switzerland)', nameAr: 'الخصوصية السويسرية', region: 'Switzerland', categoryEn: 'Europe', categoryAr: 'أوروبا', color: 'red', 
    descriptionEn: 'Federal Act on Data Protection', descriptionAr: 'القانون الفيدرالي السويسري لحماية البيانات.',
    simplifiedExplanationEn: 'Highly secure privacy law aligned with GDPR but with Swiss neutrality nuances.',
    simplifiedExplanationAr: 'قانون خصوصية صارم يتماشى مع المعايير الأوروبية مع مراعاة الحيادية لسويسرا.'
  },

  // MIDDLE EAST
  { 
    id: 'ndmo', nameEn: 'PDPL (Saudi Arabia)', nameAr: 'حماية البيانات (السعودية)', region: 'Saudi Arabia', categoryEn: 'Middle East', categoryAr: 'الشرق الأوسط', color: 'emerald', 
    descriptionEn: 'Saudi Personal Data Protection Law', descriptionAr: 'نظام حماية البيانات الشخصية الصادر عن سدايا.',
    simplifiedExplanationEn: 'Focuses on local data residency, strict purpose limitation, and breach notification.',
    simplifiedExplanationAr: 'يركز على استضافة البيانات محلياً، وتحديد الغرض من الجمع، والالتزام بإبلاغ المستخدم عند حدوث اختراق.'
  },
  { 
    id: 'uae_data_law', nameEn: 'UAE Data Law', nameAr: 'البيانات الإماراتية', region: 'UAE', categoryEn: 'Middle East', categoryAr: 'الشرق الأوسط', color: 'amber', 
    descriptionEn: 'Federal Decree-Law on Personal Data Protection', descriptionAr: 'القانون الاتحادي الإماراتي بشأن حماية البيانات الشخصية.',
    simplifiedExplanationEn: 'Sets clear rules for UAE data processing, emphasizing user control.',
    simplifiedExplanationAr: 'يضع قواعد واضحة لمعالجة البيانات في الإمارات، مع التركيز على منح المستخدم التحكم في معلوماته.'
  },
  { 
    id: 'qatar_law', nameEn: 'PDPPL (Qatar)', nameAr: 'قانون قطر (PDPPL)', region: 'Qatar', categoryEn: 'Middle East', categoryAr: 'الشرق الأوسط', color: 'maroon', 
    descriptionEn: 'Personal Data Privacy Protection Law', descriptionAr: 'قانون حماية خصوصية البيانات الشخصية في قطر.',
    simplifiedExplanationEn: 'Protects individual rights in Qatar regarding digital information.',
    simplifiedExplanationAr: 'أول قانون في مجلس التعاون يركز على حماية حقوق الأفراد المتعلقة ببياناتهم الرقمية.'
  },
  { 
    id: 'egypt_dpl', nameEn: 'Egypt DPL', nameAr: 'حماية البيانات (مصر)', region: 'Egypt', categoryEn: 'Middle East', categoryAr: 'الشرق الأوسط', color: 'red', 
    descriptionEn: 'Data Protection Law No. 151', descriptionAr: 'قانون حماية البيانات الشخصية المصري لعام 2020.',
    simplifiedExplanationEn: 'Regulates data processing and cross-border transfers in Egypt.',
    simplifiedExplanationAr: 'ينظم بصرامة معالجة البيانات ونقلها عبر الحدود داخل جمهورية مصر العربية.'
  },

  // AMERICAS
  { 
    id: 'ccpa', nameEn: 'CCPA (California)', nameAr: 'قانون كاليفورنيا', region: 'USA', categoryEn: 'Americas', categoryAr: 'الأمريكتين', color: 'orange', 
    descriptionEn: 'California Consumer Privacy Act', descriptionAr: 'قانون خصوصية المستهلك في ولاية كاليفورنيا.',
    simplifiedExplanationEn: 'Right to opt-out of data sale and know what is collected.',
    simplifiedExplanationAr: 'يمنح سكان كاليفورنيا الحق في رفض بيع بياناتهم ومعرفة المعلومات التي تم جمعها عنهم.'
  },
  { 
    id: 'vcdpa', nameEn: 'VCDPA (Virginia)', nameAr: 'فرجينيا (VCDPA)', region: 'USA', categoryEn: 'Americas', categoryAr: 'الأمريكتين', color: 'blue', 
    descriptionEn: 'Virginia Consumer Data Protection Act', descriptionAr: 'قانون حماية بيانات المستهلك في فرجينيا.',
    simplifiedExplanationEn: 'Focuses on data minimization and regular assessments.',
    simplifiedExplanationAr: 'يركز على تقليل جمع البيانات للحد الأدنى ويتطلب تقييمات دورية لحماية البيانات.'
  },
  { 
    id: 'lgpd', nameEn: 'LGPD (Brazil)', nameAr: 'البرازيل (LGPD)', region: 'Brazil', categoryEn: 'Americas', categoryAr: 'الأمريكتين', color: 'green', 
    descriptionEn: 'General Data Protection Law', descriptionAr: 'القانون البرازيلي العام لحماية البيانات.',
    simplifiedExplanationEn: 'Similar to GDPR, standardizes privacy rules in Brazil.',
    simplifiedExplanationAr: 'يشبه القانون الأوروبي، حيث يوحد قواعد الخصوصية في دولة البرازيل.'
  },
  { 
    id: 'pipeda', nameEn: 'PIPEDA (Canada)', nameAr: 'كندا (PIPEDA)', region: 'Canada', categoryEn: 'Americas', categoryAr: 'الأمريكتين', color: 'red', 
    descriptionEn: 'Personal Information Protection Act', descriptionAr: 'قانون حماية المعلومات الشخصية في كندا.',
    simplifiedExplanationEn: 'Applies to private-sector orgs focusing on accountability.',
    simplifiedExplanationAr: 'ينطبق على مؤسسات القطاع الخاص في كندا، ويركز على المساءلة والموافقة.'
  },

  // ASIA & OCEANIA
  { 
    id: 'pipl', nameEn: 'PIPL (China)', nameAr: 'الصين (PIPL)', region: 'China', categoryEn: 'Asia/Oceania', categoryAr: 'آسيا وأوقيانوسيا', color: 'red', 
    descriptionEn: 'Personal Information Protection Law', descriptionAr: 'قانون حماية المعلومات الشخصية في الصين.',
    simplifiedExplanationEn: 'Strict rules for data processing and cross-border transfers.',
    simplifiedExplanationAr: 'قواعد صارمة لمعالجة بيانات المواطنين الصينيين ونقلها خارج الحدود.'
  },
  { 
    id: 'appi', nameEn: 'APPI (Japan)', nameAr: 'اليابان (APPI)', region: 'Japan', categoryEn: 'Asia/Oceania', categoryAr: 'آسيا وأوقيانوسيا', color: 'blue', 
    descriptionEn: 'Act on Protection of Personal Information', descriptionAr: 'قانون حماية المعلومات الشخصية في اليابان.',
    simplifiedExplanationEn: 'Modernized law aligned with EU standards.',
    simplifiedExplanationAr: 'قانون يضمن توافق البيانات مع المعايير الدولية مع الحفاظ على خصوصية المجتمع الياباني.'
  },
  { 
    id: 'australia_privacy', nameEn: 'Privacy Act (AU)', nameAr: 'أستراليا (AU)', region: 'Australia', categoryEn: 'Asia/Oceania', categoryAr: 'آسيا وأوقيانوسيا', color: 'cyan', 
    descriptionEn: 'The Privacy Act 1988', descriptionAr: 'قانون الخصوصية الأسترالي الفيدرالي.',
    simplifiedExplanationEn: 'Evolved framework covering federal agencies and private sectors.',
    simplifiedExplanationAr: 'واحد من أقدم أطر الخصوصية، يغطي جمع البيانات من قبل الهيئات الفيدرالية والخاصة.'
  }
];

export const DATA_CATEGORIES: DataCategory[] = [
  { id: 'location_approx', labelEn: 'Approximate location', labelAr: 'الموقع التقريبي', autoTriggers: ['gdpr', 'ccpa'] },
  { id: 'location_precise', labelEn: 'Precise location', labelAr: 'الموقع الدقيق', autoTriggers: ['gdpr', 'ccpa'] },
  { id: 'pi_name', labelEn: 'Name', labelAr: 'الاسم' },
  { id: 'pi_email', labelEn: 'Email address', labelAr: 'عنوان البريد الإلكتروني' },
  { id: 'pi_user_ids', labelEn: 'User IDs', labelAr: 'معرفات المستخدم' },
  { id: 'pi_address', labelEn: 'Address', labelAr: 'العنوان' },
  { id: 'pi_phone', labelEn: 'Phone number', labelAr: 'رقم الهاتف' },
  { id: 'pi_race', labelEn: 'Race and ethnicity', labelAr: 'العرق والأصل الإثني', autoTriggers: ['gdpr'] },
  { id: 'pi_political', labelEn: 'Beliefs', labelAr: 'المعتقدات السياسية/الدينية', autoTriggers: ['gdpr'] },
  { id: 'pi_sexual', labelEn: 'Sexual orientation', labelAr: 'الميول الجنسية', autoTriggers: ['gdpr'] },
  { id: 'pi_other', labelEn: 'Other personal info', labelAr: 'معلومات شخصية أخرى' },
  { id: 'fin_payment', labelEn: 'User payment info', labelAr: 'معلومات الدفع للمستخدم' },
  { id: 'fin_history', labelEn: 'Purchase history', labelAr: 'سجل المشتريات' },
  { id: 'fin_credit', labelEn: 'Credit score', labelAr: 'التصنيف الائتماني' },
  { id: 'health_medical', labelEn: 'Health info', labelAr: 'المعلومات الصحية', autoTriggers: ['hipaa', 'australia_health'] },
  { id: 'health_fitness', labelEn: 'Fitness info', labelAr: 'معلومات اللياقة البدنية' },
  { id: 'msg_emails', labelEn: 'Emails', labelAr: 'رسائل البريد الإلكتروني' },
  { id: 'msg_sms', labelEn: 'SMS or MMS messages', labelAr: 'رسائل SMS أو MMS' },
  { id: 'media_photos', labelEn: 'Photos', labelAr: 'الصور' },
  { id: 'media_videos', labelEn: 'Videos', labelAr: 'الفيديوهات' },
  { id: 'audio_voice', labelEn: 'Voice recordings', labelAr: 'التسجيلات الصوتية' },
  { id: 'files_docs', labelEn: 'Files and docs', labelAr: 'الملفات والمستندات' },
  { id: 'contacts', labelEn: 'Contacts', labelAr: 'جهات الاتصال' },
  { id: 'perf_crash', labelEn: 'Crash logs', labelAr: 'سجلات الأعطال' },
  { id: 'perf_diag', labelEn: 'Diagnostics', labelAr: 'التشخيصات' },
  { id: 'device_ids', labelEn: 'Device or other IDs', labelAr: 'معرفات الأجهزة' }
];

export const THIRD_PARTIES: { id: string, name: string, category: string }[] = [
  { id: 'admob', name: 'Google AdMob', category: 'Ad Networks' },
  { id: 'adsense', name: 'Google AdSense', category: 'Ad Networks' },
  { id: 'meta_audience', name: 'Meta Audience Network', category: 'Ad Networks' },
  { id: 'unity_ads', name: 'Unity Ads', category: 'Ad Networks' },
  { id: 'google_analytics', name: 'Google Analytics', category: 'Analytics' },
  { id: 'firebase', name: 'Firebase Analytics', category: 'Analytics' },
  { id: 'stripe', name: 'Stripe Payments', category: 'Payments' },
  { id: 'paypal', name: 'PayPal Payments', category: 'Payments' }
];

export const DISCLAIMER_TYPES = [
  { 
    id: 'medical', 
    labelEn: 'Medical Disclaimer', 
    labelAr: 'إخلاء مسؤولية طبي', 
    icon: 'ShieldCheck', 
    descEn: 'Clarifies that content is for informational purposes only and not professional medical advice.', 
    descAr: 'يوضح أن المحتوى للأغراض الإعلامية فقط وليس نصيحة طبية متخصصة.' 
  },
  { 
    id: 'financial', 
    labelEn: 'Financial Disclaimer', 
    labelAr: 'إخلاء مسؤولية مالي', 
    icon: 'CreditCard', 
    descEn: 'States that information does not constitute financial or investment advice.', 
    descAr: 'ينص على أن المعلومات لا تشكل نصيحة مالية أو استثمارية.' 
  },
  { 
    id: 'accuracy', 
    labelEn: 'Accuracy Disclaimer', 
    labelAr: 'إخلاء مسؤولية الدقة', 
    icon: 'AlertTriangle', 
    descEn: 'Disclaims responsibility for errors, completeness, or timeliness of the information.', 
    descAr: 'يخلي المسؤولية عن الأخطاء أو اكتمال المعلومات أو توقيتها.' 
  },
  { 
    id: 'ai_output', 
    labelEn: 'AI Content', 
    labelAr: 'محتوى الذكاء الاصطناعي', 
    icon: 'Bot', 
    descEn: 'Informs users that content is generated by AI and should be verified independently.', 
    descAr: 'يخبر المستخدمين أن المحتوى تم توليده بواسطة الذكاء الاصطناعي ويجب التحقق منه بشكل مستقل.' 
  },
  { 
    id: 'external_links', 
    labelEn: 'External Links', 
    labelAr: 'روابط خارجية', 
    icon: 'Link2', 
    descEn: 'States that we are not responsible for the content or practices of third-party websites.', 
    descAr: 'ينص على أننا لسنا مسؤولين عن محتوى أو ممارسات مواقع الأطراف الثالثة.' 
  },
  { 
    id: 'no_warranty', 
    labelEn: 'No Warranty', 
    labelAr: 'بدون ضمانات', 
    icon: 'Scale', 
    descEn: 'The service is provided on an "as is" and "as available" basis without any warranties.', 
    descAr: 'يتم تقديم الخدمة على أساس "كما هي" و "كما تتوفر" دون أي ضمانات.' 
  }
];

export const UI_STRINGS = {
  en: {
    title: 'Global Privacy Architect',
    subtitle: 'Generate legally-compliant privacy policies using atomic logic.',
    next: 'Next Step',
    back: 'Previous',
    generate: 'Build My Policy',
    appName: 'App/Website Name',
    appUrl: 'Website URL',
    logoUrl: 'Logo URL (Optional)',
    contactEmail: 'Contact Email',
    devName: 'Developer/Entity Name',
    entityType: 'Entity Type',
    appCategory: 'Policy Objective / Category',
    dataTypes: 'What data do you collect?',
    thirdParties: 'Services & Advertising',
    selectLaws: 'Compliance Targets',
    disclaimerTitle: 'Full Legal Disclaimer',
    socialTitle: 'Social Media Links',
    results: 'Final Policy Draft',
    copyText: 'Copy Plain Text',
    copyHtml: 'Copy HTML Code',
    success: 'Copied to clipboard!',
    stepInfo: 'Identity & Objective',
    stepAudience: 'Audience & Features',
    stepData: 'Data Collection',
    stepThird: 'Ads & Partners',
    stepLaws: 'Legal Jurisdictions',
    stepSocial: 'Social Presence',
    stepDisclaimer: 'Legal Disclaimers',
    stepExport: 'Export',
    featuresTitle: 'App Features',
    audienceTitle: 'Target Regions',
    lastUpdated: 'Last Updated',
    simplifiedHeader: 'Simplified Legal Insight',
    close: 'Close'
  },
  ar: {
    title: 'باني سياسات الخصوصية الشامل',
    subtitle: 'توليد سياسات متوافقة قانونياً باستخدام نظام الكتل الذكي.',
    next: 'الخطوة التالية',
    back: 'السابق',
    generate: 'بناء السياسة الآن',
    appName: 'اسم التطبيق/الموقع',
    appUrl: 'رابط الموقع',
    logoUrl: 'رابط شعار التطبيق (اختياري)',
    contactEmail: 'بريد التواصل',
    devName: 'اسم المطور/الجهة',
    entityType: 'نوع الكيان',
    appCategory: 'هدف السياسة / التصنيف',
    dataTypes: 'ما هي البيانات التي تجمعها؟',
    thirdParties: 'الخدمات والشبكات الإعلانية',
    selectLaws: 'القوانين المستهدفة',
    disclaimerTitle: 'إخلاء المسؤولية الكاملة',
    socialTitle: 'روابط التواصل الاجتماعي',
    results: 'مسودة السياسة النهائية',
    copyText: 'نسخ النص العادي',
    copyHtml: 'نسخ كود HTML',
    success: 'تم النسخ بنجاح!',
    stepInfo: 'الهوية والهدف',
    stepAudience: 'الجمهور والميزات',
    stepData: 'جمع البيانات',
    stepThird: 'الإعلانات والشركاء',
    stepLaws: 'الولايات القانونية',
    stepSocial: 'الحضور الاجتماعي',
    stepDisclaimer: 'إخلاء المسؤولية',
    stepExport: 'التصدير',
    featuresTitle: 'ميزات التطبيق',
    audienceTitle: 'المناطق المستهدفة',
    lastUpdated: 'آخر تحديث',
    simplifiedHeader: 'نظرة قانونية مبسطة',
    close: 'إغلاق'
  }
};
