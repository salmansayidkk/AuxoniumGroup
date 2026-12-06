// English / Arabic for the site chrome and key headings. English is the source in the HTML;
// Arabic strings are applied with textContent only, and RTL is set on <html>.
const AR = {
  skip: 'تخطَّ إلى المحتوى',
  'nav.services': 'الخدمات',
  'nav.projects': 'المشاريع',
  'nav.pricing': 'الأسعار',
  'nav.book': 'احجز زيارة',
  'nav.contact': 'تواصل معنا',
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
  'hero.title': 'أربع خدمات. مقاول واحد.',
  'hero.lede': 'تقنية المعلومات والتكييف والكهرباء والتشطيبات للمكاتب والفلل والمحلات والمباني في الإمارات السبع. فريق واحد من المعاينة حتى التسليم.',
  'fact.projects': 'مشروعاً منجزاً',
  'fact.emirates': 'إمارات نغطيها',
  'fact.emergency': 'خدمة طوارئ',
  'services.title': 'اختر الخدمة التي تحتاجها',
  'services.lede': 'لكل خدمة متخصصوها ومعاييرها، بعقد واحد وجهة تواصل واحدة.',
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
  'contact.title': 'أخبرنا عن العمل المطلوب',
  'contact.lede': 'نرد خلال ساعتين في أوقات العمل. للحالات العاجلة راسلنا على واتساب أو اتصل.',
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
