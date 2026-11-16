(() => {
  'use strict';
  const startsAt = Date.parse('2026-11-16T00:00:00-04:00');
  const expiresAt = Date.parse('2026-12-01T00:00:00-04:00');
  const active = () => Date.now() >= startsAt && Date.now() < expiresAt;
  if (!active()) return;
  const assets = new URL('assets/', document.currentScript.src);
  const en = document.documentElement.lang === 'en';
  const copy = en ? {
    close: 'Close promotion', title: 'Black Friday · Invisible orthodontics',
    price: 'Offer: US$2,500', payment: 'US$1,000 initial payment + 4 instalments of US$375.',
    details: 'Includes evaluation, 3D scan, planning, treatment and follow-up.',
    expiry: 'Promotion valid until November 30, 2026.', contact: 'Ask on WhatsApp',
    image: 'Aquazul Black Friday promotion for invisible orthodontics with dental aligners.', zoom: 'View full-size promotion'
  } : {
    close: 'Cerrar promoción', title: 'Black Friday · Ortodoncia invisible',
    price: 'Precio oferta: US$2,500', payment: 'Inicial US$1,000 + 4 cuotas de US$375.',
    details: 'Incluye evaluación, escaneo 3D, planificación, tratamiento y seguimiento.',
    expiry: 'Promoción válida hasta el 30/11/2026.', contact: 'Consultar por WhatsApp',
    image: 'Promoción Black Friday de Aquazul para ortodoncia invisible con alineadores dentales.', zoom: 'Ampliar imagen de la promoción'
  };
  const dialog = document.createElement('dialog');
  dialog.className = 'bf-promotion';
  dialog.setAttribute('aria-labelledby', 'bf-promotion-title');
  dialog.setAttribute('aria-describedby', 'bf-promotion-payment bf-promotion-details bf-promotion-expiry');
  dialog.innerHTML = '<div class="bf-promotion-header"><button class="bf-promotion-close" type="button" aria-label="' + copy.close + '" autofocus>×</button></div><a class="bf-promotion-art" target="_blank" rel="noopener noreferrer" aria-label="' + copy.zoom + '"><img width="1671" height="941" alt="' + copy.image + '" decoding="async"></a><div class="bf-promotion-footer"><div class="bf-promotion-copy"><h2 id="bf-promotion-title">' + copy.title + '</h2><p class="bf-promotion-price">' + copy.price + '</p><p id="bf-promotion-payment">' + copy.payment + '</p><p class="visually-hidden" id="bf-promotion-details">' + copy.details + '</p></div><div class="bf-promotion-action"><a class="bf-promotion-whatsapp" target="_blank" rel="noopener noreferrer"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 11.5a9 9 0 0 1-13.5 7.8L3 21l1.5-4.5A9 9 0 1 1 21 11.5Z"/><path d="M8 7c0 4 3 7 7 7l2-2-3-1-1 1-1-3Z"/></svg><span>' + copy.contact + '</span></a><p id="bf-promotion-expiry">' + copy.expiry + '</p></div></div>';
  const message = 'Estoy interesado en la promoción del Black Friday de la Ortodoncia Invisible';
  dialog.querySelector('.bf-promotion-whatsapp').href = 'https://wa.me/18097707289?text=' + encodeURIComponent(message);
  dialog.querySelector('.bf-promotion-art').href = new URL('black-friday-ortodoncia-2026.webp', assets).href;
  let showTimer;
  let expiryTimer;
  let previousFocus;
  let finished = false;
  function expire() {
    if (Date.now() < expiresAt) {
      expiryTimer = setTimeout(expire, Math.min(expiresAt - Date.now(), 2147483647));
      return;
    }
    finished = true;
    clearTimeout(showTimer);
    clearTimeout(expiryTimer);
    if (dialog.open) close();
    dialog.remove();
  }
  function restorePage() {
    finished = true;
    document.documentElement.classList.remove('bf-promotion-open');
    previousFocus?.focus({preventScroll: true});
  }
  function close() {
    dialog.close();
    restorePage();
  }
  dialog.querySelector('.bf-promotion-close').addEventListener('click', close);
  dialog.addEventListener('close', restorePage);
  dialog.addEventListener('cancel', event => { event.preventDefault(); close(); });
  dialog.addEventListener('click', event => {
    if (!active()) { event.preventDefault(); expire(); return; }
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) close();
  });
  function show() {
    if (finished || !active()) { expire(); return; }
    if (document.hidden || document.querySelector('dialog[open]')) {
      showTimer = setTimeout(show, 500);
      return;
    }
    previousFocus = document.activeElement;
    dialog.showModal();
    document.documentElement.classList.add('bf-promotion-open');
  }
  function start() {
    if (!active()) return;
    document.body.append(dialog);
    const image = dialog.querySelector('img');
    image.sizes = '(max-width: 640px) calc(100vw - 24px), (max-width: 1100px) calc(100vw - 48px), 1040px';
    image.srcset = new URL('black-friday-ortodoncia-2026-mobile.webp', assets).href + ' 900w, ' + new URL('black-friday-ortodoncia-2026.webp', assets).href + ' 1671w';
    image.src = new URL('black-friday-ortodoncia-2026.webp', assets).href;
    showTimer = setTimeout(show, 3000);
    expire();
  }
  document.addEventListener('visibilitychange', () => { if (!active()) expire(); });
  window.addEventListener('pageshow', () => { if (!active()) expire(); });
  if (document.readyState === 'complete') start();
  else window.addEventListener('load', start, {once: true});
})();
