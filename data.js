// ===== Edit this file to update the site. Prices are in Saudi riyals. =====

// Leave a value as '' and the site shows it as "coming soon" (no broken links).
const SITE = {
  address: { ar: 'طريق الأمير نايف بن عبدالعزيز الفرعي، الفيصلية، المدينة المنورة 42351 (DMMF6793)', en: 'Prince Nayef bin Abdulaziz Branch Road, Al Faisaliyah, Madinah 42351 (DMMF6793)' },
  hours:   { ar: 'مفتوح 24 ساعة، طوال أيام الأسبوع', en: 'Open 24 hours, every day' },
  phone:   '',            // e.g. '+9665XXXXXXXX'
  mapUrl:  'https://share.google/ylz5DzQ8yKLSTGZoM',            // Google Maps "Share" link
  social: { instagram: '', snapchat: '', tiktok: '', x: '', whatsapp: '' } // full URLs
};

const REFILL = 5;

const CUPS = [
  { ar: 'كاسة صغيرة', en: 'Small glass' },
  { ar: 'كاسة كبيرة', en: 'Large glass' },
  { ar: 'ورقي صغير', en: 'Small to-go' },
  { ar: 'ورقي كبير', en: 'Large to-go' }
];
const SIZES = [{ ar: 'صغير', en: 'Small' }, { ar: 'كبير', en: 'Large' }];

const CATEGORIES = [
  { id: 'hot',    ar: 'الشاهي والسحلب', en: 'Tea & sahlab' },
  { id: 'coffee', ar: 'القهوة',          en: 'Coffee' },
  { id: 'summer', ar: 'مشروبات صيفية',  en: 'Summer drinks' },
  { id: 'snack',  ar: 'سناكات',          en: 'Snacks' }
];

// art: which illustration to draw. feature: shown in the highlights section.
const MENU = [
  { id:'red',   cat:'hot', ar:'شاهي أحمر', en:'Red tea',   cal:'2',       opts:CUPS, prices:[7,8,6,8],     art:'red',    feature:true },
  { id:'green', cat:'hot', ar:'شاهي أخضر', en:'Green tea', cal:'1',       opts:CUPS, prices:[7,8,6,8],     art:'green' },
  { id:'sahlab',cat:'hot', ar:'سحلب',       en:'Sahlab',    cal:'250–300', opts:CUPS, prices:[14,16,13,15], art:'sahlab', winter:true, feature:true },
  { id:'teaflask', cat:'hot', ar:'ترمس شاي',   en:'Tea flask', cal:'',        prices:[35],         art:'teaflask', feature:true },

  { id:'arabic',     cat:'coffee', ar:'قهوة عربية (ترمس)', en:'Arabic coffee (flask)',  cal:'', prices:[50], art:'dallah', feature:true },
  { id:'milkcoffee', cat:'coffee', ar:'قهوة بالحليب',      en:'Coffee with milk',       cal:'', prices:[12], art:'milkcoffee' },
  { id:'turkish',    cat:'coffee', ar:'قهوة تركي',         en:'Turkish coffee',         cal:'', prices:[10], art:'turkish' },
  { id:'turkishbig', cat:'coffee', ar:'قهوة تركي (ترمس)',  en:'Turkish coffee (flask)', cal:'', prices:[50], art:'flask' },

  { id:'iced',  cat:'summer', ar:'آيس تي',          en:'Iced tea',   cal:'110', opts:SIZES, prices:[10,15], art:'iced' },
  { id:'lemon', cat:'summer', ar:'ليمون بالنعناع',  en:'Lemon mint', cal:'54',  opts:SIZES, prices:[10,15], art:'lemon' },
  { id:'melon', cat:'summer', ar:'حبحب',            en:'Watermelon', cal:'90',  opts:SIZES, prices:[10,15], art:'melon' },
  { id:'karkade',cat:'summer',ar:'كركديه',          en:'Hibiscus',   cal:'120', opts:SIZES, prices:[10,15], art:'karkade' },

  { id:'hais',    cat:'snack', ar:'حيسه',            en:'Hais',           cal:'250', prices:[15], art:'hais', winter:true },
  { id:'cake',    cat:'snack', ar:'انجليش كيك',      en:'English cake',   cal:'390', prices:[8],  art:'cake' },
  { id:'croissant',cat:'snack',ar:'كرواسون',         en:'Croissant',      cal:'230', prices:[8],  art:'croissant' },
  { id:'nuts',    cat:'snack', ar:'مكسرات',          en:'Nuts',           cal:'220', prices:[7],  art:'nuts' }
];
