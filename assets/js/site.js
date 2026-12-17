/* Optional: paste a Formspree address here to receive messages directly,
   for example 'https://formspree.io/f/abcdwxyz'. Leave empty to use email and WhatsApp. */
const FORM_ENDPOINT = '';
const EMAIL = 'info@ezeconsultency.com', WHATSAPP = '13477993123';
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* Menu */
const nav = $('#nav'), burger = $('.burger'), heads = $$('.has>button'), small = matchMedia('(max-width:1080px)');
const shut = except => heads.forEach(b => b !== except && b.setAttribute('aria-expanded', 'false'));
heads.forEach(b => {
  const li = b.parentElement; let timer;
  b.addEventListener('click', ev => { const open = b.getAttribute('aria-expanded') === 'true'; shut(b); b.setAttribute('aria-expanded', String(small.matches || ev.detail === 0 || !matchMedia('(hover:hover)').matches ? !open : true)); });
  li.addEventListener('pointerenter', ev => { if (small.matches || ev.pointerType !== 'mouse') return; clearTimeout(timer); timer = setTimeout(() => { shut(b); b.setAttribute('aria-expanded', 'true'); }, 90); });
  li.addEventListener('pointerleave', ev => { if (small.matches || ev.pointerType !== 'mouse') return; clearTimeout(timer); timer = setTimeout(() => b.setAttribute('aria-expanded', 'false'), 180); });
});
burger.addEventListener('click', () => { const o = nav.classList.toggle('open'); burger.setAttribute('aria-expanded', String(o)); });
addEventListener('keydown', e => { if (e.key === 'Escape') { shut(); nav.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); } });
document.addEventListener('click', e => { if (!e.target.closest('.top')) shut(); });

/* Reveal and counters */
const seen = new IntersectionObserver(list => list.forEach(x => { if (!x.isIntersecting) return; x.target.classList.add('in'); seen.unobserve(x.target); if (x.target.matches('.stats')) count(); }), { threshold: 0, rootMargin: '0px 0px -10% 0px' });
$$('.feats,.tiles,.proc,.mock,.stats').forEach(n => seen.observe(n));
function count() {
  if (calm) return;
  $$('.stats [data-n]').forEach(b => { const n = +b.dataset.n, t0 = performance.now(); const go = t => { const k = Math.min(1, (t - t0) / 1400), v = Math.round(n * (1 - (1 - k) ** 3)); b.textContent = v.toLocaleString('en-US') + b.dataset.s; if (k < 1) requestAnimationFrame(go); }; requestAnimationFrame(go); });
}

/* Tabs */
$$('[role=tablist]').forEach(l => {
  const t = $$('[role=tab]', l);
  const pick = x => { t.forEach(y => { const on = y === x; y.setAttribute('aria-selected', String(on)); y.tabIndex = on ? 0 : -1; document.getElementById(y.getAttribute('aria-controls')).hidden = !on; }); };
  t.forEach((b, i) => { b.addEventListener('click', () => pick(b)); b.addEventListener('keydown', e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!d) return; e.preventDefault(); const n = t[(i + d + t.length) % t.length]; pick(n); n.focus(); }); });
});

/* Platform rail */
$$('[data-scroll]').forEach(b => b.addEventListener('click', () => { const r = $('.rail'); r.scrollBy({ left: b.dataset.scroll * (r.firstElementChild.offsetWidth + 28), behavior: calm ? 'auto' : 'smooth' }); }));

/* Contact form */
const form = $('#contact-form');
if (form) form.addEventListener('submit', async e => {
  e.preventDefault();
  const out = $('#c-status'), d = Object.fromEntries(new FormData(form)), say = (m, c) => { out.className = c; out.textContent = m; };
  const bad = $$('[required]', form).filter(i => { const no = !i.value.trim() || !i.checkValidity(); i.setAttribute('aria-invalid', String(no)); return no; });
  if (bad.length) { bad[0].focus(); return say('Please add your name, a valid email and a message.', 'bad'); }
  if (d._gotcha) return;
  const text = `Name: ${d.name}\nEmail: ${d.email}\nPhone: ${d.phone || '-'}\nTopic: ${d.topic}\n\n${d.message}`;
  if (e.submitter && e.submitter.dataset.via === 'wa') { location.href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`; return say('Opening WhatsApp. Press send there to deliver your message.', 'ok'); }
  if (FORM_ENDPOINT) {
    say('Sending your message.', '');
    try { const r = await fetch(FORM_ENDPOINT, { method: 'POST', headers: { Accept: 'application/json', 'Content-Type': 'application/json' }, body: JSON.stringify(d) }); if (!r.ok) throw 0; form.reset(); return say('Message sent. We usually reply within one business day.', 'ok'); }
    catch { return say(`The message was not sent. Please email ${EMAIL} or use WhatsApp.`, 'bad'); }
  }
  location.href = `mailto:${EMAIL}?subject=${encodeURIComponent('Website enquiry: ' + d.topic)}&body=${encodeURIComponent(text)}`;
  say(`Your email app should open with the message ready. Press send there.\nIf it does not open, write to ${EMAIL}.`, 'ok');
});
