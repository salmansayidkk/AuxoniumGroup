// Build-time HTML renderer for shared chrome and data-driven sections.
// Runs in Node inside the Vite pipeline; the output is plain static HTML.
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const services = JSON.parse(readFileSync(resolve(root, 'content/services.json'), 'utf8'));

export const SITE = {
  url: 'https://www.auxonium.com',
  phone: '+971563536545',
  phoneDisplay: '+971 56 353 6545',
  wa: '971563536545',
  email: 'info@auxonium.com',
  legal: 'Auxonium General Contracting LLC - S.P.C',
};

export const TRADES = [
  { key: 'it', code: 'AX-IT', name: 'IT Solutions', page: 'it-services.html', blurb: 'Office IT, networks, servers, cloud, security and support contracts.', points: ['Office setup and structured cabling', 'Microsoft 365, Azure and AWS', 'CCTV, access control and SOC', 'AMC and remote support'], material: 'OS2 fibre patch lead' },
  { key: 'ac', code: 'AX-AC', name: 'AC Mechanics', page: 'ac-services.html', blurb: 'Installation, maintenance and repair, from villa splits to VRF.', points: ['Split, ducted, cassette, VRF/VRV', 'Preventive maintenance plans', 'Emergency repairs and gas refill', 'Ducting and air quality'], material: 'Copper refrigerant line' },
  { key: 'electrical', code: 'AX-EL', name: 'Electrical Works', page: 'electrical-services.html', blurb: 'Wiring, panels, lighting and certified testing for any property.', points: ['Wiring and panel works', 'Lighting and LED retrofits', 'Emergency call-outs', 'Compliance testing and certificates'], material: 'Copper busbar' },
  { key: 'fitout', code: 'AX-FO', name: 'Fit-out', page: 'fitout-services.html', blurb: 'Design to handover for offices, retail, F&B and homes.', points: ['Interior design and space planning', 'Gypsum ceilings and bulkheads', 'Glass and partition systems', 'Flooring, joinery and painting'], material: 'Gypsum tile and fluted glass' },
];

// Automation & AI agents: a service page of its own, kept out of TRADES so the four-trade
// strip, bands and counts on the home page stay as they are.
export const AUTOMATION = { key: 'automation', code: 'AX-AU', name: 'Automation & AI Agents', page: 'automation-services.html', blurb: 'n8n workflows, custom AI agents, Hermes agents, CRM workflows and custom software.' };
const SERVICE_PAGES = [...TRADES, AUTOMATION];

export const PROJECTS = [
  { code: 'SHT-01', trade: 'it', tradeName: 'IT Solutions', title: 'Office IT setup', place: 'Business Bay, Dubai', summary: 'Complete network infrastructure for a working office.', scope: ['50+ workstations deployed', 'Servers configured', 'CCTV installed', 'Network infrastructure end to end'] },
  { code: 'SHT-02', trade: 'ac', tradeName: 'AC Mechanics', title: 'Central AC installation', place: 'Al Ain', summary: '120 TR VRF system for an eight-floor commercial building.', scope: ['120 TR cooling capacity', 'VRF system', 'Eight floors served', 'Commercial building'] },
  { code: 'SHT-03', trade: 'electrical', tradeName: 'Electrical Works', title: 'Industrial electrical', place: 'Ras Al Khaimah', summary: 'Three-phase power distribution for a manufacturing facility.', scope: ['3-phase power distribution', 'Manufacturing facility', 'Industrial installation'] },
  { code: 'SHT-04', trade: 'it', tradeName: 'IT Solutions', title: 'Cloud migration', place: 'Dubai', summary: 'AWS infrastructure with hybrid connectivity and backup.', scope: ['AWS infrastructure', 'Hybrid connectivity', 'Backup configured'] },
];

// ---------- photography: royalty-free Pexels photos, self-hosted in public/photos (see PHOTO-CREDITS.md) ----------
// Wide headers have -1800/-900 files (16:9); cards have -800/-480 files (4:3).
const TRADE_PHOTO = {
  it: { key: 'generated-it-hero', alt: 'Illustrative image of organised servers, network switches and patch panels adjoining an office' },
  ac: { key: 'generated-ac-hero', alt: 'Illustrative image of a technician with a tablet checking a row of rooftop AC condensers above a city skyline at dusk' },
  electrical: { key: 'generated-el-hero', alt: 'Illustrative image of an open main distribution board with neatly dressed colour-coded wiring and a gloved hand holding a voltage tester' },
  fitout: { key: 'generated-fo-hero', alt: 'Illustrative image of a finished office fit-out with glass partition meeting rooms, a fluted timber reception desk and a cove-lit ceiling' },
};
const ITEM_PHOTO = {
  'AX-IT-01': ['generated-it-office', 'Illustrative image of office workstations beside a managed IT equipment rack'],
  'AX-IT-02': ['it-network', 'Fibre patch leads in a network rack'],
  'AX-IT-03': ['it-servers', 'Rows of server cabinets in a data room'],
  'AX-IT-04': ['generated-it-backup', 'Illustrative image of technician checking a restore with NAS storage and backup drives'],
  'AX-IT-05': ['it-hardware', 'Technician working on computer hardware'],
  'AX-IT-06': ['generated-it-email', 'Illustrative image of administrator configuring business email at an office workstation'],
  'AX-IT-07': ['it-m365', 'Team working on laptops in a meeting'],
  'AX-IT-08': ['generated-it-azure', 'Illustrative image of engineer managing server infrastructure with a laptop'],
  'AX-IT-09': ['generated-it-aws', 'Illustrative image of technician inspecting servers in a data centre aisle'],
  'AX-IT-10': ['generated-it-hybrid', 'Illustrative image of network engineer connecting office equipment to a managed switch'],
  'AX-IT-11': ['generated-it-cost', 'Illustrative image of consultant and manager reviewing cloud resource costs'],
  'AX-IT-12': ['generated-it-automation', 'Illustrative image of operations specialist working with workflow automation software'],
  'AX-IT-13': ['it-marketing', 'Team planning a campaign on a board'],
  'AX-IT-14': ['generated-it-security', 'Illustrative image of security engineer reviewing endpoint protection and alerts'],
  'AX-IT-15': ['generated-it-soc', 'Illustrative image of an analyst reviewing security incident and endpoint monitoring dashboards'],
  'AX-IT-16': ['it-cctv', 'Dome CCTV camera on a wall'],
  'AX-IT-17': ['it-access', 'Fingerprint access control reader beside a door'],
  'AX-IT-18': ['it-amc', 'Technician servicing a computer'],
  'AX-IT-19': ['it-remote', 'Headset resting on a laptop for remote support'],
  'AX-AC-01': ['ac-install', 'Technician installing an outdoor AC unit'],
  'AX-AC-02': ['ac-maint', 'Pressure gauges connected during AC servicing'],
  'AX-AC-03': ['ac-emergency', 'Technician repairing an AC coil on site'],
  'AX-AC-04': ['ac-duct', 'Supply air ductwork under a ceiling'],
  'AX-AC-05': ['ac-commercial', 'Commercial rooftop HVAC plant'],
  'AX-AC-06': ['ac-residential', 'Split AC outdoor unit on a house wall'],
  'AX-EL-01': ['el-wiring', 'Electrician working inside a panel'],
  'AX-EL-02': ['el-lighting', 'Pendant lights over a workspace'],
  'AX-EL-03': ['el-emergency', 'Electrician isolating a circuit breaker'],
  'AX-EL-04': ['el-commercial', 'Electrician testing a commercial control panel'],
  'AX-EL-05': ['el-residential', 'Fitting a wall socket'],
  'AX-EL-06': ['el-compliance', 'Multimeter test on electrical equipment'],
  'AX-FO-01': ['fo-design', 'Designer sketching a floor plan'],
  'AX-FO-02': ['fo-gypsum', 'Installer working on a gypsum ceiling'],
  'AX-FO-03': ['fo-glass', 'Glass partition meeting rooms'],
  'AX-FO-04': ['fo-floor', 'Installer laying timber flooring'],
  'AX-FO-05': ['fo-paint', 'Painter finishing a wall'],
  'AX-FO-06': ['fo-mep', 'Exposed services pipework above a ceiling'],
};
const HERO_TILE = {
  it: ['it-network', 'Fibre patch leads in a network rack'],
  ac: ['ac-install', 'Technician installing an outdoor AC unit'],
  electrical: ['el-wiring', 'Electrician working inside a distribution panel'],
  fitout: ['fo-glass', 'Glass partition meeting rooms in a finished office'],
};
const PLATE_PHOTO = {
  it: ['it-servers', 'Rows of server cabinets in a data room'],
  ac: ['generated-ac-card', 'Illustrative image of a technician with a tablet checking rooftop AC condensers'],
  electrical: ['generated-el-card', 'Illustrative image of a gloved hand testing an open distribution board with colour-coded wiring'],
  fitout: ['generated-fo-card', 'Illustrative image of an office reception with a fluted timber desk beside glass partition meeting rooms'],
};
const PROJECT_PHOTO = {
  'SHT-01': ['pj-office', 'Open-plan office with workstations'],
  'SHT-02': ['pj-ac', 'Rooftop AC units on a commercial building'],
  'SHT-03': ['pj-elec', 'Electrician working on an industrial panel'],
  'SHT-04': ['pj-cloud', 'Server cabinets in a data centre'],
};
const photoExtension = key => key.startsWith('generated-') ? 'jpg' : 'webp';
const wideImg = (key, alt, sizes, extra = 'loading="lazy"') => `<img src="/photos/${key}-1800.${photoExtension(key)}" srcset="/photos/${key}-900.${photoExtension(key)} 900w, /photos/${key}-1800.${photoExtension(key)} 1800w" sizes="${sizes}" width="1800" height="1013" alt="${esc(alt)}" ${extra} decoding="async">`;
const cardImg = (key, alt, sizes) => key.startsWith('diagram-') ? `<img src="/illustrations/it-${key.slice(8)}.svg" width="800" height="600" alt="${esc(alt)}" loading="lazy" decoding="async">` : `<img src="/photos/${key}-800.${photoExtension(key)}" srcset="/photos/${key}-480.${photoExtension(key)} 480w, /photos/${key}-800.${photoExtension(key)} 800w" sizes="${sizes}" width="800" height="600" alt="${esc(alt)}" loading="lazy" decoding="async">`;

export const esc = (s = '') => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
export const wa = (text) => `https://wa.me/${SITE.wa}?text=${encodeURIComponent(text)}`;

// ---------- icons: one authored set, 1.6 stroke on a 24 grid ----------
export const sprite = `<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false">
<symbol id="i-wa" viewBox="0 0 24 24"><path fill="currentColor" d="M12 2.2a9.7 9.7 0 0 0-8.4 14.6L2.3 21.7l5-1.3A9.7 9.7 0 1 0 12 2.2Zm0 17.7c-1.5 0-2.9-.4-4.1-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8 8 0 1 1 12 19.9Zm4.4-6c-.2-.1-1.4-.7-1.7-.8-.2-.1-.4-.1-.5.1l-.8 1c-.1.2-.3.2-.5.1a6.6 6.6 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.5-.4h-.5a.9.9 0 0 0-.6.3 2.7 2.7 0 0 0-.9 2c0 1.2.9 2.4 1 2.5.1.2 1.7 2.7 4.2 3.8 1.6.7 2.2.7 3 .6.5-.1 1.4-.6 1.6-1.1.2-.6.2-1 .1-1.1l-.5-.3Z"/></symbol>
<symbol id="i-phone" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" d="M5 3.5h3.2l1.6 4.3-2.1 1.4a11 11 0 0 0 5.1 5.1l1.4-2.1 4.3 1.6V17a2.5 2.5 0 0 1-2.7 2.5C9.6 19 5 14.4 4.5 8.2A2.5 2.5 0 0 1 5 3.5Z"/></symbol>
<symbol id="i-mail" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="5" width="18" height="14" rx="1.5"/><path d="m3.5 6 8.5 7 8.5-7"/></g></symbol>
<symbol id="i-pin" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 21s-6.5-6-6.5-11a6.5 6.5 0 0 1 13 0c0 5-6.5 11-6.5 11Z"/><circle cx="12" cy="10" r="2.3"/></g></symbol>
<symbol id="i-arrow" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="1.6" d="M4 12h15m-5-5 5 5-5 5"/></symbol>
<symbol id="i-down" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="1.8" d="m6 9 6 6 6-6"/></symbol>
<symbol id="i-menu" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="1.6" d="M3 7h18M3 12h18M3 17h18"/></symbol>
<symbol id="i-close" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="1.6" d="m5 5 14 14M19 5 5 19"/></symbol>
<symbol id="i-quote" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-width="1.6"><path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5M9 12h7M9 16h5"/></g></symbol>
<symbol id="i-sheet" viewBox="0 0 54 54"><g fill="none" stroke="currentColor" stroke-width="1.2"><rect x="1" y="1" width="52" height="52"/><path d="M1 40h52M27 40v13M10 10l34 22M10 32l34-22"/></g></symbol>
</svg>`;

const icon = (id, cls = '') => `<svg class="${cls}" aria-hidden="true" focusable="false"><use href="#i-${id}"/></svg>`;
export { icon };

// ---------- header ----------
export function header(active) {
  const isSvc = SERVICE_PAGES.some((t) => t.page === active);
  const navLink = (href, label, key) => `<li><a class="nav__link" href="${href}" data-i18n="${key}"${href === active ? ' aria-current="page"' : ''}>${label}</a></li>`;
  return `${sprite}
<a class="skip" href="#main" data-i18n="skip">Skip to content</a>
<header class="site-header">
  <div class="wrap site-header__bar">
    <a class="brand" href="/" aria-label="Auxonium home">
      <img src="/logo.jpg" width="40" height="40" alt="">
      <span><span class="brand__name">Auxonium</span><span class="brand__sub">General Contracting</span></span>
    </a>
    <nav class="nav" aria-label="Main">
      <ul class="nav__list">
        <li class="nav__drop">
          <button class="nav__trigger" type="button" aria-expanded="false" aria-controls="svc-panel"${isSvc ? ' data-current="true"' : ''}><span data-i18n="nav.services">Services</span>${icon('down')}</button>
          <div class="nav__panel" id="svc-panel">
            ${SERVICE_PAGES.map((t) => `<a href="/${t.page}"${t.page === active ? ' aria-current="page"' : ''}><span class="code">${t.code}</span><strong data-i18n="trade.${t.key}">${esc(t.name)}</strong><span>${t.blurb}</span></a>`).join('')}
          </div>
        </li>
        ${navLink('/portfolio-gallery.html', 'Projects', 'nav.projects')}
        ${navLink('/#digital', 'Web & Apps', 'nav.digital')}
        ${navLink('/#book', 'Book a visit', 'nav.book')}
        ${navLink('/#contact', 'Contact', 'nav.contact')}
      </ul>
    </nav>
    <div class="lang-toggle" role="group" aria-label="Language">
      <button type="button" data-lang="en" aria-pressed="true">EN</button>
      <button type="button" data-lang="ar" aria-pressed="false" lang="ar">عربي</button>
    </div>
    <a class="btn btn--primary btn--sm header-cta" href="${wa('Hi Auxonium, I would like to discuss a job.')}" target="_blank" rel="noopener" data-wa>${icon('wa')}<span data-i18n="cta.whatsapp">WhatsApp us</span></a>
    <button class="menu-btn" type="button" aria-expanded="false" aria-controls="menu-sheet" aria-label="Open menu">${icon('menu')}</button>
  </div>
</header>
<div class="sheet" id="menu-sheet" aria-label="Menu">
  ${SERVICE_PAGES.map((t) => `<a href="/${t.page}"><span data-i18n="trade.${t.key}">${esc(t.name)}</span><span class="code">${t.code}</span></a>`).join('')}
  <a href="/portfolio-gallery.html"><span data-i18n="nav.projects">Projects</span></a>
  <a href="/#digital"><span data-i18n="nav.digital">Websites &amp; Apps</span></a>
  <a href="/#book"><span data-i18n="nav.book">Book a visit</span></a>
  <a href="/#contact"><span data-i18n="nav.contact">Contact</span></a>
  <a class="btn btn--primary" href="${wa('Hi Auxonium, I would like to discuss a job.')}" target="_blank" rel="noopener">${icon('wa')}<span data-i18n="cta.whatsapp">WhatsApp us</span></a>
</div>`;
}

// ---------- footer + dock + action bar ----------
export function footer() {
  const year = '<span data-year>2026</span>';
  return `<footer class="site-footer">
  <div class="wrap">
    <div class="footer-block">
      <div>
        <div class="footer-brand"><img src="/logo.jpg" width="44" height="44" alt="" loading="lazy"><strong>Auxonium</strong></div>
        <p data-i18n="footer.line">One contractor for IT, AC, electrical and fit-out across all seven Emirates.</p>
      </div>
      <div>
        <h2 data-i18n="nav.services">Services</h2>
        <ul><li><a href="/#digital" data-i18n="nav.digital">Websites &amp; Apps</a></li><li><a href="/${AUTOMATION.page}" data-i18n="trade.automation">Automation &amp; AI Agents</a></li>${TRADES.map((t) => `<li><a href="/${t.page}" data-i18n="trade.${t.key}">${t.name}</a></li>`).join('')}</ul>
      </div>
      <div>
        <h2 data-i18n="footer.company">Company</h2>
        <ul>
          <li><a href="/portfolio-gallery.html" data-i18n="nav.projects">Projects</a></li>
          <li><a href="/#pricing" data-i18n="nav.pricing">Pricing</a></li>
          <li><a href="/#book" data-i18n="nav.book">Book a visit</a></li>
          <li><a href="/#contact" data-i18n="nav.contact">Contact</a></li>
        </ul>
      </div>
      <div>
        <h2 data-i18n="footer.reach">Reach us</h2>
        <ul>
          <li><a href="tel:${SITE.phone}" class="num" dir="ltr">${SITE.phoneDisplay}</a></li>
          <li><a href="mailto:${SITE.email}">${SITE.email}</a></li>
          <li data-i18n="footer.coverage">Dubai, Abu Dhabi, Sharjah, Ajman, Fujairah, Ras Al Khaimah, Umm Al Quwain</li>
        </ul>
      </div>
    </div>
    <div class="footer-legal">
      <span>&copy; ${year} ${SITE.legal}</span>
      <span>auxonium.com</span>
    </div>
  </div>
</footer>
<div class="dock">
  <div class="dock__panel" id="dock-panel" role="region" aria-label="Start a WhatsApp chat">
    <header><strong data-i18n="dock.title">Chat with Auxonium</strong><span data-i18n="dock.sub">Choose a service and start a conversation on WhatsApp.</span></header>
    <ul>
      <li><a href="${wa('Hi Auxonium, I would like to discuss a website or app project.')}" target="_blank" rel="noopener"><span data-i18n="nav.digital">Websites &amp; Apps</span>${icon('arrow', 'flip')}</a></li>
      <li><a href="${wa('Hi Auxonium, I would like to discuss automation or an AI agent for my business.')}" target="_blank" rel="noopener"><span data-i18n="trade.automation">Automation &amp; AI Agents</span><span class="code">${AUTOMATION.code}</span></a></li>
      ${TRADES.map((t) => `<li><a href="${wa(`Hi Auxonium, I need help with ${t.name}.`)}" target="_blank" rel="noopener"><span data-i18n="trade.${t.key}">${t.name}</span><span class="code">${t.code}</span></a></li>`).join('')}
      <li><a href="${wa('Hi Auxonium, I have an urgent call-out.')}" target="_blank" rel="noopener"><span data-i18n="dock.urgent">Urgent call-out</span>${icon('arrow', 'flip')}</a></li>
    </ul>
    <footer data-i18n="dock.foot">Opens WhatsApp. Nothing is sent until you press send.</footer>
  </div>
  <button class="dock__btn" type="button" aria-expanded="false" aria-controls="dock-panel">${icon('wa')}<span data-i18n="dock.btn">Chat on WhatsApp</span></button>
</div>
<nav class="actionbar" aria-label="Quick contact">
  <a href="${wa('Hi Auxonium, I would like to discuss a job.')}" target="_blank" rel="noopener">${icon('wa')}<span data-i18n="cta.whatsapp">WhatsApp us</span></a>
  <a href="tel:${SITE.phone}">${icon('phone')}<span data-i18n="cta.call">Call</span></a>
  <a href="/#contact">${icon('quote')}<span data-i18n="cta.quote">Quote</span></a>
</nav>`;
}

// ---------- home: specimen strip ----------
const serviceCount = (key) => services[key].groups.reduce((n, g) => n + g.items.length, 0);

export function plates() {
  return `<div class="strip">${TRADES.map((t) => `
  <a class="plate" href="/${t.page}" data-reveal>
    <div class="plate__head"><span class="code code--copper">${t.code}</span><span class="code">${serviceCount(t.key)} services</span></div>
    <div class="plate__img">${cardImg(PLATE_PHOTO[t.key][0], PLATE_PHOTO[t.key][1], '(min-width: 1100px) 24vw, (min-width: 700px) 46vw, 92vw')}</div>
    <div>
      <h3 data-i18n="trade.${t.key}">${t.name}</h3>
      <p>${esc(t.blurb)}</p>
    </div>
    <ul>${t.points.map((p) => `<li>${esc(p)}</li>`).join('')}</ul>
    <span class="link-arrow"><span data-i18n="cta.view">View the service</span>${icon('arrow')}</span>
  </a>`).join('')}
</div>`;
}

// ---------- home hero: four trade photos, each a link to its service ----------
export function heroMosaic() {
  const order = ['it', 'ac', 'electrical', 'fitout'];
  return `<ul class="mosaic" aria-label="Our four trades">${order.map((k, i) => {
    const t = TRADES.find((x) => x.key === k);
    const [key, alt] = HERO_TILE[k];
    return `
  <li class="mosaic__tile">
    <a href="/${t.page}">
      <img src="/photos/${key}-800.${photoExtension(key)}" srcset="/photos/${key}-480.${photoExtension(key)} 480w, /photos/${key}-800.${photoExtension(key)} 800w" sizes="(min-width: 900px) 28vw, 46vw" width="800" height="600" alt="${esc(alt)}"${i < 2 ? ' fetchpriority="high"' : ''} decoding="async">
      <span class="mosaic__label"><span class="code">${t.code}</span><strong data-i18n="trade.${k}">${t.name}</strong></span>
    </a>
  </li>`;
  }).join('')}
</ul>`;
}

// ---------- home: one full-width photo band per trade ----------
export function tradeBands() {
  return `<div class="bands">${TRADES.map((t, i) => {
    const ph = TRADE_PHOTO[t.key];
    return `
  <a class="band" href="/${t.page}" data-reveal>
    <figure class="band__img">${wideImg(ph.key, ph.alt, '100vw')}</figure>
    <div class="band__copy">
      <span class="code">${t.code} · 0${i + 1} / 04</span>
      <h3 data-i18n="trade.${t.key}">${t.name}</h3>
      <p>${esc(t.blurb)}</p>
      <span class="link-arrow"><span data-i18n="cta.view">View the service</span>${icon('arrow')}</span>
    </div>
  </a>`;
  }).join('')}
</div>`;
}

export function projectSheets(list = PROJECTS) {
  return `<div class="sheets">${list.map((p) => `
  <article class="sheet-card" data-trade="${p.trade}" data-reveal>
    ${PROJECT_PHOTO[p.code] ? `<figure class="sheet-card__img">${cardImg(PROJECT_PHOTO[p.code][0], PROJECT_PHOTO[p.code][1], '(min-width: 900px) 44vw, 92vw')}<figcaption class="ph-note">Representative photo</figcaption></figure>` : ''}
    <div class="sheet-card__body">
      <h3>${esc(p.title)}</h3>
      <p>${esc(p.summary)}</p>
      <ul>${p.scope.map((s) => `<li>${esc(s)}</li>`).join('')}</ul>
    </div>
    <div class="titleblock">
      <div><span>Sheet</span><strong class="num">${p.code}</strong></div>
      <div><span>Location</span><strong>${esc(p.place)}</strong></div>
      <div><span>Trade</span><strong>${esc(p.tradeName)}</strong></div>
    </div>
  </article>`).join('')}
</div>`;
}

// ---------- service pages ----------
const slug = (s) => s.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

// Workflow diagrams (automation page): one vertical run of steps, each marked by what does the work.
const FLOW_KIND = { trigger: 'Trigger', auto: 'Automatic', ai: 'AI', person: 'Person', done: 'Result' };
function flowDiagram(it) {
  return `<figure class="flow" aria-labelledby="flow-${it.code}">
        <figcaption id="flow-${it.code}">Example workflow</figcaption>
        <ol>${it.flow.map((f) => `<li data-kind="${f.k}"><span class="flow__kind">${FLOW_KIND[f.k]}</span><span class="flow__text">${esc(f.t)}</span></li>`).join('')}</ol>
      </figure>`;
}

function flowOverview(o) {
  return `<section class="overview" aria-labelledby="h-overview">
    <div class="group__head"><h2 id="h-overview">${esc(o.title)}</h2><p>${esc(o.desc)}</p></div>
    <ol class="overview__cols">${o.columns.map((c, i) => `<li class="overview__col${c.core ? ' overview__col--core' : ''}${c.people ? ' overview__col--people' : ''}">
      <h3>${esc(c.label)}</h3>
      <ul>${c.items.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
      ${i < o.columns.length - 1 ? `<span class="overview__arrow">${icon('arrow', 'flip')}</span>` : ''}
    </li>`).join('')}</ol>
    <ul class="flow-legend" aria-label="Key to the workflow diagrams">${Object.entries(FLOW_KIND).map(([k, l]) => `<li data-kind="${k}">${l}</li>`).join('')}</ul>
  </section>`;
}

function serviceItem(svc, it) {
  const visible = it.list.slice(0, 8);
  const rest = it.list.slice(8);
  const ask = wa(`Hi Auxonium, I'd like a quote for ${it.title} (${svc.name}).`);
  const ph = ITEM_PHOTO[it.code];
  return `<article class="svc-item" id="${slug(it.title)}" data-reveal>
    <div class="svc-item__lead">
      ${it.flow ? flowDiagram(it) : ph ? `<figure class="svc-item__photo">${cardImg(ph[0], ph[1], '(min-width: 900px) 34vw, 92vw')}</figure>` : ''}
      <div class="svc-item__title"><h3>${esc(it.title)}</h3><span class="code code--copper">${it.code}</span></div>
      <p>${esc(it.desc)}</p>
      <a class="btn btn--line btn--sm" href="${ask}" target="_blank" rel="noopener">${icon('wa')}<span>Ask about this</span></a>
    </div>
    <div class="svc-item__specs">
      <h4>${esc(it.label)}</h4>
      <ul class="specs">${visible.map((l) => `<li>${esc(l)}</li>`).join('')}</ul>
      ${rest.length ? `<details class="specs-more"><summary>Show all ${it.list.length}${icon('down')}</summary><ul class="specs">${rest.map((l) => `<li>${esc(l)}</li>`).join('')}</ul></details>` : ''}
    </div>
  </article>`;
}

// Automation hero: an authored run log of one agent handling an enquiry, in place of a photo.
const RUN_STEPS = [
  ['09:41:02', 'Trigger', 'New WhatsApp enquiry received', 'done'],
  ['09:41:05', 'AI agent', 'Reads the request and checks availability', 'done'],
  ['09:41:09', 'CRM', 'Lead created and assigned to sales', 'done'],
  ['09:41:12', 'Reply', 'Booking options sent to the customer', 'done'],
  ['09:41:14', 'Approval', 'Quotation drafted, waiting for your sign-off', 'wait'],
];
function runSheet() {
  return `<figure class="run-sheet" aria-labelledby="run-cap">
        <div class="run-sheet__head"><strong>Enquiry to booking</strong><span class="code code--copper">AX-AU-04</span></div>
        <ol class="run-sheet__steps">${RUN_STEPS.map(([t, k, d, st]) => `<li data-state="${st}"><span class="num">${t}</span><span class="run-sheet__kind">${k}</span><span>${esc(d)}</span><span class="run-sheet__state">${st === 'done' ? 'Done' : 'Needs you'}</span></li>`).join('')}</ol>
        <div class="titleblock"><div><span>Steps</span><strong class="num">5</strong></div><div><span>People needed</span><strong class="num">1</strong></div><div><span>Runs</span><strong>Day and night</strong></div></div>
        <figcaption id="run-cap">Illustrative run of an AI agent workflow: four steps run automatically, one waits for a person.</figcaption>
      </figure>`;
}

export function servicePage(key) {
  const svc = services[key];
  const trade = SERVICE_PAGES.find((t) => t.key === key);
  const groups = svc.groups;
  const multi = groups.length > 1;
  const subnav = multi ? `<nav class="subnav" aria-label="${esc(svc.name)} sections"><div class="wrap"><ul>${groups.map((g) => `<li><a href="#${slug(g.title)}">${esc(g.title.replace(/ (Solutions|Services)( & Migration)?$/, '').replace(' & On-Premises', ''))}</a></li>`).join('')}</ul></div></nav>` : '';
  const body = groups.map((g) => `<section class="group" id="${g.title ? slug(g.title) : 'services'}" ${multi ? `aria-labelledby="h-${slug(g.title)}"` : ''}>
    ${g.title ? `<div class="group__head"><h2 id="h-${slug(g.title)}">${esc(g.title)}</h2>${g.desc ? `<p>${esc(g.desc)}</p>` : ''}</div>` : ''}
    <div class="svc-list">${g.items.map((it) => serviceItem(svc, it)).join('')}</div>
    ${g.link ? `<p class="group__link"><a class="link-arrow" href="${g.link.href}"><span>${esc(g.link.label)}</span>${icon('arrow')}</a></p>` : ''}
    ${g.notes ? `<div class="notes">${g.notes.map((n) => `<div><h3 class="code">${esc(n.title)}</h3><p>${esc(n.desc)}</p></div>`).join('')}</div>` : ''}
  </section>`).join('');
  const standards = svc.standards.length ? `<section class="section" aria-labelledby="h-std"><div class="wrap">
    <div class="section-head"><h2 id="h-std">${esc(svc.whyTitle.replace('Why Choose Auxonium for', 'How we work on'))}</h2></div>
    <div class="spec-table">${svc.standards.map((s, i) => `<div class="spec-row" data-reveal><span class="code">${trade.code}-S${i + 1}</span><h3>${esc(s.title)}</h3><p>${esc(s.desc)}</p></div>`).join('')}</div>
  </div></section>` : '';
  const cta = svc.cta || { title: `Need ${svc.name}?`, desc: 'Get a free consultation and quote.' };
  return `<section class="svc-hero grid-seams">
    <div class="wrap svc-hero__grid">
      <div>
        <nav class="crumbs" aria-label="Breadcrumb"><a href="/">Home</a><span aria-hidden="true">/</span><span aria-current="page">${esc(svc.name)}</span></nav>
        <h1>${esc(svc.title.replace('Complete IT Solutions & Support', 'IT solutions and support'))}</h1>
        <p class="lede">${esc(svc.intro)}</p>
        <div class="hero__actions">
          <a class="btn btn--primary" href="${wa(`Hi Auxonium, I need ${svc.name}.`)}" target="_blank" rel="noopener" data-wa>${icon('wa')}<span data-i18n="cta.whatsapp">WhatsApp us</span></a>
          <a class="btn btn--line" href="/#contact"><span data-i18n="cta.requestQuote">Request a quote</span></a>
        </div>
      </div>
      ${TRADE_PHOTO[key] ? `<figure class="svc-photo">
        ${wideImg(TRADE_PHOTO[key].key, TRADE_PHOTO[key].alt, '(min-width: 900px) 46vw, 92vw', 'fetchpriority="high"')}
      </figure>` : runSheet()}
    </div>
  </section>
  ${subnav}
  <div class="wrap">
    ${svc.overview ? flowOverview(svc.overview) : ''}
    ${!multi ? `<div class="group__head" style="padding-top:var(--space-8);margin-bottom:0"><h2>${esc(svc.servicesTitle.replace('Fitout', 'Fit-out').replace(/^Comprehensive (.+) (Services|Solutions)$/, (m, n) => `Every ${/^[A-Z]+$/.test(n) ? n : n.toLowerCase()} service we offer`))}</h2>${svc.servicesDesc ? `<p>${esc(svc.servicesDesc)}</p>` : ''}</div>` : ''}
    ${body}
  </div>
  <div style="height:var(--space-9)"></div>
  ${standards}
  <section class="close-band" aria-labelledby="h-close"><div class="wrap">
    <div><h2 id="h-close">${esc(cta.title)}</h2><p>${esc(cta.desc)}</p></div>
    <div class="actions">
      <a class="btn btn--paper" href="${wa(`Hi Auxonium, I need ${svc.name}.`)}" target="_blank" rel="noopener">${icon('wa')}<span data-i18n="cta.whatsapp">WhatsApp us</span></a>
      <a class="btn btn--ghost-paper" href="tel:${SITE.phone}">${icon('phone')}<span data-i18n="cta.call">Call</span> <span class="num" dir="ltr">${SITE.phoneDisplay}</span></a>
    </div>
  </div></section>`;
}

export function serviceSchema(key) {
  const svc = services[key];
  return JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: svc.name,
    serviceType: svc.name,
    description: svc.seodesc,
    areaServed: ['Dubai', 'Abu Dhabi', 'Sharjah', 'Ajman', 'Fujairah', 'Ras Al Khaimah', 'Umm Al Quwain'].map((n) => ({ '@type': 'City', name: n })),
    provider: { '@type': 'GeneralContractor', name: SITE.legal, url: SITE.url, telephone: SITE.phone, email: SITE.email },
    url: `${SITE.url}/${svc.page}`,
  });
}

export function head({ title, description, path, image = '/og-image.png', noindex = false, schema = '' }) {
  const url = `${SITE.url}${path}`;
  return `<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
${noindex ? '<meta name="robots" content="noindex, follow">' : ''}
<link rel="canonical" href="${url}">
<meta name="theme-color" content="#f2eee6">
<meta name="referrer" content="strict-origin-when-cross-origin">
<link rel="icon" href="/logo.jpg" type="image/jpeg">
<link rel="apple-touch-icon" href="/logo.jpg">
<link rel="preload" href="/fonts/archivo-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/fonts/hanken-grotesk-latin.woff2" as="font" type="font/woff2" crossorigin>
<meta property="og:type" content="website">
<meta property="og:site_name" content="Auxonium">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE.url}${image}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:locale" content="en_AE">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(description)}">
<meta name="twitter:image" content="${SITE.url}${image}">
${schema ? `<script type="application/ld+json">${schema}</script>` : ''}`;
}

export { services };
