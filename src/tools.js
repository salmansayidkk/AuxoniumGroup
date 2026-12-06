// Rough estimate + site-visit request. Both hand off to WhatsApp with a prefilled message.
import { waLink } from './util.js';
import { setError, PHONE_RE } from './forms.js';

// Same pricing model as the previous site's calculator (AED), shown as an indicative range.
const MODEL = {
  electrical: { name: 'Electrical Works', base: 300, perSqm: 25, cx: { low: 1, medium: 1.3, high: 1.6 } },
  ac: { name: 'AC Mechanics', base: 400, perSqm: 35, cx: { low: 1, medium: 1.4, high: 1.8 } },
  fitout: { name: 'Fit-out', base: 600, perSqm: 60, cx: { low: 1, medium: 1.5, high: 2.0 } },
  it: { name: 'IT Solutions', base: 350, perSqm: 30, cx: { low: 1, medium: 1.4, high: 1.7 } },
};
const fmt = (n) => n.toLocaleString('en-AE');

function estimate(service, sqm, complexity, urgency) {
  const d = MODEL[service];
  let p = (d.base + d.perSqm * sqm) * d.cx[complexity];
  if (urgency === 'urgent') p *= 1.25;
  if (urgency === 'scheduled') p *= 0.95;
  return { min: Math.round((p * 0.85) / 10) * 10, max: Math.round((p * 1.15) / 10) * 10 };
}

function initEstimate() {
  const form = document.getElementById('estimate');
  if (!form) return;
  const out = form.querySelector('#est-out');
  const size = form.querySelector('#est-size');
  const sizeOut = form.querySelector('#est-size-out');
  const read = () => {
    const f = new FormData(form);
    return { service: f.get('service'), sqm: Number(f.get('size')), complexity: f.get('complexity'), urgency: f.get('urgency'), location: f.get('location') };
  };
  const update = () => {
    const v = read();
    sizeOut.textContent = fmt(v.sqm);
    const r = estimate(v.service, v.sqm, v.complexity, v.urgency);
    out.textContent = `AED ${fmt(r.min)} – ${fmt(r.max)}`;
  };
  form.addEventListener('input', update);
  form.addEventListener('change', update);
  size.addEventListener('input', update);
  update();
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const v = read();
    const r = estimate(v.service, v.sqm, v.complexity, v.urgency);
    const label = { low: 'basic', medium: 'standard', high: 'complex' }[v.complexity];
    const msg = `Hi Auxonium, I'd like a detailed quote.\nService: ${MODEL[v.service].name}\nArea: ${v.sqm} m²\nComplexity: ${label}\nTiming: ${v.urgency}\nLocation: ${v.location}\nWebsite estimate: AED ${fmt(r.min)} – ${fmt(r.max)}`;
    window.open(waLink(msg), '_blank', 'noopener');
  });
}

function initBooking() {
  const form = document.getElementById('booking');
  if (!form) return;
  const daysEl = form.querySelector('#book-days');
  const slotsEl = form.querySelector('#book-slots');
  const slotErr = form.querySelector('#book-slot-err');
  const times = ['09:00', '10:00', '11:00', '12:00', '14:00', '15:00', '16:00', '17:00'];
  let day = null, time = null;

  const now = new Date();
  for (let i = 1, added = 0; added < 12 && i < 20; i++) {
    const d = new Date(now); d.setDate(now.getDate() + i);
    if (d.getDay() === 0) continue; // closed on Sundays
    added++;
    const b = document.createElement('button');
    b.type = 'button';
    b.setAttribute('aria-pressed', 'false');
    const wd = document.createElement('span'); wd.textContent = d.toLocaleDateString('en-GB', { weekday: 'short' });
    const dn = document.createElement('strong'); dn.textContent = String(d.getDate());
    const mo = document.createElement('span'); mo.textContent = d.toLocaleDateString('en-GB', { month: 'short' });
    b.append(wd, dn, mo);
    b.dataset.date = d.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
    b.addEventListener('click', () => {
      day = b.dataset.date;
      daysEl.querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      slotErr.textContent = '';
    });
    daysEl.append(b);
  }
  for (const t of times) {
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = t;
    b.setAttribute('aria-pressed', 'false');
    b.addEventListener('click', () => {
      time = t;
      slotsEl.querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      slotErr.textContent = '';
    });
    slotsEl.append(b);
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = form.querySelector('#book-name');
    const phone = form.querySelector('#book-phone');
    const okName = setError(name, name.value.trim().length >= 2 ? '' : 'Enter your name.');
    const okPhone = setError(phone, PHONE_RE.test(phone.value.trim()) ? '' : 'Enter a phone number, for example +971 50 123 4567.');
    if (!day || !time) slotErr.textContent = 'Pick a day and a preferred time.';
    if (!okName) return name.focus();
    if (!okPhone) return phone.focus();
    if (!day || !time) return;
    const f = new FormData(form);
    const msg = `Hi Auxonium, I'd like to book a site visit.\nName: ${f.get('name').trim()}\nPhone: ${f.get('phone').trim()}\nService: ${f.get('service')}\nLocation: ${f.get('location')}\nPreferred: ${day}, ${time}\nNotes: ${(f.get('notes') || '').trim() || 'None'}`;
    window.open(waLink(msg), '_blank', 'noopener');
  });
}

export function initTools() {
  initEstimate();
  initBooking();
}
