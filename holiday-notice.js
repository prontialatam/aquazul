(() => {
  'use strict';

  // Midnight following January 4 in the Dominican Republic (UTC−04:00).
  const expiresAt = Date.parse('2027-01-05T00:00:00-04:00');
  if (Date.now() >= expiresAt || typeof HTMLDialogElement === 'undefined') return;

  const english = document.documentElement.lang === 'en';
  const greeting = english ? {
    title: 'Happy',
    health: 'Good health to enjoy life.',
    joy: 'Joy to share.',
    smiles: 'And a thousand moments to make you smile.',
    signoff: 'Warm wishes from the Aquazul team.'
  } : {
    title: '¡Feliz Año',
    health: 'Salud para disfrutar.',
    joy: 'Alegría para compartir.',
    smiles: 'Y mil momentos que te hagan sonreír.',
    signoff: 'Con cariño, el equipo de Aquazul.'
  };
  const dialog = document.createElement('dialog');
  dialog.className = 'holiday-notice';
  dialog.setAttribute('aria-label', english ? 'Aquazul holiday notice' : 'Aviso navideño de Aquazul');
  dialog.innerHTML = `
    <div class="holiday-notice-controls">
      <button class="holiday-notice-close" type="button" autofocus>×</button>
    </div>
    <div class="holiday-notice-image">
      <img class="holiday-notice-art" width="1092" height="1389" decoding="async">
      <a class="holiday-notice-whatsapp" href="https://wa.me/18097707289" target="_blank" rel="noopener noreferrer"></a>
    </div>
    <div class="holiday-greeting">
      <h2>${greeting.title} <span>2027!</span> <span class="holiday-greeting-firework">🎆</span></h2>
      <p><strong>${greeting.health}</strong> <strong>${greeting.joy}</strong><br>${greeting.smiles}</p>
      <p class="holiday-greeting-signoff">${greeting.signoff}</p>
    </div>`;
  const closeButton = dialog.querySelector('button');
  closeButton.setAttribute('aria-label', english ? 'Close notice' : 'Cerrar aviso');
  const whatsapp = dialog.querySelector('.holiday-notice-whatsapp');
  whatsapp.setAttribute('aria-label', english ? 'Emergencies via WhatsApp' : 'Emergencias por WhatsApp');
  const art = dialog.querySelector('img');
  art.alt = english
    ? 'Aquazul is taking a holiday break from December 23 to January 5. Emergencies via WhatsApp at +1 (809) 770 7289.'
    : 'Aquazul se toma un descanso navideño del 23 de diciembre al 5 de enero. Emergencias por WhatsApp al +1 (809) 770 7289.';

  let showTimer;
  let expiryTimer;
  let dismissed = false;

  function dismiss() {
    if (dismissed) return;
    dismissed = true;
    clearTimeout(showTimer);
    clearTimeout(expiryTimer);
    if (dialog.open) dialog.close();
    dialog.remove();
    document.documentElement.classList.remove('holiday-notice-open');
    document.removeEventListener('visibilitychange', checkExpiry);
    window.removeEventListener('pageshow', checkExpiry);
  }

  function checkExpiry() {
    if (Date.now() >= expiresAt) dismiss();
  }

  function show() {
    if (dismissed) return;
    if (Date.now() >= expiresAt) {
      dismiss();
      return;
    }
    if (!art.complete || document.hidden || document.querySelector('dialog[open]')) {
      showTimer = setTimeout(show, 500);
      return;
    }
    if (!art.naturalWidth) {
      dismiss();
      return;
    }
    dialog.showModal();
    document.documentElement.classList.add('holiday-notice-open');
  }

  closeButton.addEventListener('click', dismiss);
  dialog.addEventListener('close', dismiss);
  dialog.addEventListener('click', event => {
    if (Date.now() >= expiresAt) {
      event.preventDefault();
      dismiss();
      return;
    }
    if (event.target !== dialog) return;
    const {left, right, top, bottom} = dialog.getBoundingClientRect();
    if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom) dismiss();
  });
  document.addEventListener('visibilitychange', checkExpiry);
  window.addEventListener('pageshow', checkExpiry);
  document.body.append(dialog);
  art.src = new URL('assets/aviso-navidad-2026.jpg', document.currentScript.src).href;
  showTimer = setTimeout(show, 3000);
  expiryTimer = setTimeout(dismiss, expiresAt - Date.now());
})();
