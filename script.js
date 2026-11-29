(() => {
  'use strict';

  // Replace with the real number (international format, no + or spaces)
  const WHATSAPP_NUMBER = '212600000000';
  const CURRENCY = 'MAD';
  const STORAGE_KEY = 'bb-cart-v1';

  const PRODUCTS = [
    { id: 'espresso',  cat: 'Chaud',   name: 'Espresso',          desc: 'Court, intense, un seul shot.',                 price: 15, tone: '--peach',  art: 'cup',    color: '#6b4a3a' },
    { id: 'cappuccino',cat: 'Chaud',   name: 'Cappuccino',        desc: 'Espresso, lait chaud, mousse épaisse.',         price: 25, tone: '--lilac',  art: 'cup',    color: '#b98a6a' },
    { id: 'latte',     cat: 'Chaud',   name: 'Latte vanille',     desc: 'Doux et long, un trait de vanille.',            price: 28, tone: '--butter', art: 'cup',    color: '#d6b08c' },
    { id: 'mint-tea',  cat: 'Chaud',   name: 'Thé à la menthe',   desc: 'Théière pour une personne, menthe fraîche.',    price: 18, tone: '--mint',   art: 'cup',    color: '#8fcf9d' },
    { id: 'iced-latte',cat: 'Glacé',   name: 'Iced latte',        desc: 'Espresso sur glace, lait froid.',               price: 30, tone: '--mint',   art: 'iced',   color: '#c9a07a' },
    { id: 'cold-brew', cat: 'Glacé',   name: 'Cold brew',         desc: 'Infusé 18 heures, sans amertume.',              price: 32, tone: '--rose',   art: 'iced',   color: '#5a3d31' },
    { id: 'lemonade',  cat: 'Glacé',   name: 'Limonade menthe',   desc: 'Citron pressé, menthe, un peu de sucre.',       price: 24, tone: '--butter', art: 'iced',   color: '#f1de6b' },
    { id: 'croissant', cat: 'Gourmand',name: 'Croissant beurre',  desc: 'Feuilleté, sorti du four à 7 h.',               price: 12, tone: '--rose',   art: 'croissant', color: '#e2a45b' },
    { id: 'pain-choc', cat: 'Gourmand',name: 'Pain au chocolat',  desc: 'Deux barres de chocolat noir.',                 price: 14, tone: '--peach',  art: 'croissant', color: '#c98443' },
    { id: 'cookie',    cat: 'Gourmand',name: 'Cookie pépites',    desc: 'Moelleux au centre, croquant autour.',          price: 15, tone: '--lilac',  art: 'cookie', color: '#c99565' },
    { id: 'msemen',    cat: 'Gourmand',name: 'Msemen miel',       desc: 'Crêpe feuilletée, miel de fleurs.',             price: 16, tone: '--mint',   art: 'cookie', color: '#e8bd6a' }
  ];

  const CATS = ['Tout', ...new Set(PRODUCTS.map((p) => p.cat))];

  const INK = '#2a2650';
  const ART = {
    cup: (c) => `<svg viewBox="0 0 120 90" aria-hidden="true"><path d="M34 34h46v20a23 23 0 0 1-46 0z" fill="#fff" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/><path d="M80 40h6a9 9 0 0 1 0 18h-8" fill="none" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/><ellipse cx="57" cy="34" rx="23" ry="5" fill="${c}" stroke="${INK}" stroke-width="3.5"/><path d="M24 80h66" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/><path d="M48 22c-4 5 4 7 0 12M62 20c-4 5 4 7 0 12" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"/></svg>`,
    iced: (c) => `<svg viewBox="0 0 120 90" aria-hidden="true"><path d="M38 24h44l-5 52a6 6 0 0 1-6 5H49a6 6 0 0 1-6-5z" fill="#fff" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/><path d="M41 40h38l-3 34a4 4 0 0 1-4 3H48a4 4 0 0 1-4-3z" fill="${c}"/><rect x="50" y="46" width="12" height="12" rx="3" fill="#fff" fill-opacity=".7" stroke="${INK}" stroke-width="2.5"/><rect x="62" y="56" width="11" height="11" rx="3" fill="#fff" fill-opacity=".7" stroke="${INK}" stroke-width="2.5"/><path d="M68 24l8-16" stroke="${INK}" stroke-width="4" stroke-linecap="round"/><path d="M34 24h52" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/></svg>`,
    croissant: (c) => `<svg viewBox="0 0 120 90" aria-hidden="true"><path d="M14 62c0-26 20-40 46-40s46 14 46 40c-8 4-14-2-18-8-8 10-22 10-28 10s-20 0-28-10c-4 6-10 12-18 8z" fill="${c}" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/><path d="M44 28c-4 10-4 22 0 30M60 24v36M76 28c4 10 4 22 0 30" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"/></svg>`,
    cookie: (c) => `<svg viewBox="0 0 120 90" aria-hidden="true"><circle cx="60" cy="46" r="32" fill="${c}" stroke="${INK}" stroke-width="3.5"/><circle cx="48" cy="36" r="4.5" fill="#5a3d31"/><circle cx="70" cy="42" r="4.5" fill="#5a3d31"/><circle cx="54" cy="58" r="4.5" fill="#5a3d31"/><circle cx="74" cy="60" r="3.5" fill="#5a3d31"/><circle cx="40" cy="52" r="3.5" fill="#5a3d31"/></svg>`
  };

  const $ = (s, el = document) => el.querySelector(s);
  const money = (n) => `${n} ${CURRENCY}`;
  const byId = Object.fromEntries(PRODUCTS.map((p) => [p.id, p]));

  let cart = {};      // { productId: qty }
  let filter = 'Tout';
  let lastFocus = null;

  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
    for (const [id, q] of Object.entries(saved)) if (byId[id] && q > 0) cart[id] = Math.min(q, 20);
  } catch (e) {}

  const persist = () => { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(cart)); } catch (e) {} };
  const count = () => Object.values(cart).reduce((a, b) => a + b, 0);
  const total = () => Object.entries(cart).reduce((s, [id, q]) => s + byId[id].price * q, 0);

  /* ---------- menu ---------- */
  function renderChips() {
    $('#chips').innerHTML = CATS.map((c) => `<button type="button" class="chip" data-cat="${c}" aria-pressed="${c === filter}">${c}</button>`).join('');
  }

  function controls(p) {
    const q = cart[p.id] || 0;
    if (!q) return `<button type="button" class="add" data-act="add" data-id="${p.id}" aria-label="Ajouter ${p.name} au panier">Ajouter</button>`;
    return `<div class="stepper" role="group" aria-label="Quantité de ${p.name}">
      <button type="button" data-act="dec" data-id="${p.id}" aria-label="Retirer un ${p.name}">−</button>
      <output>${q}</output>
      <button type="button" data-act="inc" data-id="${p.id}" aria-label="Ajouter un ${p.name}">+</button>
    </div>`;
  }

  function renderGrid() {
    const list = PRODUCTS.filter((p) => filter === 'Tout' || p.cat === filter);
    $('#grid').innerHTML = list.map((p) => `
      <li class="card" style="--tone: var(${p.tone})" data-card="${p.id}">
        <div class="art">${ART[p.art](p.color)}</div>
        <h3>${p.name}</h3>
        <p>${p.desc}</p>
        <div class="row"><span class="price">${money(p.price)}</span><span class="ctl">${controls(p)}</span></div>
      </li>`).join('');
  }

  function refreshCard(id) {
    const card = $(`[data-card="${id}"] .ctl`);
    if (card) card.innerHTML = controls(byId[id]);
  }

  /* ---------- cart ---------- */
  function renderCart() {
    const ids = Object.keys(cart);
    $('#cart-count').textContent = count();
    $('#empty').hidden = ids.length > 0;
    $('#lines').innerHTML = ids.map((id) => {
      const p = byId[id], q = cart[id];
      return `<li class="line">
        <div><b>${p.name}</b><div class="sub">${money(p.price)} l'unité</div></div>
        <div class="amount">${money(p.price * q)}</div>
        <div class="stepper" role="group" aria-label="Quantité de ${p.name}">
          <button type="button" data-act="dec" data-id="${id}" aria-label="Retirer un ${p.name}">−</button>
          <output>${q}</output>
          <button type="button" data-act="inc" data-id="${id}" aria-label="Ajouter un ${p.name}">+</button>
        </div>
        <button type="button" class="rm" data-act="rm" data-id="${id}">Supprimer</button>
      </li>`;
    }).join('');
    $('#total').textContent = money(total());
    $('#send').disabled = ids.length === 0;
    $('#clear').hidden = ids.length === 0;
  }

  function change(id, delta) {
    const q = Math.max(0, Math.min(20, (cart[id] || 0) + delta));
    if (q === 0) delete cart[id]; else cart[id] = q;
    persist();
    refreshCard(id);
    renderCart();
    if (delta > 0) {
      const btn = $('#open-cart');
      btn.classList.remove('bump'); void btn.offsetWidth; btn.classList.add('bump');
    }
  }

  function remove(id) { delete cart[id]; persist(); refreshCard(id); renderCart(); }

  let toastTimer;
  function toast(msg) {
    const t = $('#toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('show'), 2200);
  }

  /* ---------- drawer ---------- */
  function openCart() {
    lastFocus = document.activeElement;
    $('#scrim').hidden = false;
    $('#drawer').hidden = false;
    document.body.classList.add('locked');
    $('#close-cart').focus();
  }
  function closeCart() {
    $('#scrim').hidden = true;
    $('#drawer').hidden = true;
    document.body.classList.remove('locked');
    if (lastFocus) lastFocus.focus();
  }

  // keep focus inside the drawer while open
  document.addEventListener('keydown', (e) => {
    const drawer = $('#drawer');
    if (drawer.hidden) return;
    if (e.key === 'Escape') { closeCart(); return; }
    if (e.key !== 'Tab') return;
    const f = [...drawer.querySelectorAll('button, input, select, textarea')].filter((el) => !el.disabled && !el.hidden && el.offsetParent !== null);
    if (!f.length) return;
    const first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });

  /* ---------- events ---------- */
  document.addEventListener('click', (e) => {
    const chip = e.target.closest('.chip');
    if (chip) { filter = chip.dataset.cat; renderChips(); renderGrid(); return; }

    const btn = e.target.closest('[data-act]');
    if (!btn) return;
    const { act, id } = btn.dataset;
    if (act === 'add') { change(id, 1); toast(`${byId[id].name} ajouté`); }
    if (act === 'inc') change(id, 1);
    if (act === 'dec') change(id, -1);
    if (act === 'rm') remove(id);
  });

  $('#open-cart').addEventListener('click', openCart);
  $('#close-cart').addEventListener('click', closeCart);
  $('#scrim').addEventListener('click', closeCart);
  $('#clear').addEventListener('click', () => {
    Object.keys(cart).forEach((id) => delete cart[id]);
    persist(); renderGrid(); renderCart();
  });

  $('#order-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    const err = $('#order-error');
    const nameField = form.elements.name;
    nameField.removeAttribute('aria-invalid');

    if (!count()) { err.textContent = 'Ajoute au moins un article avant d\'envoyer la commande.'; err.hidden = false; return; }
    if (!data.name.trim()) {
      err.textContent = 'Écris ton prénom pour que le café sache à qui appartient la commande.';
      err.hidden = false; nameField.setAttribute('aria-invalid', 'true'); nameField.focus(); return;
    }
    err.hidden = true;

    const lines = Object.entries(cart).map(([id, q]) => `• ${q} × ${byId[id].name} (${money(byId[id].price * q)})`);
    const text = [
      'Bonjour Brew & Bean, je voudrais passer commande :',
      '',
      ...lines,
      '',
      `Total : ${money(total())}`,
      `Prénom : ${data.name.trim()}`,
      `Passage : ${data.when}`,
      data.note && data.note.trim() ? `Précisions : ${data.note.trim()}` : ''
    ].filter((l, i, a) => l !== '' || (a[i - 1] !== '' && i !== a.length - 1)).join('\n');

    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
  });

  renderChips();
  renderGrid();
  renderCart();
})();
