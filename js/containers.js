/* Lucky or Yucky – the closed things you pick from (pictures, closed and open).
   LOY.containerHTML(type, hint, item, i) returns a <button> string.
   type:  curtain | box | gift | sheet
   hint:  { size: 1-3, wt: 1-3, q: fancy | plain | shabby | weird, smelly, hot, sound } */
(function () {
  const L = window.LOY;
  const pick = a => a[Math.floor(Math.random() * a.length)];

  const TYPE_NAME = { curtain: 'וילון', box: 'קופסה', gift: 'מתנה', sheet: 'סדין' };
  L.TYPE_NAME = TYPE_NAME;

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
    return bits.join(' · ');
  };

  L.containerHTML = function (type, h, item, i) {
    const sz = { 1: .7, 2: .85, 3: 1 }[h.size];
    const a = art(type, h, item);
    const label = `${TYPE_NAME[type]} ${i + 1}: ${L.hintText(h)}, ${Q_W[h.q]}`;
    const flies = h.smelly ? `<span class="flies" aria-hidden="true"><i></i><i></i><i></i></span>` : '';
    const steam = h.hot ? `<span class="steam" aria-hidden="true"><i></i><i></i><i></i></span>` : '';
    return `<button class="cont t-${type} a-${a} w${h.wt} q-${h.q}" style="--sz:${sz}" data-i="${i}" aria-label="${label}">
      <span class="c-art">
        <img class="c-open" src="assets/containers/open/${a}.png" alt="" draggable="false">
        <img class="prize" src="${item.img}" alt="" draggable="false">
        <img class="c-closed" src="assets/containers/closed/${a}.png" alt="" draggable="false">
        ${flies}${steam}
        <span class="confetti" aria-hidden="true">${'<i></i>'.repeat(10)}</span>
      </span>
      <span class="c-hint">${L.hintText(h)}</span>
      <span class="c-name">${item.name}</span>
    </button>`;
  };
})();
