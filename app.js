(() => {
  const $ = s => document.querySelector(s);
  const root = document.documentElement;
  let lang = 'ar';
  try { lang = localStorage.getItem('lang') || 'ar'; } catch (e) {}
  const picked = {};                       // item id -> chosen size index
  const t = o => o[lang];
  const num = n => n;                    // same digits as the printed menu
  const digits = s => `<bdi dir="ltr">${s}</bdi>`;
  const money = n => lang === 'ar' ? `<b>${num(n)}</b> <small>ر.س</small>` : `<small>SAR</small> <b>${n}</b>`;
  const winterTag = () => `<span class="tag">${lang === 'ar' ? 'في الشتاء فقط' : 'Winter only'}</span>`;

  function card(item, big) {
    const i = picked[item.id] || 0;
    const sizes = item.opts ? `<div class="sizes" role="group" aria-label="${lang === 'ar' ? 'الحجم' : 'Size'}">${
      item.opts.map((o, n) => `<button type="button" data-id="${item.id}" data-i="${n}" aria-pressed="${n === i}">${t(o)}</button>`).join('')}</div>` : '';
    const cal = item.cal ? `<span class="cal">${digits(item.cal)} ${lang === 'ar' ? 'سعرة' : 'cal'}</span>` : '';
    return `<article class="card ${big ? 'big' : ''} c-${item.cat}" data-card="${item.id}">
      <div class="pic">${item.winter ? winterTag() : ''}${artSVG(item.art)}</div>
      <div class="body">
        <h3>${t(item)}</h3>
        <div class="meta">${cal}<span class="price" aria-live="polite">${money(item.prices[i])}</span></div>
        ${sizes}
      </div></article>`;
  }

  function row(item) {
    const prices = item.prices.map((p, n) => `<li>${item.opts ? `<span>${t(item.opts[n])}</span>` : ''}<span class="price">${money(p)}</span></li>`).join('');
    const cal = item.cal ? `<span class="cal">${digits(item.cal)} ${lang === 'ar' ? 'سعرة' : 'cal'}</span>` : '';
    return `<article class="row n${item.prices.length}">
      <div class="thumb">${artSVG(item.art)}</div>
      <div class="name"><h4>${t(item)}</h4>${cal}${item.winter ? winterTag() : ''}</div>
      <ul class="prices">${prices}</ul></article>`;
  }

  function renderMenu() {
    $('#tabs').innerHTML = CATEGORIES.map(c => `<button type="button" data-jump="${c.id}">${t(c)}</button>`).join('');
    const refill = `<p class="refill">${lang === 'ar' ? `✱ إعادة تعبئة الكوب بـ ${REFILL} ر.س` : `✱ Cup refills for SAR ${REFILL}`}</p>`;
    $('#list').innerHTML = CATEGORIES.map(c => `${c.id === 'hot' ? refill : ''}
      <section class="group" id="g-${c.id}" aria-labelledby="h-${c.id}"><h3 id="h-${c.id}">${t(c)}</h3>
      <div class="rows">${MENU.filter(m => m.cat === c.id).map(row).join('')}</div></section>`).join('');
  }

  const ICONS = {
    instagram:'<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.3" cy="6.7" r=".6"/>',
    snapchat:'<path d="M12 3c3 0 5 2 5 5v3l2 .5-2 1.500c1 2 2 3 4 3.500-1 1.500-3 1-4 2s-2 2-5 .5c-3 1.500-4 .5-5-.5s-3-.5-4-2c2-.5 3-1.500 4-3.500L5 11.500l2-.5V8c0-3 2-5 5-5Z"/>',
    tiktok:'<path d="M14 3v12a4 4 0 1 1-4-4M14 3c0 3 2 5 5 5"/>',
    x:'<path d="M4 4l16 16M20 4 4 20"/>',
    whatsapp:'<path d="M4 20l1.500-4A8.500 8.500 0 1 1 9 19Z"/><path d="M9 9c0 3 3 6 6 6l1-2-2-1-1 1-2-2 1-1-1-2Z"/>'
  };
  const NAMES = { instagram:'Instagram', snapchat:'Snapchat', tiktok:'TikTok', x:'X', whatsapp:'WhatsApp' };

  function renderVisit() {
    const soon = `<span class="soon">${lang === 'ar' ? 'يُضاف قريباً' : 'Coming soon'}</span>`;
    const phone = SITE.phone ? `<a href="tel:${SITE.phone.replace(/\s/g, '')}" dir="ltr">${SITE.phone}</a>` : soon;
    const rows = [[{ar:'العنوان',en:'Address'}, t(SITE.address) || soon], [{ar:'أوقات العمل',en:'Hours'}, t(SITE.hours) || soon], [{ar:'للتواصل',en:'Phone'}, phone]];
    $('#info').innerHTML = rows.map(([k, v]) => `<div><dt>${t(k)}</dt><dd>${v}</dd></div>`).join('');
    $('#social').innerHTML = Object.entries(SITE.social).map(([k, url]) => {
      const svg = `<svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[k]}</svg>`;
      return `<li>${url ? `<a href="${url}" target="_blank" rel="noopener" aria-label="${NAMES[k]}">${svg}</a>`
        : `<span title="${NAMES[k]}" aria-label="${NAMES[k]}: ${lang === 'ar' ? 'يُضاف قريباً' : 'coming soon'}" role="img">${svg}</span>`}</li>`;
    }).join('');
    const pin = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 22s7-6.5 7-12a7 7 0 1 0-14 0c0 5.500 7 12 7 12Z"/><circle cx="12" cy="10" r="2.5"/></svg>';
    $('#map').innerHTML = pin + (SITE.mapUrl
      ? `<a class="btn solid" href="${SITE.mapUrl}" target="_blank" rel="noopener">${lang === 'ar' ? 'افتح الموقع في الخرائط' : 'Open in Maps'}</a>`
      : `<p>${lang === 'ar' ? 'موقعنا على الخريطة يُضاف قريباً' : 'Our map pin is coming soon'}</p>`);
  }

  function render() {
    root.lang = lang; root.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.querySelectorAll('[data-ar]').forEach(el => { el.innerHTML = el.dataset[lang]; });
    $('#lang').textContent = lang === 'ar' ? 'English' : 'العربية';
    $('#featureGrid').innerHTML = MENU.filter(m => m.feature).map(m => card(m, true)).join('');
    renderMenu(); renderVisit();
  }

  const closeNav = () => { $('.top').classList.remove('open'); $('.burger').setAttribute('aria-expanded', 'false'); };

  document.addEventListener('click', e => {
    const b = e.target.closest('button, a');
    if (!b) return;
    if (b.matches('[data-i]')) {
      const item = MENU.find(m => m.id === b.dataset.id);
      picked[item.id] = +b.dataset.i;
      // update only the matching cards so keyboard focus is kept
      document.querySelectorAll(`[data-card="${item.id}"]`).forEach(c => {
        c.querySelector('.price').innerHTML = money(item.prices[picked[item.id]]);
        c.querySelectorAll('[data-i]').forEach(x => x.setAttribute('aria-pressed', x.dataset.i === b.dataset.i));
      });
    } else if (b.dataset.jump) {
      $('#g-' + b.dataset.jump).scrollIntoView();
    } else if (b.classList.contains('burger')) {
      const open = $('.top').classList.toggle('open'); b.setAttribute('aria-expanded', open);
    } else if (b.id === 'lang') {
      lang = lang === 'ar' ? 'en' : 'ar';
      try { localStorage.setItem('lang', lang); } catch (err) {}
      render(); closeNav();
    } else if (b.closest('#nav')) closeNav();
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeNav();
  });

  addEventListener('scroll', () => $('.top').classList.toggle('stuck', scrollY > 30), { passive: true });
  $('#year').textContent = new Date().getFullYear();
  $('#heroArt').innerHTML = artSVG('red');
  render();
})();
