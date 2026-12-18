/* Lucky or Yucky – game flow. */
(function () {
  const L = window.LOY;
  const $ = id => document.getElementById(id);
  const rnd = n => Math.floor(Math.random() * n);
  const pick = a => a[rnd(a.length)];
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const T = ms => reduced ? Math.min(ms, 250) : ms;

  /* ---------- storage ---------- */
  const store = {
    get(k, d) { try { const v = localStorage.getItem('loy.' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem('loy.' + k, JSON.stringify(v)); } catch (e) {} }
  };

  /* ---------- state ---------- */
  const st = {
    cfg: store.get('cfg', { char: 'meerkat', name: 'סוריקטה', color: null }),
    mood: 50, round: 0, lastCat: null, recent: [],
    items: [], hints: [], type: null, phase: 'idle', inspected: -1,
    got: [], counts: { good: 0, bad: 0, silly: 0 }, peak: 50, low: 50
  };
  let lastPointer = 'mouse';
  let nextTimer = null, nextResolve = null;

  /* ---------- screens ---------- */
  function show(id) {
    document.querySelectorAll('.screen').forEach(s => s.classList.toggle('on', s.id === id));
    window.scrollTo(0, 0);
  }

  function lineFor(it) {
    const c = L.charById(st.cfg.char);
    return Array.isArray(it.line) ? it.line[c.g === 'f' ? 1 : 0] : it.line;
  }

  /* ---------- avatars ---------- */
  function drawAv(el, cfg) { el.innerHTML = L.avatarSVG(cfg); }
  function setFace(el, face) { el.dataset.face = face; }
  function setFx(el, list) {
    el.classList.remove('fx-on-cloud', 'fx-on-stink', 'fx-on-sparkle', 'fx-on-boom');
    (list || []).forEach(f => el.classList.add('fx-on-' + f));
  }
  function setAnim(el, a) {
    el.classList.remove('a-hop', 'a-shake', 'a-slump', 'a-slip', 'a-spin');
    if (a) { void el.offsetWidth; el.classList.add('a-' + a); }
  }
  /* a place replaces the whole background of a screen */
  function setPlace(el, it) {
    el.classList.toggle('place', !!it);
    if (it) { el.style.setProperty('--place-w', `url(${it.bgw})`); el.style.setProperty('--place-t', `url(${it.bgt})`); }
  }
  const preloaded = new Set();
  function preloadPlace(it) {
    if (!it.bgw || preloaded.has(it.id)) return;
    preloaded.add(it.id);
    const wide = matchMedia('(min-width:860px) and (min-aspect-ratio:4/3)').matches;
    new Image().src = wide ? it.bgw : it.bgt;
  }
  function idleFace() { return st.mood >= 70 ? 'happy' : st.mood <= 30 ? 'sad' : 'neutral'; }

  /* ---------- start ---------- */
  function refreshBest() {
    const b = store.get('best', null), n = store.get('album', []).length;
    $('best1').textContent = b == null ? '' : `השיא שלך: מצב רוח ${b} · באלבום ${n} מתוך ${L.ITEMS.length} פרסים`;
  }

  /* ---------- character pick ---------- */
  function buildPick() {
    $('char-grid').innerHTML = L.CHARS.filter(c => !c.hidden).map(c =>
      `<button class="char" data-id="${c.id}"><span class="av av-mini" data-face="happy">${L.avatarSVG({ char: c.id })}</span><b>${c.name}</b></button>`
    ).join('');
  }
  $('char-grid').addEventListener('click', e => {
    const b = e.target.closest('.char'); if (!b) return;
    L.sfx('tap');
    const c = L.charById(b.dataset.id);
    st.cfg = { char: c.id, name: c.name, color: null };
    openCustom();
  });

  /* ---------- customize ---------- */
  function swatchKind(c) { return c.kind === 'human' ? 'human' : c.kind === 'parrot' ? 'parrot' : c.kind === 'meerkat' ? 'meerkat' : 'animal'; }
  function openCustom() {
    const c = L.charById(st.cfg.char);
    $('in-name').value = st.cfg.name || c.name;
    $('sw-lbl').hidden = $('swatches').hidden = !!c.img;
    $('sw-lbl').textContent = c.kind === 'human' ? 'צבע חולצה' : c.kind === 'parrot' ? 'צבע נוצות' : 'צבע פרווה';
    const list = [c.top].concat(L.SWATCHES[swatchKind(c)].filter(x => x !== c.top)).slice(0, 7);
    const cur = st.cfg.color || c.top;
    $('swatches').innerHTML = list.map((col, i) =>
      `<button class="sw" role="radio" aria-checked="${col === cur}" aria-label="צבע ${i + 1}" data-c="${col}" style="--c:${col}"></button>`).join('');
    drawAv($('av-preview'), st.cfg);
    show('s-custom');
    setTimeout(() => $('in-name').focus({ preventScroll: true }), 50);
  }
  $('swatches').addEventListener('click', e => {
    const b = e.target.closest('.sw'); if (!b) return;
    L.sfx('tap');
    st.cfg.color = b.dataset.c;
    $('swatches').querySelectorAll('.sw').forEach(s => s.setAttribute('aria-checked', s === b));
    drawAv($('av-preview'), st.cfg);
    setAnim($('av-preview'), 'hop');
  });
  $('in-name').addEventListener('keydown', e => { if (e.key === 'Enter') $('b-go').click(); });
  $('b-back').onclick = () => { L.sfx('tap'); show('s-pick'); };
  $('b-go').onclick = () => {
    L.unlockAudio(); L.sfx('tap');
    st.cfg.name = $('in-name').value.trim() || L.charById(st.cfg.char).name;
    store.set('cfg', { char: st.cfg.char, name: st.cfg.name, color: st.cfg.color });
    newGame();
  };

  /* ---------- game ---------- */
  function newGame() {
    Object.assign(st, { mood: 50, round: 0, lastCat: null, recent: [], got: [], counts: { good: 0, bad: 0, silly: 0 }, peak: 50, low: 50 });
    st.cfg.worn = {}; st.cfg.soot = false; st.cfg.tint = null; st.cfg.form = null; st.cfg.size = 1; st.home = null; st.homeCount = 0;
    setPlace($('s-game'), null);
    const av = $('av-game');
    av.style.scale = '';
    drawAv(av, st.cfg); setFace(av, 'neutral'); setFx(av, []);
    $('nametag').textContent = st.cfg.name;
    setMood(0, true);
    show('s-game');
    nextRound();
  }

  function setMood(d, silent) {
    st.mood = Math.max(0, Math.min(100, st.mood + d));
    st.peak = Math.max(st.peak, st.mood); st.low = Math.min(st.low, st.mood);
    $('m-fill').style.width = st.mood + '%';
    $('m-num').textContent = st.mood;
    $('meter').setAttribute('aria-valuenow', st.mood);
    $('meter').style.setProperty('--hue', Math.round(st.mood * 1.2));
    if (!silent && d) {
      const f = document.createElement('span');
      f.className = 'delta ' + (d > 0 ? 'up' : 'down');
      f.textContent = (d > 0 ? '+' : '') + d;
      $('meter').appendChild(f);
      setTimeout(() => f.remove(), 1600);
    }
  }

  function chooseItems(cat) {
    const pool = shuffle(L.ITEMS.filter(i => i.cat === cat && !st.recent.includes(i.id)));
    const full = pool.length >= 3 ? pool : shuffle(L.ITEMS.filter(i => i.cat === cat));
    const good = full.filter(i => i.type === 'good'), notGood = full.filter(i => i.type !== 'good');
    // usually one good and one not-good, then anything
    const out = [];
    if (good.length && Math.random() < .9) out.push(good[0]);
    if (notGood.length && Math.random() < .9) out.push(notGood[0]);
    for (const i of full) { if (out.length >= 3) break; if (!out.includes(i)) out.push(i); }
    return shuffle(out);
  }

  /* stickers on a container: usually true, sometimes a decoy */
  function stickersFor(it, cat) {
    const t = it.tags, c = new Set();
    if (t.includes('alive')) c.add(pick(t.includes('claws') ? ['paw', 'scratch', 'eyes'] : ['eyes', 'paw']));
    if (t.includes('hot') || it.act === 'spicy') c.add('flame');
    if (t.includes('cold')) c.add('snow');
    if (t.includes('fragile')) c.add('fragile');
    if (t.includes('slosh') || t.includes('slime')) c.add('puddle');
    if (['eat', 'drink', 'spicy', 'potion', 'alpaca', 'grow', 'shrink'].includes(it.act) && cat !== 'food') c.add('food');
    if (it.wt === 3) c.add('heavy');
    if (it.wt === 1 && it.size >= 2) c.add('light');
    if (it.type === 'good' && Math.random() < .4) c.add('gold');
    if (it.type === 'bad' && Math.random() < .4) c.add('skull');
    const out = shuffle([...c]).filter(() => Math.random() < .7).slice(0, 2);
    if (Math.random() < .15) {
      const decoy = pick(Object.keys(L.STICKER_W).filter(k => !out.includes(k) && !(cat === 'food' && k === 'food')));
      if (out.length < 2) out.push(decoy); else out[1] = decoy;
    }
    return out;
  }

  function makeHint(it, cat) {
    const honest = Math.random() < .7;
    const other = v => pick([1, 2, 3].filter(x => x !== v));
    const qTrue = { good: 'fancy', bad: 'shabby', silly: 'weird' }[it.type];
    const r = Math.random();
    const q = r < .6 ? qTrue : r < .78 ? 'plain' : pick(['fancy', 'shabby', 'weird'].filter(x => x !== qTrue));
    return {
      size: honest || Math.random() < .5 ? it.size : other(it.size),
      wt: Math.random() < .7 ? it.wt : other(it.wt),
      q,
      smelly: it.tags.includes('smelly') ? Math.random() < .85 : Math.random() < .08,
      hot: it.tags.includes('hot') && Math.random() < .85,
      sound: it.tags.find(t => ['rattle', 'slosh', 'squeak', 'tick'].includes(t)),
      alive: it.tags.includes('alive') ? Math.random() < .85 : Math.random() < .05,
      stickers: stickersFor(it, cat)
    };
  }

  function nextRound() {
    st.round++;
    const cats = Object.keys(L.THEMES).filter(c => c !== st.lastCat && !(c === 'home' && st.homeCount >= 3));
    const cat = pick(cats); st.lastCat = cat;
    if (cat === 'home') st.homeCount++;
    st.type = pick(L.TYPES_BY_CAT[cat] || ['curtain', 'box', 'gift', 'sheet']);
    st.items = chooseItems(cat);
    st.items.forEach(preloadPlace);
    st.recent = st.recent.concat(st.items.map(i => i.id)).slice(-9);
    st.hints = st.items.map(it => makeHint(it, cat));
    st.inspected = -1;
    st.phase = 'choose';

    $('round').textContent = `סבב ${st.round}/${L.ROUNDS}`;
    $('sign-t').textContent = L.THEMES[cat];
    const sign = $('sign'); sign.classList.remove('swing'); void sign.offsetWidth; sign.classList.add('swing');
    $('conts').className = 'conts t-' + st.type;
    $('conts').innerHTML = st.items.map((it, i) => L.containerHTML(st.type, st.hints[i], it, i)).join('');
    $('b-this').hidden = true; $('b-next').hidden = true;
    $('prompt').textContent = lastPointer === 'touch'
      ? 'געו כדי לבדוק, ושוב כדי לבחור'
      : 'רחפו מעל כדי לבדוק, ולחצו כדי לבחור';
    $('bubble').classList.remove('on');
    const av = $('av-game');
    setFace(av, idleFace()); setFx(av, []); setAnim(av, null);
  }

  /* inspect = wobble + hint + sound */
  function inspect(i, withSound = true) {
    if (st.phase !== 'choose') return;
    const conts = [...$('conts').children];
    conts.forEach((c, j) => c.classList.toggle('inspect', j === i));
    if (i < 0) { st.inspected = -1; $('b-this').hidden = true; return; }
    const el = conts[i];
    el.classList.remove('wob'); void el.offsetWidth; el.classList.add('wob');
    if (withSound && st.inspected !== i) {
      const h = st.hints[i];
      h.sound ? L.sfx(h.sound) : h.alive ? L.sfx('alive') : L.sfx('wobble');
    }
    st.inspected = i;
    $('b-this').hidden = false;
  }

  const conts = $('conts');
  document.addEventListener('pointerdown', e => { lastPointer = e.pointerType === 'mouse' ? 'mouse' : (e.pointerType || 'mouse'); }, true);
  conts.addEventListener('pointerover', e => {
    if (e.pointerType !== 'mouse') return;
    const b = e.target.closest('.cont'); if (b) inspect(+b.dataset.i);
  });
  conts.addEventListener('focusin', e => {
    const b = e.target.closest('.cont'); if (b && lastPointer === 'mouse') inspect(+b.dataset.i);
  });
  conts.addEventListener('click', e => {
    const b = e.target.closest('.cont'); if (!b || st.phase !== 'choose') return;
    L.unlockAudio();
    const i = +b.dataset.i;
    if (lastPointer === 'mouse' || st.inspected === i) choose(i);
    else inspect(i);
  });
  $('b-this').onclick = () => { if (st.inspected >= 0) choose(st.inspected); };

  /* ---------- flying items ---------- */
  function fly(fromEl, toRect, opt = {}) {
    const a = fromEl.getBoundingClientRect();
    const img = document.createElement('img');
    img.src = opt.src || fromEl.src; img.className = 'flyer'; img.alt = '';
    const w = a.width, h = a.height;
    Object.assign(img.style, { left: a.left + 'px', top: a.top + 'px', width: w + 'px', height: h + 'px' });
    $('fly-layer').appendChild(img);
    const tw = opt.size ? opt.size : Math.max(24, Math.min(toRect.width, toRect.height) * 1.1);
    const sc = tw / Math.max(w, h);
    const dx = toRect.left + toRect.width / 2 - (a.left + w / 2);
    const dy = toRect.top + toRect.height / 2 - (a.top + h / 2);
    const lift = reduced ? 0 : -Math.max(80, Math.abs(dx) * .4);
    const anim = img.animate([
      { transform: 'translate(0,0) scale(1) rotate(0)' },
      { transform: `translate(${dx * .5}px,${dy * .5 + lift}px) scale(${(1 + sc) / 2}) rotate(${opt.spin ? 200 : 8}deg)`, offset: .5 },
      { transform: `translate(${dx}px,${dy}px) scale(${sc}) rotate(${opt.spin ? 360 : 0}deg)` }
    ], { duration: T(opt.ms || 800), easing: 'cubic-bezier(.5,0,.4,1)', fill: 'forwards' });
    return anim.finished.then(() => img);
  }

  function anim(el, frames, ms, easing = 'ease-in-out') {
    return el.animate(frames, { duration: T(ms), easing, fill: 'forwards' }).finished;
  }

  function say(text, cls) {
    const b = $('bubble');
    b.className = 'bubble on ' + (cls || '');
    b.textContent = text;
  }

  /* ---------- choosing & reacting ---------- */
  async function choose(i) {
    if (st.phase !== 'choose') return;
    st.phase = 'reveal';
    L.sfx('tap');
    const conts = [...$('conts').children];
    conts.forEach((c, j) => { c.classList.toggle('chosen', j === i); c.classList.toggle('dim', j !== i); c.classList.remove('inspect'); });
    $('b-this').hidden = true; $('prompt').textContent = '';
    const el = conts[i], it = st.items[i];
    await wait(T(350));
    el.classList.add('open');
    L.sfx('open');
    if (it.type === 'good') el.classList.add('party');
    await wait(T(900));
    say(it.name, 'label');
    await react(it, el.querySelector('.prize'));
    st.got.push(it.id); st.counts[it.type]++;
    const album = store.get('album', []);
    if (!album.includes(it.id)) { album.push(it.id); store.set('album', album); }

    // what you missed
    await wait(T(500));
    conts.forEach((c, j) => { if (j !== i) { c.classList.remove('dim'); c.classList.add('open', 'missed'); } });
    if (conts.length > 1) L.sfx('open');
    st.phase = 'react';
    const over = st.round >= L.ROUNDS || st.mood <= 0 || st.mood >= 100;
    await waitNext(over ? 'לסיכום' : 'המשך');
    if (over) endGame(); else nextRound();
  }

  function waitNext(label) {
    const b = $('b-next');
    b.querySelector('span').textContent = label;
    b.hidden = false;
    const bar = $('next-bar');
    bar.style.transition = 'none'; bar.style.width = '0%';
    void bar.offsetWidth;
    bar.style.transition = 'width 10s linear'; bar.style.width = '100%';
    setTimeout(() => b.focus({ preventScroll: true }), 30);
    return new Promise(res => {
      nextResolve = () => { clearTimeout(nextTimer); nextResolve = null; b.hidden = true; res(); };
      nextTimer = setTimeout(() => nextResolve && nextResolve(), 10000);
    });
  }
  $('b-next').onclick = () => { L.sfx('tap'); nextResolve && nextResolve(); };

  async function react(it, prizeEl) {
    const av = $('av-game');
    const line = lineFor(it);
    const sound = { good: 'good', bad: 'bad', silly: 'silly' }[it.type];
    prizeEl.style.visibility = 'hidden';
    if (it.sfx) setTimeout(() => L.sfx(it.sfx), T(450));

    if (['eat', 'drink', 'spicy', 'potion', 'alpaca', 'grow', 'shrink'].includes(it.act)) {
      const img = await fly(prizeEl, L.anchorRect(av, 'mouth'), { size: 58 });
      setFace(av, 'chew');
      if (['drink', 'potion', 'alpaca'].includes(it.act)) L.sfx('gulp'); else L.sfx('chomp');
      await anim(img, [
        { transform: getComputedStyle(img).transform, clipPath: 'inset(0 0 0 0)' },
        { transform: getComputedStyle(img).transform + ' scale(.6)', clipPath: 'inset(0 0 0 40%)', offset: .5 },
        { transform: getComputedStyle(img).transform + ' scale(.2)', clipPath: 'inset(0 0 0 80%)', opacity: 0 }
      ], 900);
      img.remove();
      if (it.act === 'spicy') {
        setFace(av, 'spicy'); setAnim(av, 'shake'); L.sfx('bad');
        say(line, 'bad');
      } else if (it.act === 'potion') {
        L.sfx('magic');
        st.cfg.tint = pick(['#22c55e', '#a855f7', '#06b6d4', '#f43f5e', '#facc15']);
        drawAv(av, st.cfg); setFace(av, 'shock'); setAnim(av, 'spin'); setFx(av, ['sparkle']);
        say(line, 'silly');
      } else if (it.act === 'alpaca') {
        await wait(T(250));
        L.sfx('magic'); poof(av);
        await wait(T(180));
        st.cfg.form = 'alpaca'; drawAv(av, st.cfg); setFace(av, 'happy'); setAnim(av, 'spin'); setFx(av, ['sparkle']);
        say(line, 'silly');
      } else if (it.act === 'grow' || it.act === 'shrink') {
        await wait(T(200));
        const from = st.cfg.size || 1;
        const to = it.act === 'grow' ? Math.min(1.45, from * 1.25) : Math.max(.5, from * .72);
        L.sfx(it.act);
        await resize(av, from, to);
        st.cfg.size = to;
        if (it.act === 'grow') { setFace(av, 'happy'); setAnim(av, 'hop'); setFx(av, ['sparkle']); L.sfx('good'); }
        else { setFace(av, 'shock'); setAnim(av, 'shake'); L.sfx('silly'); }
        say(Math.abs(to - from) < .01 ? lineFor({ line: it.act === 'grow' ? ['לא יכול לגדול יותר!', 'לא יכולה לגדול יותר!'] : ['לא יכול להתכווץ יותר!', 'לא יכולה להתכווץ יותר!'] }) : line, it.act === 'grow' ? 'good' : 'silly');
      } else if (it.cry) {
        await wait(T(250));
        setFace(av, 'sad'); setAnim(av, 'slump'); setFx(av, ['cloud']); L.sfx('bad');
        say(line, 'bad');
      } else if (it.type === 'bad') {
        await wait(T(250));
        setFace(av, 'gross'); setAnim(av, 'shake');
        const how = pick(['spit', 'throw', 'burp']);
        if (how === 'burp') {
          setFace(av, 'burp'); L.sfx('burp'); say('בווווררררפ!', 'burp');
          await wait(T(1100)); setFace(av, 'gross'); say(line, 'bad');
        } else {
          const m = L.anchorRect(av, 'mouth');
          const out = document.createElement('img');
          out.src = it.img; out.className = 'flyer'; out.alt = '';
          Object.assign(out.style, { left: (m.left - 16) + 'px', top: (m.top - 16) + 'px', width: '40px', height: '40px' });
          $('fly-layer').appendChild(out);
          L.sfx('spit');
          say(how === 'spit' ? 'פטוּ!' : 'עוף מפה!', 'bad');
          const dir = m.left > innerWidth / 2 ? 1 : -1;
          await anim(out, [
            { transform: 'translate(0,0) scale(.6) rotate(0)' },
            { transform: `translate(${dir * 140}px,${how === 'throw' ? -180 : -40}px) scale(1.1) rotate(${dir * 300}deg)`, offset: .45 },
            { transform: `translate(${dir * 260}px,${innerHeight}px) scale(1) rotate(${dir * 700}deg)` }
          ], 1100, 'cubic-bezier(.3,.1,.6,1)');
          out.remove();
          say(line, 'bad');
        }
        L.sfx('bad');
        setFx(av, it.tags.includes('smelly') ? ['stink', 'cloud'] : ['cloud']);
      } else if (it.type === 'silly') {
        setFace(av, 'shock'); setAnim(av, 'shake'); L.sfx('silly'); say(line, 'silly');
      } else {
        setFace(av, 'happy'); setAnim(av, 'hop'); setFx(av, ['sparkle']); L.sfx('good'); say(line, 'good');
      }
    } else if (it.act === 'bomb') {
      await fly(prizeEl, L.anchorRect(av, 'hand'), { ms: 700 }).then(async img => {
        L.sfx('tick'); setFace(av, 'shock');
        await anim(img, [{ transform: getComputedStyle(img).transform }, { transform: getComputedStyle(img).transform + ' scale(1.3)' }], 900, 'ease-in');
        img.remove();
      });
      setFx(av, ['boom']); L.sfx('boom');
      st.cfg.soot = true; drawAv(av, st.cfg); setFace(av, 'shock'); setAnim(av, 'shake');
      await wait(T(500));
      setFx(av, ['cloud']); setFace(av, 'sad');
      say(line, 'bad');
    } else if (it.act === 'slip') {
      const img = await fly(prizeEl, L.anchorRect(av, 'feet'), { ms: 700 });
      L.sfx('slip'); setFace(av, 'shock'); setAnim(av, 'slip');
      say(line, 'bad');
      await anim(img, [{ transform: getComputedStyle(img).transform }, { transform: getComputedStyle(img).transform + ' translateX(-90px) rotate(-40deg)', opacity: 0 }], 600);
      img.remove();
      await wait(T(1000));
      setFace(av, 'sad'); setFx(av, ['cloud']);
    } else if (it.act === 'monster') {
      await monsterChase(it, prizeEl, av, line);
    } else if (it.act === 'mouse') {
      await mouseScare(it, prizeEl, av, line);
    } else if (it.act === 'fly') {
      await flyAway(it, prizeEl, av, line);
    } else if (it.act === 'home') {
      // the picture grows to fill the screen, then becomes the new background
      const full = { left: 0, top: 0, width: innerWidth, height: innerHeight };
      const img = await fly(prizeEl, full, { ms: 900, size: Math.max(innerWidth, innerHeight) * 1.05 });
      st.home = it.id;
      setPlace($('s-game'), it);
      await anim(img, [{ opacity: 1 }, { opacity: 0 }], 500);
      img.remove();
      if (it.type === 'good') { setFace(av, 'happy'); setAnim(av, 'hop'); setFx(av, ['sparkle']); L.sfx('good'); say(line, 'good'); }
      else if (it.type === 'silly') { setFace(av, 'shock'); setAnim(av, 'shake'); L.sfx('silly'); say(line, 'silly'); }
      else { setFace(av, 'sad'); setAnim(av, 'slump'); setFx(av, it.tags.includes('smelly') ? ['stink', 'cloud'] : ['cloud']); L.sfx('bad'); say(line, 'bad'); }
    } else {
      // wear / ride / hold: the item lands on its slot
      const slot = it.slot;
      const img = await fly(prizeEl, L.anchorRect(av, slot), { ms: 850, spin: slot === 'head' });
      st.cfg.worn[slot] = it.id;
      drawAv(av, st.cfg);
      img.remove();
      if (it.act === 'ride' && it.type === 'good') L.sfx('vroom');
      if (it.type === 'good') { setFace(av, 'happy'); setAnim(av, 'hop'); setFx(av, ['sparkle']); L.sfx('good'); say(line, 'good'); }
      else if (it.type === 'bad') { setFace(av, 'sad'); setAnim(av, 'slump'); setFx(av, it.tags.includes('smelly') ? ['stink', 'cloud'] : ['cloud']); L.sfx('bad'); say(line, 'bad'); }
      else { setFace(av, 'shock'); setAnim(av, 'shake'); L.sfx('silly'); say(line, 'silly'); }
    }
    setMood(it.d);
    await wait(T(700));
  }

  /* ---------- magic: poof and size changes ---------- */
  function poof(av) {
    const r = av.getBoundingClientRect(), d = document.createElement('div');
    d.className = 'poof';
    const s = Math.max(r.width, r.height * .7);
    Object.assign(d.style, { left: (r.left + r.width / 2 - s / 2) + 'px', top: (r.top + r.height * .55 - s / 2) + 'px', width: s + 'px', height: s + 'px' });
    $('fly-layer').appendChild(d);
    d.animate([{ transform: 'scale(.2)', opacity: 1 }, { transform: 'scale(1.1)', opacity: .95, offset: .45 }, { transform: 'scale(1.3)', opacity: 0 }],
      { duration: T(800), easing: 'ease-out' }).finished.then(() => d.remove());
  }
  // grows or shrinks in little steps, like magic
  async function resize(av, from, to) {
    const mid = (a, b, f) => a + (b - a) * f;
    await av.animate([
      { scale: String(from) }, { scale: String(mid(from, to, .45)), offset: .25 }, { scale: String(mid(from, to, .3)), offset: .4 },
      { scale: String(mid(from, to, .8)), offset: .65 }, { scale: String(mid(from, to, .7)), offset: .78 }, { scale: String(to) }
    ], { duration: T(1100), easing: 'ease-in-out' }).finished;
    av.style.scale = to === 1 ? '' : String(to);
  }

  /* ---------- flight tickets ---------- */
  // the ticket goes to the hand, a plane picks the avatar up, and it lands in the new place
  async function flyAway(it, prizeEl, av, line) {
    const ticket = await fly(prizeEl, L.anchorRect(av, 'hand'), { ms: 700 });
    setFace(av, it.type === 'good' ? 'happy' : 'shock'); L.sfx(it.type === 'good' ? 'good' : 'tick');
    await wait(T(600));
    ticket.remove();
    const a = av.getBoundingClientRect(), aCx = a.left + a.width / 2, aCy = a.top + a.height * .5;
    const pw = Math.min(innerWidth * .45, 380), ph = pw * L.AR.plane;
    const plane = sprite('assets/fx/plane.png', innerWidth + pw / 2 + 20, aCy, pw, ph);   // the picture faces left
    const D = T(1700), dist = innerWidth + pw + 40;
    L.sfx('plane');
    const run = plane.animate([{ transform: 'translateX(0)' }, { transform: `translateX(${-dist}px)` }], { duration: D, easing: 'linear', fill: 'forwards' });
    // the avatar boards when the plane reaches it
    setTimeout(() => av.animate([{ opacity: 1, transform: 'scale(1)' }, { opacity: 0, transform: 'scale(.3) translateY(-40px)' }], { duration: T(250), fill: 'forwards' }),
      D * Math.max(0, Math.min(1, (innerWidth + pw / 2 + 20 - aCx) / dist)) - T(120));
    await run.finished;
    plane.remove();
    // the new place, and the avatar steps out
    st.home = it.id;
    setPlace($('s-game'), it);
    await wait(T(250));
    av.getAnimations().forEach(x => x.cancel());
    await anim(av, [{ opacity: 0, transform: 'translateY(-60px)' }, { opacity: 1, transform: 'translateY(6px)', offset: .7 }, { opacity: 1, transform: 'translateY(0)' }], 450);
    av.getAnimations().forEach(x => x.cancel());
    if (it.type === 'good') { setFace(av, 'happy'); setAnim(av, 'hop'); setFx(av, ['sparkle']); L.sfx('good'); say(line, 'good'); }
    else { setFace(av, 'sad'); setAnim(av, 'slump'); setFx(av, ['cloud']); L.sfx('bad'); say(line, 'bad'); }
  }

  /* ---------- monster & mouse ---------- */
  // a picture in the fly layer, centred on (cx, cy)
  function sprite(src, cx, cy, w, h) {
    const img = document.createElement('img');
    img.src = src; img.className = 'flyer'; img.alt = '';
    Object.assign(img.style, { left: (cx - w / 2) + 'px', top: (cy - h / 2) + 'px', width: w + 'px', height: h + 'px' });
    $('fly-layer').appendChild(img);
    return img;
  }
  // the avatar is drawn above the fly layer while it runs or climbs
  function lift(av, on) { av.style.position = on ? 'relative' : ''; av.style.zIndex = on ? '60' : ''; }

  async function monsterChase(it, prizeEl, av, line) {
    const a = av.getBoundingClientRect();
    const aCx = a.left + a.width / 2, ground = a.bottom - a.height * .03;
    const dir = aCx < innerWidth / 2 ? 1 : -1;            // towards the middle of the screen
    const mw = Math.min(a.height * .95 / L.AR.monster, innerWidth * .5), mh = mw * L.AR.monster;
    const want = aCx + dir * (a.width / 2 + mw / 2 + 6);
    const mCx = Math.max(mw / 2, Math.min(innerWidth - mw / 2, want)), mCy = ground - mh / 2;
    const flip = dir === 1 ? 1 : -1;                      // the picture faces left
    const flyer = await fly(prizeEl, { left: mCx - mw / 2, top: mCy - mh / 2, width: mw, height: mh }, { ms: 700, size: Math.max(mw, mh) });
    const m = sprite(it.img, mCx, mCy, mw, mh);
    m.style.transform = `scaleX(${flip})`;
    flyer.remove();
    L.sfx('roar'); setFace(av, 'shock');
    await anim(m, [{ transform: `scaleX(${flip}) scale(1)` }, { transform: `scaleX(${flip}) scale(1.12)` }, { transform: `scaleX(${flip}) scale(1)` }], 500);
    L.sfx('scream'); say(line, 'bad');
    if (reduced) {
      await wait(900);
      await anim(m, [{ opacity: 1 }, { opacity: 0 }], 250);
      m.remove();
    } else {
      // they run off one side of the screen, come back from the other, and the monster runs on under a jumping avatar
      const off = (side, w) => side < 0 ? -w / 2 - 30 : innerWidth + w / 2 + 30;
      const Ea = off(-dir, a.width) - aCx, Oa = off(dir, a.width) - aCx;
      const Em = off(-dir, mw) - mCx, Om = off(dir, mw) - mCx, Hm = aCx - mCx;
      const D = 5200, up = -a.height * .6;
      lift(av, true);
      const ta = (x, y = 0) => ({ transform: `translate(${x}px,${y}px)` });
      const tm = (x, y = 0) => ({ transform: `translate(${x}px,${y}px) scaleX(${flip})` });
      const runA = av.animate([
        { ...ta(0), offset: 0 }, { ...ta(0), offset: .08 }, { ...ta(Ea * .5, -14), offset: .18 }, { ...ta(Ea), offset: .28 },
        { ...ta(Ea), offset: .44 }, { ...ta(Oa), offset: .441 }, { ...ta(Oa * .5, -14), offset: .58 }, { ...ta(0), offset: .72 },
        { ...ta(0), offset: .8 }, { ...ta(0, up), offset: .87 }, { ...ta(0), offset: .95 }, { ...ta(0), offset: 1 }
      ], { duration: D, fill: 'forwards' });
      const runM = m.animate([
        { ...tm(0), offset: 0 }, { ...tm(0), offset: .1 }, { ...tm(0, -10), offset: .2 }, { ...tm(Em), offset: .36 },
        { ...tm(Em), offset: .5 }, { ...tm(Om), offset: .501 }, { ...tm((Om + Hm) / 2, -10), offset: .7 }, { ...tm(Hm), offset: .87 },
        { ...tm(Em), offset: 1 }
      ], { duration: D, fill: 'forwards' });
      const at = (f, fn) => setTimeout(fn, D * f);
      at(.08, () => { L.sfx('run'); L.sfx('stomp'); });
      at(.44, () => { L.sfx('run'); say('עוד פעם?!', 'bad'); });
      at(.52, () => L.sfx('stomp'));
      at(.8, () => { L.sfx('roar'); });
      at(.83, () => L.sfx('slip'));
      await runA.finished;
      await runM.finished;
      runA.cancel(); lift(av, false); m.remove();
      say('פיו... היא הלכה.', 'bad');
    }
    setFace(av, 'sad'); setAnim(av, 'slump'); setFx(av, ['cloud']); L.sfx('bad');
  }

  async function mouseScare(it, prizeEl, av, line) {
    const a = av.getBoundingClientRect();
    const aCx = a.left + a.width / 2, ground = a.bottom - a.height * .03;
    const dir = aCx < innerWidth / 2 ? 1 : -1;
    const mw = Math.max(56, a.height * .3), mh = mw * L.AR.mouse;
    const sx = Math.max(mw / 2, Math.min(innerWidth - mw / 2, aCx + dir * a.width * .75)), sy = ground - mh / 2;
    const flyer = await fly(prizeEl, { left: sx - mw / 2, top: sy - mh / 2, width: mw, height: mh }, { ms: 650, size: mw });
    const mouse = sprite(it.img, sx, sy, mw, mh);
    flyer.remove();
    L.sfx('squeak');
    // a chair appears and the avatar jumps on it
    const ch = a.height * .5, cw = ch / L.AR.chair, seat = ch * .43;
    const chair = sprite('assets/fx/chair.png', aCx, ground - ch / 2, cw, ch);
    setFace(av, 'shock'); L.sfx('scream'); say(line, 'silly');
    lift(av, true);
    chair.animate([{ transform: 'scale(.2)', opacity: 0 }, { transform: 'scale(1.08)', opacity: 1, offset: .7 }, { transform: 'scale(1)' }], { duration: T(260), easing: 'ease-out' });
    const upA = av.animate([{ transform: 'translateY(0)' }, { transform: `translateY(${-seat - 40}px)`, offset: .6 }, { transform: `translateY(${-seat}px)` }],
      { duration: T(420), easing: 'ease-out', fill: 'forwards' });
    await upA.finished;
    setAnim(av, 'shake');
    // the mouse scurries around the chair, then runs away
    const R = a.width * .85, base = sx - aCx;
    const pts = [base, -R, R * .9, -R * .7, R * .6, -R * .9, base];
    if (!reduced) {
      const frames = [];
      pts.forEach((x, i) => {
        const dx = i ? x - pts[i - 1] : pts[1] - x;
        frames.push({ transform: `translateX(${x - base}px) scaleX(${dx < 0 ? 1 : -1})` });
      });
      const sq = setInterval(() => L.sfx('squeak'), 700);
      await mouse.animate(frames, { duration: 3200, easing: 'ease-in-out', fill: 'forwards' }).finished;
      clearInterval(sq);
    } else await wait(900);
    const exit = (dir > 0 ? innerWidth + mw : -mw) - sx;
    await mouse.animate([{ transform: `scaleX(${exit < 0 ? 1 : -1})` }, { transform: `translateX(${exit}px) scaleX(${exit < 0 ? 1 : -1})` }],
      { duration: T(600), easing: 'ease-in', fill: 'forwards' }).finished;
    mouse.remove();
    say('פיו... הוא ברח.', 'silly');
    await wait(T(500));
    const downA = av.animate([{ transform: `translateY(${-seat}px)` }, { transform: 'translateY(0)' }], { duration: T(350), easing: 'ease-in', fill: 'forwards' });
    await downA.finished;
    downA.cancel(); upA.cancel(); lift(av, false);
    await anim(chair, [{ opacity: 1 }, { opacity: 0 }], 300);
    chair.remove();
    setFace(av, 'shock'); setAnim(av, 'shake'); L.sfx('silly');
  }

  /* ---------- sharing ---------- */
  const SITE = 'https://odedfos.github.io/lucky-or-yucky/';
  function shareUrl() {
    const h = location.hostname;
    return /^https?:$/.test(location.protocol) && h && !/claude|localhost|127\.0\.0\.1/.test(h) ? location.origin + location.pathname : SITE;
  }
  function waLink(text) { return 'https://wa.me/?text=' + encodeURIComponent(text + '\n' + shareUrl()); }
  $('b-wa1').href = waLink('🎁 Lucky or Yucky – בוחרים אחת משלוש מתנות ומקווים לטוב. בואו לשחק:');
  $('b-wa1').onclick = () => L.sfx('tap');
  $('b-wa2').onclick = () => L.sfx('tap');

  /* ---------- end ---------- */
  function endGame() {
    st.phase = 'idle';
    const m = st.mood;
    const [title, face] =
      m >= 100 ? ['איזה יום מושלם!', 'happy'] :
      m >= 70 ? ['יום מוצלח!', 'happy'] :
      m >= 40 ? ['יום ככה-ככה', 'neutral'] :
      m > 0 ? ['יום מבאס', 'sad'] : ['היום הכי מבאס שיש', 'sad'];
    const sub = m >= 100 ? `${st.cfg.name} הגיע לגג של מד מצב הרוח!`.replace('הגיע', L.charById(st.cfg.char).g === 'f' ? 'הגיעה' : 'הגיע')
      : m <= 0 ? `מד מצב הרוח של ${st.cfg.name} נגמר. מחר יהיה טוב יותר.`
      : `מצב רוח סופי: ${m}`;
    $('end-title').textContent = title;
    $('end-sub').textContent = sub;
    const best = store.get('best', null);
    const isBest = best == null || m > best;
    if (isBest) store.set('best', m);
    $('end-stats').innerHTML = `
      <li><b>${st.round}</b> סבבים</li>
      <li><b>${st.counts.good}</b> פרסים טובים</li>
      <li><b>${st.counts.bad}</b> פדיחות</li>
      <li><b>${st.counts.silly}</b> מגוחכים</li>
      <li>${isBest ? '<b>שיא חדש!</b>' : `השיא שלך: <b>${best}</b>`}</li>`;
    $('end-got').innerHTML = st.got.map(id => {
      const it = L.ITEMS.find(i => i.id === id);
      return `<img src="${it.img}" alt="${it.name}" title="${it.name}" class="t-${it.type}">`;
    }).join('');
    const av = $('av-end');
    drawAv(av, st.cfg); setFace(av, face);
    av.style.scale = (st.cfg.size || 1) === 1 ? '' : String(Math.min(1.25, st.cfg.size));
    setFx(av, face === 'happy' ? ['sparkle'] : face === 'sad' ? ['cloud'] : []);
    setAnim(av, face === 'happy' ? 'hop' : face === 'sad' ? 'slump' : null);
    $('end-name').textContent = st.cfg.name;
    $('s-end').classList.toggle('bad', m < 40);
    setPlace($('s-end'), st.home ? L.ITEMS.find(i => i.id === st.home) : null);
    const fem = L.charById(st.cfg.char).g === 'f';
    $('b-wa2').href = waLink(`${title} ${st.cfg.name} ${fem ? 'סיימה' : 'סיים'} את Lucky or Yucky עם מצב רוח ${m} מתוך 100 🎁 (${st.counts.good === 1 ? 'פרס טוב אחד' : st.counts.good + ' פרסים טובים'}, ${st.counts.bad === 1 ? 'פדיחה אחת' : st.counts.bad + ' פדיחות'}). נסו לעשות יותר טוב:`);
    show('s-end');
    L.sfx(m >= 40 ? 'fanfare' : 'sadEnd');
  }

  /* ---------- share with a QR code ---------- */
  // A styled QR: round dots, rounded finder eyes and a gift in the middle.
  // Error correction H keeps it readable with the gift covering the centre.
  function qrSVG(text) {
    const q = qrcode(0, 'H'); q.addData(text); q.make();
    const n = q.getModuleCount(), m = 4, S = n + m * 2;
    const eye = (r, c) => (r < 7 && c < 7) || (r < 7 && c >= n - 7) || (r >= n - 7 && c < 7);
    const hole = Math.round(n * .22) | 1, h0 = (n - hole) / 2;          // clear square for the gift
    const inHole = (r, c) => r >= h0 - .5 && r < h0 + hole - .5 && c >= h0 - .5 && c < h0 + hole - .5;
    let dots = '';
    for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) {
      if (!q.isDark(r, c) || eye(r, c) || inHole(r, c)) continue;
      dots += `<rect x="${c + m + .03}" y="${r + m + .03}" width=".94" height=".94" rx=".3"/>`;
    }
    const eyes = [[0, 0], [0, n - 7], [n - 7, 0]].map(([r, c]) => {
      const x = c + m, y = r + m;
      return `<rect x="${x + .5}" y="${y + .5}" width="6" height="6" rx="1.9" fill="none" stroke="url(#lyq-g)" stroke-width="1"/>
        <rect x="${x + 2}" y="${y + 2}" width="3" height="3" rx="1" fill="#3a0c15"/>`;
    }).join('');
    const gs = hole + .6, gx = m + h0 - .3, gy = m + h0 - .3, u = gs / 10;   // gift, drawn on a 10x10 grid
    const gift = `<g transform="translate(${gx} ${gy}) scale(${u})">
      <rect x=".2" y=".2" width="9.6" height="9.6" rx="2.4" fill="#fff8ec"/>
      <rect x="1.6" y="4.2" width="6.8" height="4.6" rx=".7" fill="#e0344f"/>
      <rect x="1.1" y="3" width="7.8" height="1.8" rx=".6" fill="#ff4d68"/>
      <rect x="4.35" y="3" width="1.3" height="5.8" fill="#f2b632"/>
      <path d="M5 3C3.6 1 1.8 1.4 2.4 2.5 2.8 3.1 4 3 5 3Zm0 0c1.4-2 3.2-1.6 2.6-.5C7.2 3.1 6 3 5 3Z" fill="#f2b632" stroke="#c98a12" stroke-width=".25"/>
    </g>`;
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${S} ${S}" shape-rendering="geometricPrecision">
      <defs><linearGradient id="lyq-g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#9b1a36"/><stop offset=".55" stop-color="#5b1230"/><stop offset="1" stop-color="#3a0c15"/>
      </linearGradient></defs>
      <rect width="${S}" height="${S}" fill="#fff8ec"/>
      <g fill="url(#lyq-g)">${dots}</g>${eyes}${gift}</svg>`;
  }
  let qrDone = '';
  function openQR() {
    L.sfx('tap');
    const url = shareUrl();
    if (qrDone !== url) { $('qr-code').innerHTML = qrSVG(url); $('qr-url').textContent = url; qrDone = url; }
    $('b-qr-copy').textContent = 'העתקת הקישור';
    $('qr').showModal();
  }
  $('b-qr1').onclick = openQR;
  $('b-qr2').onclick = openQR;
  $('b-qr-x').onclick = () => $('qr').close();
  $('qr').addEventListener('click', e => { if (e.target === $('qr')) $('qr').close(); });
  $('b-qr-copy').onclick = async () => {
    const url = shareUrl(), b = $('b-qr-copy');
    try { await navigator.clipboard.writeText(url); b.textContent = 'הקישור הועתק ✓'; }
    catch (e) {
      const r = document.createRange(); r.selectNodeContents($('qr-url'));
      const sel = getSelection(); sel.removeAllRanges(); sel.addRange(r);
      b.textContent = 'סמנו והעתיקו את הקישור';
    }
  };

  /* ---------- album ---------- */
  function openAlbum() {
    const got = store.get('album', []);
    $('album-count').textContent = `${got.length} מתוך ${L.ITEMS.length}`;
    $('album-grid').innerHTML = L.ITEMS.map(it => got.includes(it.id)
      ? `<figure class="t-${it.type}"><img src="${it.img}" alt=""><figcaption>${it.name}</figcaption></figure>`
      : `<figure class="locked"><img src="${it.img}" alt=""><figcaption>?</figcaption></figure>`).join('');
    $('album').showModal();
  }
  $('b-album1').onclick = openAlbum;
  $('b-album2').onclick = openAlbum;
  $('b-album-x').onclick = () => $('album').close();
  $('album').addEventListener('click', e => { if (e.target === $('album')) $('album').close(); });

  /* ---------- buttons ---------- */
  $('b-play').onclick = () => { L.unlockAudio(); L.sfx('tap'); show('s-pick'); };
  $('b-again').onclick = () => { L.sfx('tap'); newGame(); };
  $('b-other').onclick = () => { L.sfx('tap'); show('s-pick'); };
  const mute = $('b-mute');
  function paintMute() { mute.textContent = L.isMuted() ? '🔇' : '🔊'; mute.setAttribute('aria-pressed', L.isMuted()); }
  mute.onclick = () => { L.setMuted(!L.isMuted()); paintMute(); L.unlockAudio(); L.sfx('tap'); };
  paintMute();

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && st.phase === 'choose') inspect(-1);
  });

  buildPick();
  refreshBest();
  // a dressed-up preview on the start screen is not needed; keep it light
})();
