/* Lucky or Yucky – the closed things you pick from (pictures, closed and open).
   LOY.containerHTML(type, hint, item, i) returns a <button> string.
   type:  curtain | box | gift | sheet, or one of the single-picture types in NEW_TYPES
   hint:  { size: 1-3, wt: 1-3, q: fancy | plain | shabby | weird, smelly, hot, sound, alive, stickers: [] } */
(function () {
  const L = window.LOY;
  const pick = a => a[Math.floor(Math.random() * a.length)];

  const TYPE_NAME = {
    curtain: 'וילון', box: 'קופסה', gift: 'מתנה', sheet: 'סדין',
    chest: 'תיבת אוצר', suitcase: 'מזוודה', trash: 'פח', mailbox: 'תיבת דואר', egg: 'ביצה', bag: 'שקית מתנה',
    basket: 'סל פיקניק', fridge: 'מקרר', carrier: 'כלוב נשיאה', barrel: 'חבית', pizzabox: 'קופסת פיצה', hat: 'כובע קוסם'
  };
  L.TYPE_NAME = TYPE_NAME;
  const NEW_TYPES = ['chest', 'suitcase', 'trash', 'mailbox', 'egg', 'bag', 'basket', 'fridge', 'carrier', 'barrel', 'pizzabox', 'hat'];

  /* which kinds of container suit each round theme (all three in a round share one) */
  L.TYPES_BY_CAT = {
    food: ['box', 'gift', 'curtain', 'sheet', 'fridge', 'pizzabox', 'basket', 'barrel', 'trash'],
    ride: ['curtain', 'sheet', 'box'],
    wear: ['gift', 'box', 'suitcase', 'bag', 'curtain'],
    misc: ['gift', 'box', 'chest', 'hat', 'mailbox', 'sheet', 'trash', 'barrel'],
    home: ['curtain', 'mailbox', 'sheet', 'suitcase'],
    pet: ['carrier', 'egg', 'basket', 'box', 'curtain', 'sheet'],
    toy: ['gift', 'bag', 'chest', 'box', 'mailbox', 'barrel']
  };

  /* hint stickers: picture name -> what it means */
  const STICKER_W = {
    fragile: 'שביר', heavy: 'כבד מאוד', light: 'קל כנוצה', skull: 'סכנה', gold: 'איכות מעולה', paw: 'עקבות של חיה',
    snow: 'קר', flame: 'חם', puddle: 'משהו דולף', eyes: 'מישהו מציץ', scratch: 'שריטות', food: 'אוכל'
  };
  L.STICKER_W = STICKER_W;

  /* which picture to use for a type and its hints */
  function art(type, h, item) {
    if (type === 'box') {
      if (h.q === 'shabby') return 'box-battered';
      if (h.wt === 3 || h.q === 'fancy') return 'crate';
      return { 1: 'box-small', 2: 'box-flat', 3: 'box-tall' }[h.size];
    }
    if (type === 'gift') {
      return { fancy: pick(['gift-gold', 'gift-teal']), plain: 'gift-teal', shabby: 'gift-news', weird: 'gift-green' }[h.q];
    }
    if (type === 'sheet') {
      const ar = (L.AR || {})[item.id] || 1;
      return ar > 1.1 ? 'sheet-tall' : 'sheet-low';
    }
    if (NEW_TYPES.includes(type)) return type;
    return 'curtain';
  }

  const SIZE_W = { 1: 'קטן', 2: 'בינוני', 3: 'גדול' };
  const WT_W = { 1: 'קליל', 2: '', 3: 'כבד' };
  const Q_W = { fancy: 'עטיפה מפוארת', plain: 'עטיפה רגילה', shabby: 'עטיפה עלובה', weird: 'עטיפה משונה' };
  const SOUND_W = { rattle: 'משקשק', slosh: 'מקרקר נוזל', squeak: 'מצפצף', tick: 'מתקתק!' };

  L.hintText = function (h) {
    const bits = [SIZE_W[h.size]];
    if (WT_W[h.wt]) bits.push(WT_W[h.wt]);
    if (h.sound) bits.push(SOUND_W[h.sound]);
    if (h.smelly) bits.push('מסריח');
    if (h.hot) bits.push('חם');
    if (h.alive) bits.push('משהו זז!');
    return bits.join(' · ');
  };

  L.containerHTML = function (type, h, item, i) {
    const sz = { 1: .7, 2: .85, 3: 1 }[h.size];
    const a = art(type, h, item);
    const st = h.stickers || [];
    const label = `${TYPE_NAME[type]} ${i + 1}: ${L.hintText(h)}, ${Q_W[h.q]}${st.map(k => ', מדבקה: ' + STICKER_W[k]).join('')}`;
    const stickers = st.length ? `<span class="stickers" aria-hidden="true">${st.map((k, j) =>
      `<img src="assets/stickers/${k}.png" alt="" title="${STICKER_W[k]}" draggable="false" style="--r:${(j ? 14 : -10) + Math.round(Math.random() * 8)}deg">`).join('')}</span>` : '';
    const kind = NEW_TYPES.includes(type) ? ' t-pic' : '';
    const flies = h.smelly ? `<span class="flies" aria-hidden="true"><i></i><i></i><i></i></span>` : '';
    const steam = h.hot ? `<span class="steam" aria-hidden="true"><i></i><i></i><i></i></span>` : '';
    return `<button class="cont t-${type}${kind} a-${a} w${h.wt} q-${h.q}${h.alive ? ' alive' : ''}" style="--sz:${sz}" data-i="${i}" aria-label="${label}">
      <span class="c-art">
        <img class="c-open" src="assets/containers/open/${a}.png" alt="" draggable="false">
        <img class="prize" src="${item.img}" alt="" draggable="false">
        <img class="c-closed" src="assets/containers/closed/${a}.png" alt="" draggable="false">
        ${flies}${steam}${stickers}
        <span class="confetti" aria-hidden="true">${'<i></i>'.repeat(10)}</span>
      </span>
      <span class="c-hint">${L.hintText(h)}</span>
      <span class="c-name">${item.name}</span>
    </button>`;
  };
})();
