(() => {
  'use strict';

  // Café WhatsApp number (international format, no + or spaces)
  const WHATSAPP_NUMBER = '212694136313';
  const CURRENCY = 'MAD';
  const STORAGE_KEY = 'bb-cart-v1';

  const PRODUCTS = [
    { id: 'espresso',  cat: 'Chaud',   name: 'Espresso',          desc: 'Court, intense, un seul shot.',                 price: 15, tone: '--peach' },
    { id: 'cappuccino',cat: 'Chaud',   name: 'Cappuccino',        desc: 'Espresso, lait chaud, mousse épaisse.',         price: 25, tone: '--lilac' },
    { id: 'latte',     cat: 'Chaud',   name: 'Latte vanille',     desc: 'Doux et long, un trait de vanille.',            price: 28, tone: '--butter' },
    { id: 'mint-tea',  cat: 'Chaud',   name: 'Thé à la menthe',   desc: 'Théière pour une personne, menthe fraîche.',    price: 18, tone: '--mint' },
    { id: 'iced-latte',cat: 'Glacé',   name: 'Iced latte',        desc: 'Espresso sur glace, lait froid.',               price: 30, tone: '--mint' },
    { id: 'cold-brew', cat: 'Glacé',   name: 'Cold brew',         desc: 'Infusé 18 heures, sans amertume.',              price: 32, tone: '--rose' },
    { id: 'lemonade',  cat: 'Glacé',   name: 'Limonade menthe',   desc: 'Citron pressé, menthe, un peu de sucre.',       price: 24, tone: '--butter' },
    { id: 'croissant', cat: 'Gourmand',name: 'Croissant beurre',  desc: 'Feuilleté, sorti du four à 7 h.',               price: 12, tone: '--rose' },
    { id: 'pain-choc', cat: 'Gourmand',name: 'Pain au chocolat',  desc: 'Deux barres de chocolat noir.',                 price: 14, tone: '--peach' },
    { id: 'cookie',    cat: 'Gourmand',name: 'Cookie pépites',    desc: 'Moelleux au centre, croquant autour.',          price: 15, tone: '--lilac' },
    { id: 'msemen',    cat: 'Gourmand',name: 'Msemen miel',       desc: 'Crêpe feuilletée, miel de fleurs.',             price: 16, tone: '--mint' }
  ];

  const CATS = ['Tout', ...new Set(PRODUCTS.map((p) => p.cat))];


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
        <div class="art"><img src="images/menu/${p.id}.jpg" alt="${p.name}" width="900" height="540" loading="lazy" decoding="async"></div>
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
      'Bonjour, je viens de tester la démo Brew & Bean. Commande simulée :',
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

