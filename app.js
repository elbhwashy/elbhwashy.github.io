{
  const $ = s => document.querySelector(s);
  const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
  const thumb = id => `assets/thumbs/${id}.webp`;
  const watch = id => `https://www.youtube.com/watch?v=${id}`;
  const img = (id, extra = '') => `<img src="${thumb(id)}" data-yt="${id}" alt="" loading="lazy" ${extra}>`;
  const time = id => { const s = DURATIONS[id]; return s ? `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}` : ''; };
  const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;
  const still = id => id.startsWith('img-');
  const upwork = 'https://www.upwork.com/freelancers/~01542f2ccf6fa0bb80';
  const count = p => plural(p.videos.length, still(p.videos[0][0]) ? 'image' : 'video');
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // A new video without a local thumbnail falls back to YouTube's image.
  document.addEventListener('error', e => {
    const id = e.target.dataset?.yt;
    if (id && !still(id) && !e.target.dataset.tried) { e.target.dataset.tried = 1; e.target.src = `https://i.ytimg.com/vi/${id}/hqdefault.jpg`; }
  }, true);

  /* Visit counter: page views, opened projects and contact clicks. The visitor's details are never put in the names.
     To leave your own visits out, open the site once in each browser with #toggle-goatcounter at the end of the address. */
  const waiting = [];
  const send = e => window.goatcounter?.count ? window.goatcounter.count(e) : waiting.push(e);
  const track = (path, title) => { if (GOATCOUNTER) send({ path, title, event: true }); };
  if (GOATCOUNTER) {
    const s = document.createElement('script');
    s.async = true;
    s.src = 'https://gc.zgo.at/count.js';
    s.dataset.goatcounter = `https://${GOATCOUNTER}.goatcounter.com/count`;
    s.onload = () => waiting.splice(0).forEach(send);
    document.head.append(s);
  }
  const places = [[/^mailto:/, 'Email'], [/^tel:/, 'Call'], [/\/\/wa\.me\//, 'WhatsApp'], [/linkedin\.com/, 'LinkedIn'], [/upwork\.com/, 'Upwork'], [/fiverr\.com/, 'Fiverr'], [/youtube\.com/, 'YouTube']];
  const clicked = e => {
    const a = e.target.closest?.('a[href]');
    const place = a && e.button !== 2 && places.find(([r]) => r.test(a.href))?.[1];
    if (place) track(`click-${place.toLowerCase()}`, `Clicked ${place}`);
  };
  document.addEventListener('click', clicked);
  document.addEventListener('auxclick', clicked);  // middle click opens a new tab

  /* Hero wall: stills from the projects on the inside of a cylinder */
  const wallIds = ['jpiwE-9SGFw', 'Fe5ZD_MUOkc', 'zJ9kE96w7b0', '7dP8ykAb_eo', 'DPzZJYSy83I', 'M6Yt3nRYdIo', 'CFbJPhDQh28', 'ZMOjCYAuDac', 'ZJ5YdQ1VIFU',
    'IqFujIOmVCI', '7lfoloxfQsg', 'fMKIuPp3puQ', 'zwlpLWzXCE4', 'Ro7wivzae3M', 'Vxe-ey3E68o', 'xFmmmPALiPU', 'RJ06xrDZ-Jk', 'P1O8cq7p3gE',
    'f4khGpy-Lbs', 'o7ZBjYvGEGE', 'cGP83_q41J8', '6HHYo1G1KxM', 'dCkGkFwTo9s', 'IXW6vloB19s', 'ZS14Z-fhvxI', 'giE4CCE-ixY', 'tyyaAhk23_o'];
  const owner = id => PROJECTS.find(p => p.videos.some(v => v[0] === id));
  const wall = $('#wall');
  wall.innerHTML = wallIds.map((id, i) => `<button type="button" tabindex="-1" data-open="${owner(id).id}" data-video="${id}" style="--c:${i % 9 - 4};--k:${Math.floor(i / 9) - 1}"><img src="${thumb(id)}" alt=""></button>`).join('');
  // The wall drifts slowly by itself and leans towards the pointer. It rests while a still is hovered or the wall is off screen.
  if (!calm) {
    let aim = 0, turn = 0, clock = 0, last = 0, seen = false, rest = false;
    const step = now => {
      if (!seen) return;
      const dt = Math.min(now - last, 50); last = now;
      if (!rest) clock += dt;
      turn += (aim + Math.sin(clock / 5200) * 5 - turn) * (1 - Math.exp(-dt / 420));
      wall.style.setProperty('--turn', `${turn.toFixed(3)}deg`);
      requestAnimationFrame(step);
    };
    new IntersectionObserver(([e]) => { const was = seen; seen = e.isIntersecting; if (seen && !was) { last = performance.now(); requestAnimationFrame(step); } }).observe($('.stage'));
    $('.hero').addEventListener('pointermove', e => { if (e.pointerType !== 'touch') aim = (e.clientX / innerWidth - .5) * 8; });
    $('.stage').addEventListener('pointerover', e => rest = !!e.target.closest('button'));
    $('.stage').addEventListener('pointerleave', () => rest = false);
  }

  /* Content rises into place the first time it is scrolled to */
  const io = calm ? null : new IntersectionObserver(list => list.forEach(e => {
    if (!e.isIntersecting && e.boundingClientRect.top > 0) return;
    io.unobserve(e.target);
    e.target.classList.add('in');
    setTimeout(() => e.target.classList.remove('rv', 'in'), 1700);
  }), { rootMargin: '0px 0px -7% 0px' });
  const reveal = (els, cols = 3) => { if (io) [...els].forEach((el, i) => { el.classList.add('rv'); el.style.setProperty('--wait', `${i % cols * 90}ms`); io.observe(el); }); };

  /* Project grid */
  let cat = 'all', run = 'any', all = false, order = PROJECTS;
  const FIRST = 13;  // projects shown before "Show all"
  const device = Object.fromEntries(DEVICES);
  const runsOn = p => p.runs.map(r => device[r]).join(', ');
  const grid = $('#grid'), q = $('#q');
  const text = p => [p.title, p.summary, p.details, p.year, p.platform, runsOn(p), ...p.features, ...p.tech, ...p.videos.map(v => v[1])].join(' ').toLowerCase();
  const names = Object.fromEntries(CATEGORIES);
  const ytLink = p => still(p.videos[0][0]) ? upwork : p.videos.length > 1 && p.playlist ? `https://www.youtube.com/playlist?list=${p.playlist}` : watch(p.videos[0][0]);

  $('#filters').innerHTML = CATEGORIES.map(([k, n]) => `<button type="button" data-cat="${k}">${n}</button>`).join('');

  $('#runs').innerHTML = DEVICES.map(([k, n]) => `<button type="button" data-run="${k}">${n}</button>`).join('');

  // On the PC and mobile lists, types are shown without the word VR.
  const type = c => run === 'pc' || run === 'mobile' ? names[c].replace(/^VR (.)/, (m, x) => x.toUpperCase()) : names[c];
  const draw = () => {
    const words = q.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    const shown = PROJECTS.filter(p => (cat === 'all' || p.cats.includes(cat)) && (run === 'any' || p.runs.includes(run)) && words.every(w => text(p).includes(w)));
    const roomy = cat === 'all' && run === 'any' && !words.length;
    const list = roomy && !all ? shown.slice(0, FIRST) : shown;
    order = shown.length ? shown : PROJECTS;
    $('#more').hidden = list.length === shown.length;
    $('#more button').textContent = `Show all ${shown.length} projects`;
    grid.innerHTML = list.map(p => `
      <article class="card${roomy && p.wide ? ' wide' : ''}">
        <button class="cover" type="button" data-open="${p.id}" aria-label="Open ${esc(p.title)}">${img(p.videos[0][0], 'class="on"')}<span class="go${still(p.videos[0][0]) ? ' pic' : ''}">${p.videos.length > 1 || still(p.videos[0][0]) ? count(p) : 'Play ' + time(p.videos[0][0])}</span></button>
        <h3><button type="button" data-open="${p.id}">${esc(p.title)}</button></h3>
        <p>${esc(p.summary)}</p>
        <p class="meta">${p.year}, ${p.cats.map(type).join(', ')}</p>${p.runs.length ? `
        <p class="meta">Runs on ${runsOn(p)}</p>` : ''}
        <div class="foot"><button type="button" data-open="${p.id}" aria-label="Details of ${esc(p.title)}">${still(p.videos[0][0]) ? 'View details' : 'Watch and read more'}</button><a href="${ytLink(p)}" target="_blank" rel="noopener" aria-label="${esc(p.title)} on ${still(p.videos[0][0]) ? 'Upwork' : 'YouTube'}">${still(p.videos[0][0]) ? 'Upwork' : 'YouTube'}</a></div>
      </article>`).join('') || '<p class="empty">No project matches that. Try another word, type or device.</p>';
    $('#count').textContent = list.length === PROJECTS.length ? `Showing all ${PROJECTS.length} projects` : `Showing ${list.length} of ${PROJECTS.length} projects`;
    document.querySelectorAll('#filters button').forEach(b => b.setAttribute('aria-pressed', b.dataset.cat === cat));
    document.querySelectorAll('#runs button').forEach(b => b.setAttribute('aria-pressed', b.dataset.run === run));
  };
  $('#more button').addEventListener('click', () => { all = true; draw(); reveal([...grid.children].slice(FIRST)); grid.children[FIRST].querySelector('.cover').focus({ preventScroll: true }); });
  q.addEventListener('input', draw);
  draw();
  reveal(grid.children);

  /* Hovering a card: the cover tilts towards the pointer and flips through stills */
  let flip, tilted;
  const reset = card => {
    clearInterval(flip);
    if (!card) return;
    const c = card.querySelector('.cover');
    c.style.removeProperty('--rx');
    c.style.removeProperty('--ry');
    c.querySelectorAll('img').forEach((m, i) => m.classList.toggle('on', i === 0));
  };
  const stills = p => {
    const id = p.videos[0][0];
    return p.videos.length > 1
      ? p.videos.slice(1, 6).map(v => img(v[0]))
      : Array.from({ length: FRAMES[id] || 0 }, (_, i) => `<img src="assets/frames/${id}-${i + 1}.webp" alt="">`);
  };
  grid.addEventListener('pointermove', e => {
    if (calm || e.pointerType === 'touch') return;
    const card = e.target.closest('.card');
    if (card !== tilted) {
      reset(tilted);
      tilted = card;
      if (card) {
        const c = card.querySelector('.cover');
        const more = stills(PROJECTS.find(x => x.id === c.dataset.open));
        if (more.length && c.querySelectorAll('img').length < 2) c.querySelector('img').insertAdjacentHTML('afterend', more.join(''));
        const all = [...c.querySelectorAll('img')];
        let i = 0;
        if (all.length > 1) flip = setInterval(() => {
          const next = (i + 1) % all.length;
          if (!all[next].complete) return;
          all[i].classList.remove('on');
          all[i = next].classList.add('on');
        }, 850);
      }
    }
    if (!card) return;
    const c = card.querySelector('.cover'), r = card.getBoundingClientRect();
    c.style.setProperty('--ry', `${((e.clientX - r.left) / r.width - .5) * 8}deg`);
    c.style.setProperty('--rx', `${(.5 - (e.clientY - r.top) / r.height) * 6}deg`);
  });
  grid.addEventListener('pointerleave', () => { reset(tilted); tilted = null; });

  /* Project window with the player */
  const dlg = $('#dlg');
  let open;
  const play = id => {
    const v = open.videos.find(x => x[0] === id) || open.videos[0];
    // YouTube refuses to play inside a page opened straight from disk, so link out in that case.
    $('#screen').innerHTML = still(v[0]) ? `<img src="${thumb(v[0])}" alt="${esc(open.title + ': ' + v[1])}">` : location.protocol === 'file:'
      ? `<a href="${watch(v[0])}" target="_blank" rel="noopener">${img(v[0])}<span class="go">Play on YouTube</span></a>`
      : `<iframe src="https://www.youtube-nocookie.com/embed/${v[0]}?autoplay=1&rel=0&playsinline=1" title="${esc(open.title + ': ' + v[1])}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`;
    $('#now').textContent = v[1];
    $('#yt').href = still(v[0]) ? upwork : watch(v[0]);
    $('#yt').textContent = still(v[0]) ? 'See it on Upwork' : 'Watch on YouTube';
    document.querySelectorAll('#list button').forEach(b => b.setAttribute('aria-current', b.dataset.video === v[0]));
  };
  const show = (id, video) => {
    const p = PROJECTS.find(x => x.id === id);
    if (!p) return;
    open = p;
    track(`project-${id}`, `Opened ${p.title}`);
    $('#d-title').textContent = p.title;
    $('#listhead').textContent = count(p);
    $('#list').innerHTML = p.videos.map(([v, l]) => `<li><button type="button" data-video="${v}">${img(v)}<span>${esc(l)}<small>${time(v)}</small></span></button></li>`).join('');
    $('#info').innerHTML = `
      <div><h3>About the project</h3><p>${esc(p.details)}</p><ul>${p.features.map(f => `<li>${esc(f)}</li>`).join('')}</ul></div>
      <dl><dt>Year</dt><dd>${p.year}</dd><dt>Built with</dt><dd>${p.tech.map(esc).join(', ')}</dd>${p.runs.length ? `<dt>Runs on</dt><dd>${runsOn(p)}</dd>` : ''}${p.platform ? `<dt>Devices</dt><dd>${esc(p.platform)}</dd>` : ''}<dt>Type</dt><dd>${p.cats.map(c => names[c]).join(', ')}</dd></dl>`;
    const next = order[(order.indexOf(p) + 1) % order.length];
    $('#next').dataset.open = next.id;
    $('#next b').textContent = next.title;
    $('#next').hidden = next === p;
    if (dlg.open) $('#d-title').focus({ preventScroll: true }); else dlg.showModal();
    dlg.scrollTop = 0;
    play(video);
    history.replaceState(null, '', `#project-${id}`);
    document.documentElement.style.overflow = 'hidden';
  };
  dlg.addEventListener('close', () => {
    if (dlg.open) return;
    $('#screen').innerHTML = '';
    document.documentElement.style.overflow = '';
    history.replaceState(null, '', location.pathname + location.search);
  });
  $('#close').addEventListener('click', () => dlg.close());
  dlg.addEventListener('click', e => {
    if (e.target === dlg) return dlg.close();
    const b = e.target.closest('#list button');
    if (b) play(b.dataset.video);
  });

  document.addEventListener('click', e => {
    const o = e.target.closest('[data-open]');
    if (o) return show(o.dataset.open, o.dataset.video);
    const c = e.target.closest('[data-cat]');
    if (c) { cat = c.dataset.cat; if (!c.closest('#filters')) { run = 'any'; q.value = ''; } draw(); reveal(grid.children); if (!c.closest('#filters')) $('#work').scrollIntoView(); }
    const r = e.target.closest('[data-run]');
    if (r) { run = r.dataset.run; if (!r.closest('#runs')) { cat = 'all'; q.value = ''; } draw(); reveal(grid.children); if (!r.closest('#runs')) $('#work').scrollIntoView(); }
  });

  $('#contracts').innerHTML = CONTRACTS.map(([t, y]) => `<li>${esc(t)}<span>${y}</span></li>`).join('');

  /* Example projects under each device */
  const examples = { pc: ['safety-hazards', 'teknoverse', 'world-defense', 'space-fight', 'vr-park'], vr: ['world-defense', 'cpr', 'anatomy', 'science-lessons', 'vr-park'], mobile: ['teknoverse', 'safety-hazards', 'space-fight', 'knife-hit', 'golf-ar'] };
  document.querySelectorAll('[data-list]').forEach(el => {
    el.innerHTML = examples[el.dataset.list].map(id => `<button type="button" data-open="${id}">${esc(PROJECTS.find(p => p.id === id).title)}</button>`).join('');
  });

  /* Contact details that are filled in */
  const digits = s => s.replace(/\D/g, '');
  const out = 'target="_blank" rel="noopener"';
  $('#reach').innerHTML = [
    CONTACT.email && `<div><span>Email</span><a class="main" href="mailto:${CONTACT.email}?subject=${encodeURIComponent('Unity project')}">${esc(CONTACT.email)}</a></div>`,
    CONTACT.linkedin && `<div><span>LinkedIn</span><a class="main" href="${esc(CONTACT.linkedin)}" ${out}>Sobhy Elbhwashy</a></div>`,
    ...CONTACT.phones.map(n => `<div><span>Phone and WhatsApp</span><a class="main" href="tel:+${digits(n)}">${esc(n)}</a><p><a href="tel:+${digits(n)}" aria-label="Call ${esc(n)}">Call</a><a href="https://wa.me/${digits(n)}" ${out} aria-label="WhatsApp ${esc(n)}">WhatsApp</a></p></div>`)
  ].filter(Boolean).join('');

  /* Reviews */
  $('#quotes').innerHTML = REVIEWS.map(([t, n, where, job, site]) => `<figure><blockquote>“${esc(t)}”</blockquote><figcaption><b>${esc(n)}</b>${where ? ', ' + esc(where) : ''}<br>${esc(job)}, via ${site}</figcaption></figure>`).join('');

  reveal(document.querySelectorAll('.band .head, .end h2, .jobs, .contracts, .quotes figure:first-child'), 1);
  reveal(document.querySelectorAll('.kits article, .skills article'));
  reveal(document.querySelectorAll('.facts dl div'), 4);
  reveal(document.querySelectorAll('.time li, .stack div'), 1);

  /* The menu marks the section being read */
  const links = [...document.querySelectorAll('.nav nav a')];
  const marks = new IntersectionObserver(list => list.forEach(e => {
    const a = links.find(x => x.hash === '#' + e.target.id);
    if (a) e.isIntersecting ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current');
  }), { rootMargin: '-45% 0px -54% 0px' });
  links.forEach(a => marks.observe($(a.hash)));

  // Shareable links such as #project-cpr open the project directly.
  const fromHash = () => { const m = location.hash.match(/^#project-(.+)/); if (m) show(m[1]); };
  addEventListener('hashchange', fromHash);
  fromHash();
}
