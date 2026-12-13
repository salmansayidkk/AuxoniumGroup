// English / Arabic for the site chrome and key headings. English is the source in the HTML;
// Arabic strings are applied with textContent only, and RTL is set on <html>.
const AR = {
  'explorer.help': 'اسحب للدوران · مرر للتكبير · استخدم الأسهم للدوران و + / − للتكبير',
  'explorer.intro': 'تصور تفاعلي لخدماتنا. اسحب للدوران واستخدم التمرير أو إصبعين للتكبير.',
  'explorer.title': 'استكشف المكتب المتكامل.',
  'explorer.eyebrow': 'أوكسونيوم / تصور تفاعلي',
  'explorer.open': 'استكشف التصور التفاعلي ثلاثي الأبعاد',
  'model.loading': 'جارٍ تجهيز المكتب التفاعلي…',
  'model.fallback': 'العرض ثلاثي الأبعاد غير متاح على هذا الجهاز. يتم عرض صورة توضيحية بدلاً منه.',
  'model.office': 'عرض المكتب',
  'model.systems': 'عرض البنية التحتية',
  'model.all': 'جميع الخدمات',
  'model.help': 'اسحب للاستكشاف · اختر خدمة لعرض تفاصيلها',
  'model.reset': 'إعادة العرض',
  'model.play': 'تشغيل الحركة',
  'model.pause': 'إيقاف الحركة',
  'hero.ac': 'التكييف',
  'hero.cta': 'أخبرنا بما تحتاجه',
  'hero.caption': 'رؤية متكاملة — تصور توضيحي لخبراتنا.',
  'hero.visualLabel': 'كل تفصيل يعمل بتناغم.',
  'digital.title': 'حضور استثنائي. عمل أكثر ذكاءً.',
  'digital.location': 'في الإمارات. حلول مصممة لأعمالك.',
  'digital.explore': 'اكتشف خدماتنا ↓',
  'digital.start': 'لنصنع شيئاً مميزاً',
  'digital.eyebrow': 'مساحات وتقنية. كل شيء مترابط.',
  'nav.digital': 'المواقع والتطبيقات',
  skip: 'تخطَّ إلى المحتوى',
  'nav.services': 'الخدمات',
  'nav.projects': 'المشاريع',
  'nav.pricing': 'الأسعار',
  'nav.book': 'احجز زيارة',
  'nav.contact': 'تواصل معنا',
  'trade.automation': 'الأتمتة ووكلاء الذكاء الاصطناعي',
  'trade.it': 'حلول تقنية المعلومات',
  'trade.ac': 'صيانة وتركيب المكيفات',
  'trade.electrical': 'الأعمال الكهربائية',
  'trade.fitout': 'التشطيبات الداخلية',
  'cta.whatsapp': 'راسلنا على واتساب',
  'cta.call': 'اتصل',
  'cta.quote': 'عرض سعر',
  'cta.requestQuote': 'اطلب عرض سعر',
  'cta.view': 'تفاصيل الخدمة',
  'cta.start': 'ابدأ الآن',
  'cta.contact': 'تواصل معنا',
  'hero.title': 'مساحتك. أنظمتك. شريك واحد.',
  'hero.lede': 'من المساحات التي تعمل فيها إلى الأنظمة التي تعتمد عليها. حلول تقنية المعلومات والمواقع والتطبيقات والتكييف والكهرباء والتشطيبات، مع أوكسونيوم في جميع أنحاء الإمارات.',
  'fact.projects': 'مشروعاً منجزاً',
  'fact.emirates': 'إمارات نغطيها',
  'fact.emergency': 'خدمة طوارئ',
  'services.title': 'خبرات تجمع كل ما تحتاجه.',
  'services.lede': 'للمساحات التي تستخدمها كل يوم: البنية التحتية التقنية والتكييف والكهرباء والتشطيبات في الإمارات السبع.',
  'bands.title': 'العمل في الموقع',
  'bands.lede': 'كيف تبدو كل خدمة على أرض الواقع، من غرفة الخوادم إلى السقف المعلّق.',
  'standards.title': 'كيف ننفّذ كل عمل',
  'projects.title': 'أعمال منجزة',
  'projects.lede': 'أربعة من أكثر من 45 مشروعاً أنجزناها في الإمارات.',
  'projects.all': 'كل المشاريع',
  'pricing.title': 'باقات تقنية المعلومات',
  'pricing.lede': 'أسعار تبدأ من، وتُعدَّل حسب موقعك. أعمال التكييف والكهرباء والتشطيبات تُسعَّر بعد المعاينة.',
  'plan.title': 'خطّط لعملك',
  'plan.lede': 'احصل على تقدير تقريبي للتكلفة أو اختر موعداً للمعاينة. يصلنا الطلب عبر واتساب.',
  'estimate.title': 'تقدير تقريبي',
  'booking.title': 'احجز زيارة معاينة',
  'areas.title': 'في الإمارات السبع',
  'contact.title': 'لنبنِ فصلك القادم.',
  'contact.lede': 'أخبرنا بفكرتك وأعمالك وأهدافك. تفضل الحديث مباشرة؟ تواصل معنا عبر واتساب أو الهاتف.',
  'form.title': 'اطلب عرض سعر',
  'form.send': 'أرسل الطلب',
  'footer.line': 'مقاول واحد لتقنية المعلومات والتكييف والكهرباء والتشطيبات في الإمارات السبع.',
  'footer.company': 'الشركة',
  'footer.reach': 'تواصل',
  'footer.coverage': 'دبي، أبوظبي، الشارقة، عجمان، الفجيرة، رأس الخيمة، أم القيوين',
  'dock.title': 'تحدث مع أوكسونيوم',
  'dock.sub': 'اختر الخدمة وسيفتح واتساب برسالتك جاهزة.',
  'dock.urgent': 'طلب طارئ',
  'dock.foot': 'يفتح واتساب. لا يُرسل شيء حتى تضغط إرسال.',
  'dock.btn': 'تحدث على واتساب',
};

const KEY = 'aux-lang';
const originals = new WeakMap();

function apply(lang) {
  const html = document.documentElement;
  html.lang = lang;
  html.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    // keep the English nodes (including inline emphasis) so switching back is lossless
    if (!originals.has(el)) originals.set(el, [...el.childNodes].map((n) => n.cloneNode(true)));
    const k = el.dataset.i18n;
    if (lang === 'ar' && AR[k]) el.textContent = AR[k];
    else el.replaceChildren(...originals.get(el).map((n) => n.cloneNode(true)));
  });
  document.querySelectorAll('.lang-toggle button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
}

export function initI18n() {
  let saved = 'en';
  try { saved = localStorage.getItem(KEY) === 'ar' ? 'ar' : 'en'; } catch { /* storage blocked */ }
  if (saved === 'ar') apply('ar');
  document.querySelectorAll('.lang-toggle button').forEach((b) => b.addEventListener('click', () => {
    const lang = b.dataset.lang === 'ar' ? 'ar' : 'en';
    apply(lang);
    try { localStorage.setItem(KEY, lang); } catch { /* ignore */ }
  }));
}
