// Quote form: sub-service lists, validation with inline errors, reply-to.
// Values are only ever written with textContent / option constructors (no HTML sinks).
const SUB = {
  'Websites & Apps': ['Business website', 'E-commerce store', 'Web or mobile app', 'Website redesign', 'Automation & integrations'],
  'Automation & AI Agents': ['Workflow automation (n8n)', 'Custom AI agent', 'Hermes agent setup', 'WhatsApp or website assistant', 'CRM setup and workflows', 'Custom software or dashboard'],
  'IT Solutions': ['Office setup and rollouts', 'Networking and cabling', 'CCTV and access control', 'Servers and virtualization', 'Cloud (Microsoft 365, Azure, AWS)', 'Backup and disaster recovery', 'Hardware and OS installation', 'Email and domain', 'AMC or remote support'],
  'AC Mechanics': ['New installation', 'Preventive maintenance', 'Troubleshooting and repair', 'Ducting and air quality', 'Gas refill and charging', 'VRF/VRV systems'],
  'Electrical Works': ['Wiring and panel works', 'Lighting and fixtures', 'Compliance and testing', 'Emergency call-out', 'Commercial electrical', 'Residential electrical'],
  'Fit-out': ['Interior design', 'Gypsum works', 'Glass and partitions', 'Flooring and joinery', 'Painting and handover', 'MEP coordination'],
};

export const PHONE_RE = /^\+?[0-9 ()-]{7,20}$/;
export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function setError(input, message) {
  const err = document.getElementById(`${input.id}-err`);
  input.setAttribute('aria-invalid', message ? 'true' : 'false');
  if (err) { err.textContent = message || ''; input.setAttribute('aria-describedby', err.id); }
  return !message;
}

export function initForms() {
  const form = document.getElementById('contact-form');
  if (!form) return;
  const service = form.querySelector('#f-service');
  const sub = form.querySelector('#f-sub');

  service.addEventListener('change', () => {
    sub.replaceChildren(new Option(service.value ? 'Any / not sure' : 'Choose a service first', ''));
    (SUB[service.value] || []).forEach((s) => sub.add(new Option(s, s)));
    sub.disabled = !service.value;
    setError(service, '');
  });

  // prefill the service from ?service= links (whitelisted values only)
  const pre = new URLSearchParams(location.search).get('service');
  if (pre && SUB[pre]) { service.value = pre; service.dispatchEvent(new Event('change')); }

  const requestedType = new URLSearchParams(location.search).get('type');
  if (requestedType && (SUB[service.value] || []).includes(requestedType)) sub.value = requestedType;

  const rules = {
    'f-name': (v) => (v.trim().length >= 2 ? '' : 'Enter your name.'),
    'f-phone': (v) => (PHONE_RE.test(v.trim()) ? '' : 'Enter a phone number, for example +971 50 123 4567.'),
    'f-email': (v) => (EMAIL_RE.test(v.trim()) ? '' : 'Enter an email address, for example name@company.com.'),
    'f-service': (v) => (v ? '' : 'Choose the service you need.'),
  };
  for (const id of Object.keys(rules)) {
    const el = form.querySelector(`#${id}`);
    el.addEventListener('blur', () => { if (el.value) setError(el, rules[id](el.value)); });
    el.addEventListener('input', () => { if (el.getAttribute('aria-invalid') === 'true') setError(el, rules[id](el.value)); });
  }

  form.addEventListener('submit', (e) => {
    let first = null;
    for (const [id, rule] of Object.entries(rules)) {
      const el = form.querySelector(`#${id}`);
      if (!setError(el, rule(el.value)) && !first) first = el;
    }
    if (first) { e.preventDefault(); first.focus(); return; }
    form.querySelector('input[name="_replyto"]').value = form.querySelector('#f-email').value.trim();
    const btn = form.querySelector('button[type="submit"]');
    btn.disabled = true;
    btn.querySelector('span').textContent = 'Sending…';
  });
  // restore the button if the user comes back with the browser's back button
  addEventListener('pageshow', () => {
    const btn = form.querySelector('button[type="submit"]');
    btn.disabled = false;
  });
}
