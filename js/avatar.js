/* Lucky or Yucky – avatars drawn in SVG code.
   LOY.avatarSVG(cfg) returns an <svg> string.
   cfg = { char, color, tint, soot, worn: { head, face, body, back, feet, hand, ride } }
   Faces and effects are switched from outside with data-face / classes on a wrapper. */
(function () {
  const L = window.LOY;

  function shade(hex, amt) {
    const n = parseInt(hex.slice(1), 16);
    let r = n >> 16, g = (n >> 8) & 255, b = n & 255;
    r = Math.max(0, Math.min(255, Math.round(r + amt)));
    g = Math.max(0, Math.min(255, Math.round(g + amt)));
    b = Math.max(0, Math.min(255, Math.round(b + amt)));
    return '#' + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
  }

  /* ---------- faces (shared by every character) ---------- */
  function faces(ey, my, ec, overlay) {
    const L1 = 84, R1 = 116;
    const st = `stroke="${ec}" stroke-width="3.5" fill="none" stroke-linecap="round"`;
    return `
    <g class="f f-neutral">
      <circle cx="${L1}" cy="${ey}" r="4.5" fill="${ec}"/><circle cx="${R1}" cy="${ey}" r="4.5" fill="${ec}"/>
      <path d="M92 ${my} q8 6 16 0" ${st} stroke="#5a2a2a"/>
    </g>
    <g class="f f-happy">
      <path d="M77 ${ey + 2} q7 -10 14 0 M109 ${ey + 2} q7 -10 14 0" ${st}/>
      <path d="M86 ${my - 4} q14 18 28 0 z" fill="#7a2e2e"/>
      <path d="M92 ${my + 4} q8 5 16 0" fill="#e0607a"/>
    </g>
    <g class="f f-gross">
      ${overlay('#79c46a', .5)}
      <path d="M78 ${ey - 5} l10 5 l-10 5 M122 ${ey - 5} l-10 5 l10 5" ${st}/>
      <path d="M86 ${my} q4 -5 7 0 q4 5 7 0 q4 -5 7 0 q4 5 7 0" stroke="#3a2a1a" stroke-width="3" fill="none" stroke-linecap="round"/>
      <ellipse cx="104" cy="${my + 7}" rx="6" ry="7" fill="#e0607a"/>
    </g>
    <g class="f f-sad">
      <circle cx="${L1}" cy="${ey + 1}" r="4" fill="${ec}"/><circle cx="${R1}" cy="${ey + 1}" r="4" fill="${ec}"/>
      <path d="M72 ${ey - 13} l18 -6 M128 ${ey - 13} l-18 -6" ${st} stroke="#3a2a1a"/>
      <path d="M89 ${my + 4} q11 -10 22 0" stroke="#5a2a2a" stroke-width="3.5" fill="none" stroke-linecap="round"/>
      <path class="tear" d="M77 ${ey + 9} q-5 8 0 11 q5 -3 0 -11 z" fill="#6cc3ff"/>
    </g>
    <g class="f f-chew">
      <path d="M78 ${ey} q6 5 12 0 M110 ${ey} q6 5 12 0" ${st}/>
      <circle cx="74" cy="${my - 4}" r="7" fill="#ff8a8a" opacity=".45"/><circle cx="126" cy="${my - 4}" r="7" fill="#ff8a8a" opacity=".45"/>
      <ellipse class="chew-m" cx="100" cy="${my + 2}" rx="9" ry="6" fill="#7a2e2e"/>
    </g>
    <g class="f f-spicy">
      ${overlay('#ff3b30', .5)}
      <circle cx="${L1}" cy="${ey}" r="8" fill="#fff"/><circle cx="${R1}" cy="${ey}" r="8" fill="#fff"/>
      <circle cx="${L1}" cy="${ey}" r="3" fill="#222"/><circle cx="${R1}" cy="${ey}" r="3" fill="#222"/>
      <ellipse cx="100" cy="${my + 4}" rx="11" ry="10" fill="#7a2e2e"/>
      <path class="flame" d="M100 ${my + 8} q-14 14 -4 30 q-2 -12 6 -16 q-2 10 8 14 q8 -16 -10 -28 z" fill="#ff9f1c"/>
    </g>
    <g class="f f-shock">
      <circle cx="${L1}" cy="${ey}" r="7" fill="#fff" stroke="${ec}" stroke-width="2.5"/><circle cx="${R1}" cy="${ey}" r="7" fill="#fff" stroke="${ec}" stroke-width="2.5"/>
      <circle cx="${L1}" cy="${ey}" r="2.5" fill="#222"/><circle cx="${R1}" cy="${ey}" r="2.5" fill="#222"/>
      <ellipse cx="100" cy="${my + 4}" rx="8" ry="10" fill="#7a2e2e"/>
    </g>
    <g class="f f-burp">
      <path d="M77 ${ey} h14 M109 ${ey} h14" ${st}/>
      <ellipse cx="100" cy="${my + 3}" rx="13" ry="9" fill="#7a2e2e"/>
    </g>`;
  }

  /* ---------- humans ---------- */
  function hair(c, h) {
    const hc = c.hairC, d = shade(hc, -25);
    switch (h) {
      case 'short': return {
        back: '',
        front: `<path d="M60 76 q-4 -40 40 -40 q44 0 40 40 q-6 -18 -24 -22 q-18 10 -40 2 q-12 6 -16 20 z" fill="${hc}"/>` };
      case 'spiky': return {
        back: '',
        front: `<path d="M60 78 q-6 -26 8 -36 l-2 -14 l14 8 l6 -16 l10 12 l10 -16 l8 16 l12 -10 l0 16 l12 -4 q14 14 4 44 q-6 -18 -24 -20 q-20 8 -44 0 q-10 6 -14 20 z" fill="${hc}"/>` };
      case 'pigtails': return {
        back: `<circle cx="52" cy="92" r="16" fill="${hc}"/><circle cx="148" cy="92" r="16" fill="${hc}"/>
               <rect x="58" y="78" width="10" height="8" rx="3" fill="#f43f5e"/><rect x="132" y="78" width="10" height="8" rx="3" fill="#f43f5e"/>`,
        front: `<path d="M60 80 q-2 -42 40 -42 q42 0 40 42 q-10 -20 -40 -22 q-30 2 -40 22 z" fill="${hc}"/>` };
      case 'pony': return {
        back: `<path d="M134 60 q34 6 26 60 q-6 -20 -18 -30 z" fill="${hc}"/>`,
        front: `<path d="M60 80 q-2 -42 40 -42 q42 0 40 42 q-14 -6 -24 -24 q-24 14 -56 24 z" fill="${hc}"/>
                <circle cx="138" cy="60" r="5" fill="#facc15"/>` };
      case 'long': return {
        back: `<path d="M60 70 q-12 50 -2 78 q12 -10 18 -22 h48 q6 12 18 22 q10 -28 -2 -78 z" fill="${d}"/>`,
        front: `<path d="M60 84 q-4 -46 40 -46 q44 0 40 46 q-6 -24 -40 -28 q-34 4 -40 28 z" fill="${hc}"/>` };
      case 'bun': return {
        back: `<circle cx="100" cy="36" r="17" fill="${hc}"/>`,
        front: `<path d="M60 80 q-2 -40 40 -40 q42 0 40 40 q-8 -18 -40 -20 q-32 2 -40 20 z" fill="${hc}"/>
                <path d="M74 50 q10 -6 18 2 M106 46 q12 -2 18 8" stroke="${d}" stroke-width="2" fill="none"/>` };
      case 'bald': default: return {
        back: '',
        front: `<ellipse cx="63" cy="70" rx="9" ry="15" fill="${hc}"/><ellipse cx="137" cy="70" rx="9" ry="15" fill="${hc}"/>
                <ellipse cx="88" cy="54" rx="10" ry="5" fill="#ffffff" opacity=".55"/>` };
    }
  }

  function human(c, col, eyes) {
    const top = col, arm = shade(top, -22), sk = c.skin, skD = shade(sk, -18);
    const h = hair(c, c.hair);
    const overlay = (fill, op) => `<circle cx="100" cy="82" r="40" fill="${fill}" opacity="${op}"/>`;
    const parts = {
      legs: `<rect x="78" y="205" width="18" height="56" rx="6" fill="${c.pants}"/>
             <rect x="104" y="205" width="18" height="56" rx="6" fill="${c.pants}"/>
             <ellipse cx="84" cy="262" rx="17" ry="7" fill="#222"/><ellipse cx="116" cy="262" rx="17" ry="7" fill="#222"/>`,
      torso: `<path d="M56 218 q-4 -86 44 -94 q48 8 44 94 z" fill="${top}"/>
              <path d="M86 126 q14 12 28 0" stroke="${arm}" stroke-width="4" fill="none"/>`,
      arms: `<path d="M64 140 q-18 40 -8 70" stroke="${arm}" stroke-width="18" fill="none" stroke-linecap="round"/>
             <path d="M136 140 q18 40 8 70" stroke="${arm}" stroke-width="18" fill="none" stroke-linecap="round"/>
             <circle cx="56" cy="214" r="9" fill="${sk}"/><circle cx="144" cy="214" r="9" fill="${sk}"/>`,
      headBack: h.back + `<circle cx="60" cy="86" r="9" fill="${skD}"/><circle cx="140" cy="86" r="9" fill="${skD}"/>`,
      head: `<circle cx="100" cy="82" r="40" fill="${sk}"/>` + h.front +
            `<ellipse cx="100" cy="96" rx="6" ry="7" fill="${skD}"/>`,
      faces: faces(84, 110, eyes, overlay),
      headFront:
        (c.glasses ? `<circle cx="84" cy="84" r="11" stroke="#333" stroke-width="3" fill="#ffffff22"/>
                      <circle cx="116" cy="84" r="11" stroke="#333" stroke-width="3" fill="#ffffff22"/>
                      <path d="M95 84 h10" stroke="#333" stroke-width="3"/>` : '') +
        (c.mustache ? `<path d="M82 104 q18 -12 36 0 q-18 8 -36 0" fill="${c.hairC}"/>` : '') +
        (c.beard ? `<path d="M64 92 q4 44 36 46 q32 -2 36 -46 q-6 22 -18 24 q-18 -8 -36 0 q-12 -2 -18 -24 z" fill="${c.hairC}"/>` : ''),
      tail: ''
    };
    return parts;
  }

  /* ---------- animals ---------- */
  function animal(c, col, eyes) {
    const fur = col, furD = shade(fur, -28), belly = c.belly;
    const overlay = (fill, op) => `<circle cx="100" cy="82" r="42" fill="${fill}" opacity="${op}"/>`;
    let ears = '';
    if (c.ears === 'round') ears = `<circle cx="64" cy="50" r="16" fill="${fur}"/><circle cx="136" cy="50" r="16" fill="${fur}"/>
                                    <circle cx="64" cy="50" r="8" fill="${belly}"/><circle cx="136" cy="50" r="8" fill="${belly}"/>`;
    if (c.ears === 'pointy') ears = `<path d="M60 66 l4 -40 l28 22 z M140 66 l-4 -40 l-28 22 z" fill="${fur}"/>
                                     <path d="M66 58 l2 -22 l16 14 z M134 58 l-2 -22 l-16 14 z" fill="#f9a8b8"/>`;
    const floppy = c.ears === 'floppy'
      ? `<path d="M64 56 q-26 4 -20 56 q14 4 22 -14 z M136 56 q26 4 20 56 q-14 4 -22 -14 z" fill="${c.earC}"/>` : '';
    const stripes = c.stripes
      ? `<path d="M88 44 l4 12 M100 41 v14 M112 44 l-4 12" stroke="${furD}" stroke-width="4" stroke-linecap="round"/>
         <path d="M58 160 h14 M56 180 h12 M130 160 h-14 M132 180 h-12" stroke="${furD}" stroke-width="5" stroke-linecap="round"/>` : '';
    const whisk = c.whiskers
      ? `<path d="M80 100 h-24 M80 105 l-22 6 M120 100 h24 M120 105 l22 6" stroke="#555" stroke-width="1.6" stroke-linecap="round"/>` : '';
    const tail = c.id === 'cat'
      ? `<path d="M140 240 q46 -6 36 -66 q-4 -16 8 -20" stroke="${fur}" stroke-width="12" fill="none" stroke-linecap="round"/>`
      : c.id === 'dog'
      ? `<path d="M142 236 q30 -8 34 -40" stroke="${fur}" stroke-width="12" fill="none" stroke-linecap="round" class="wag"/>`
      : `<circle cx="144" cy="244" r="12" fill="${fur}"/>`;
    return {
      tail,
      legs: `<ellipse cx="80" cy="258" rx="18" ry="10" fill="${furD}"/><ellipse cx="120" cy="258" rx="18" ry="10" fill="${furD}"/>`,
      torso: `<ellipse cx="100" cy="190" rx="50" ry="70" fill="${fur}"/>
              <ellipse cx="100" cy="198" rx="32" ry="52" fill="${belly}"/>`,
      arms: `<path d="M62 150 q-16 34 -6 62" stroke="${furD}" stroke-width="16" fill="none" stroke-linecap="round"/>
             <path d="M138 150 q16 34 6 62" stroke="${furD}" stroke-width="16" fill="none" stroke-linecap="round"/>`,
      headBack: ears,
      head: `<circle cx="100" cy="82" r="42" fill="${fur}"/>` + stripes + floppy +
            `<ellipse cx="100" cy="102" rx="24" ry="17" fill="${belly}"/>
             <ellipse cx="100" cy="94" rx="8" ry="6" fill="${c.nose}"/>` + whisk,
      faces: faces(78, 112, eyes, overlay),
      headFront: ''
    };
  }

  function parrot(c, col, eyes) {
    const g = col, gD = shade(g, -30), belly = c.belly, wing = c.wing;
    const overlay = (fill, op) => `<circle cx="100" cy="82" r="42" fill="${fill}" opacity="${op}"/>`;
    return {
      tail: `<path d="M100 230 l-16 46 l16 -8 l16 8 z" fill="#ef4444"/><path d="M100 236 l-6 40 l6 -6 l6 6 z" fill="${wing}"/>`,
      legs: `<path d="M84 250 v12 M78 264 l6 -4 l6 4 M116 250 v12 M110 264 l6 -4 l6 4" stroke="#9ca3af" stroke-width="5" stroke-linecap="round" fill="none"/>`,
      torso: `<ellipse cx="100" cy="186" rx="48" ry="68" fill="${g}"/>
              <ellipse cx="100" cy="196" rx="28" ry="50" fill="${belly}"/>`,
      arms: `<path d="M54 150 q-14 40 6 84 q14 -40 8 -80 z" fill="${wing}"/>
             <path d="M146 150 q14 40 -6 84 q-14 -40 -8 -80 z" fill="${wing}"/>
             <path d="M58 200 q4 14 6 26 M142 200 q-4 14 -6 26" stroke="${shade(wing, -30)}" stroke-width="3" fill="none"/>`,
      headBack: `<path d="M92 42 q-4 -26 10 -32 q-2 14 6 20 q4 -12 16 -12 q-8 14 -12 26 z" fill="#ef4444"/>`,
      head: `<circle cx="100" cy="82" r="42" fill="${g}"/>
             <ellipse cx="84" cy="78" rx="11" ry="11" fill="#fff"/><ellipse cx="116" cy="78" rx="11" ry="11" fill="#fff"/>`,
      faces: faces(78, 118, eyes, overlay),
      headFront: `<path d="M88 90 q12 -8 24 0 q4 18 -12 26 q-16 -8 -12 -26 z" fill="#f59e0b"/>
                  <path d="M90 100 q10 4 20 0" stroke="${gD}" stroke-width="2" fill="none"/>`
    };
  }

  function meerkat(c, col, eyes) {
    const fur = col, furD = shade(fur, -28), belly = c.belly;
    const overlay = (fill, op) => `<ellipse cx="100" cy="80" rx="44" ry="40" fill="${fill}" opacity="${op}"/>`;
    return {
      tail: `<path d="M135 240 q42 8 46 -44" stroke="${furD}" stroke-width="12" fill="none" stroke-linecap="round"/>`,
      legs: `<ellipse cx="78" cy="260" rx="17" ry="8" fill="${furD}"/><ellipse cx="122" cy="260" rx="17" ry="8" fill="${furD}"/>`,
      torso: `<ellipse cx="100" cy="188" rx="52" ry="76" fill="${fur}"/>
              <ellipse cx="100" cy="198" rx="32" ry="56" fill="${belly}"/>`,
      arms: `<path d="M64 150 q-12 30 8 46" stroke="${shade(fur, -12)}" stroke-width="14" fill="none" stroke-linecap="round"/>
             <path d="M136 150 q12 30 -8 46" stroke="${shade(fur, -12)}" stroke-width="14" fill="none" stroke-linecap="round"/>`,
      headBack: `<circle cx="60" cy="60" r="10" fill="#6b4a2a"/><circle cx="140" cy="60" r="10" fill="#6b4a2a"/>`,
      head: `<ellipse cx="100" cy="78" rx="44" ry="40" fill="${fur}"/>
             <ellipse cx="82" cy="74" rx="13" ry="11" fill="#5a3d22"/><ellipse cx="118" cy="74" rx="13" ry="11" fill="#5a3d22"/>
             <ellipse cx="100" cy="99" rx="21" ry="15" fill="${belly}"/>
             <ellipse cx="100" cy="89" rx="7" ry="5" fill="#3a2a1a"/>`,
      faces: faces(76, 108, eyes, overlay),
      headFront: ''
    };
  }

  /* ---------- where worn items go (body coordinates, before scaling) ---------- */
  const SLOT = {
    back: { x: 28, y: 112, w: 144, h: 150, a: 'xMidYMin' },
    body: { x: 50, y: 118, w: 100, h: 108, a: 'xMidYMid' },
    feet: { x: 54, y: 214, w: 92, h: 60, a: 'xMidYMax' },
    head: { x: 52, y: -6, w: 96, h: 58, a: 'xMidYMax' },
    face: { x: 64, y: 66, w: 72, h: 36, a: 'xMidYMid' },
    hand: { x: 124, y: 168, w: 64, h: 64, a: 'xMidYMid' },
    neck: { x: 80, y: 124, w: 40, h: 54, a: 'xMidYMin' },
    ride: { x: 2, y: 176, w: 196, h: 102, a: 'xMidYMax' },
    pet: { x: 0, y: 194, w: 82, h: 80, a: 'xMinYMax' }
  };
  const OVERRIDE = {
    tutu: { x: 38, y: 182, w: 124, h: 56 },
    'baby-bonnet': { x: 50, y: 20, w: 100, h: 70 },
    'kids-bike': { x: 40, y: 206, w: 120, h: 72 },
    tricycle: { x: 46, y: 210, w: 108, h: 68 },
    'toy-car': { x: 56, y: 236, w: 88, h: 42 },
    skateboard: { x: 30, y: 252, w: 140, h: 26 },
    unicycle: { x: 56, y: 196, w: 88, h: 82 },
    'duck-float': { x: 14, y: 176, w: 172, h: 90, a: 'xMidYMid' },
    'kick-scooter': { x: 30, y: 168, w: 140, h: 110 },
    'banana-costume': { x: 40, y: 100, w: 120, h: 164 },
    'disguise-glasses': { x: 62, y: 58, w: 76, h: 58 },
    'snorkel-mask': { x: 58, y: 58, w: 86, h: 72, a: 'xMidYMin' },
    'holey-socks': { x: 62, y: 200, w: 76, h: 74 }
  };
  /* Items drawn from pieces placed around the face: each piece's point (hx, hy) in its picture
     lands on a point of the character, and the piece is w wide.
     layer: behind = behind the head, over = over the body and arms, face, hood = over the head. */
  const PARTS = {
    'bunny-pajamas': [
      { src: 'assets/items/parts/bunny-body.png', r: .984, layer: 'over', hx: .5, hy: 0, code: { x: 100, y: 114, w: 150 }, bmp: { x: 0, y: .31, w: 1.6 } },
      { src: 'assets/items/parts/bunny-hood.png', r: .765, layer: 'hood', hx: .492, hy: .73, code: { x: 100, y: 84, w: 178 }, bmp: { x: 0, y: .2, w: 1.75 } }
    ],
    'astronaut-helmet': [
      { src: 'assets/items/parts/helmet-glass.png', r: 1.053, layer: 'hood', hx: .398, hy: .5, code: { x: 100, y: 84, w: 157 }, bmp: { x: 0, y: .19, w: 1.45 } }
    ],
    'baby-bonnet': [
      { src: 'assets/items/clothes/baby-bonnet.png', r: 1.254, layer: 'behind', hx: .45, hy: .4, code: { x: 100, y: 80, w: 116 }, bmp: { x: 0, y: .17, w: 1.15 } }
    ],
    'vr-headset': [
      { src: 'assets/items/toys/vr-headset.png', r: .875, layer: 'face', hx: .38, hy: .6, code: { x: 100, y: 84, w: 100 }, bmp: { x: 0, y: .225, w: 1.05 } }
    ]
  };
  // the pieces of worn items that go in one layer; at(p) gives {x, y, w} in drawing units
  function partsSVG(layer, w, at) {
    let out = '';
    for (const id of Object.values(w || {})) for (const p of PARTS[id] || []) {
      if (p.layer !== layer) continue;
      const t = at(p), h = t.w * p.r;
      out += `<image href="${p.src}" x="${t.x - p.hx * t.w}" y="${t.y - p.hy * h}" width="${t.w}" height="${h}" preserveAspectRatio="none"/>`;
    }
    return out;
  }
  L.SLOT = SLOT;

  function slotImg(slot, id, S = SLOT, O = OVERRIDE) {
    if (!id) return '';
    const it = L.ITEMS.find(i => i.id === id);
    if (!it || PARTS[id]) return '';
    const b = Object.assign({}, S[slot], O[id] || {});
    return `<image href="${it.img}" x="${b.x}" y="${b.y}" width="${b.w}" height="${b.h}" preserveAspectRatio="${b.a} meet"/>`;
  }
  function slotBox(slot, S = SLOT) {
    const b = S[slot];
    return `<rect class="anchor" data-slot="${slot}" x="${b.x}" y="${b.y}" width="${b.w}" height="${b.h}" fill="none"/>`;
  }

  /* ---------- characters drawn as pictures (four poses each) ---------- */
  function bitmapSVG(c, cfg) {
    const s = c.s, T = 36, H = 234, W = H * ((L.AVAR || {})[c.id] || .36), cx = 100, dy = c.fy || 0;   // dy: how much lower the eyes sit
    const B = (x, y, w, h, a) => Object.assign({ x: cx + x * W, y: T + y * H, w: w * W, h: h * H }, a ? { a } : {});
    const S = {
      back: B(-.9, .36, 1.8, .6, 'xMidYMin'),
      body: B(-.62, .37, 1.24, .32, 'xMidYMid'),
      feet: B(-.7, .8, 1.4, .21, 'xMidYMax'),
      head: B(-.62, -.2, 1.24, .24, 'xMidYMax'),
      face: B(-.5, .17 + dy, 1, .12, 'xMidYMid'),
      hand: { x: cx + .45 * W - 30, y: T + .6 * H - 30, w: 60, h: 60, a: 'xMidYMid' },
      neck: B(-.25, .33, .5, .22, 'xMidYMin'),
      ride: SLOT.ride
    };
    const O = Object.assign({}, OVERRIDE, {
      tutu: B(-.8, .58, 1.6, .2),
      'baby-bonnet': B(-.66, -.04, 1.32, .34),
      'gold-suit': B(-.7, .36, 1.4, .36), 'bunny-pajamas': B(-.75, .36, 1.5, .5), 'reindeer-sweater': B(-.7, .36, 1.4, .34),
      'banana-costume': B(-.85, .3, 1.7, .66), 'disguise-glasses': B(-.55, .12 + dy, 1.1, .2), 'snorkel-mask': B(-.6, .12 + dy, 1.2, .26, 'xMidYMin'),
      'holey-socks': B(-.6, .73, 1.2, .28)
    });
    const at = p => ({ x: cx + p.bmp.x * W, y: T + (p.bmp.y + (p.layer === 'over' ? 0 : dy)) * H, w: p.bmp.w * W });
    const w = cfg.worn || {};
    const hue = cfg.tint ? `style="filter:hue-rotate(${(parseInt(cfg.tint.slice(1), 16) % 300) + 40}deg) saturate(1.3)"` : '';
    const pose = (f, cls) => `<image class="f ${cls}" href="${c.img}/${f}.png" x="${cx - W / 2}" y="${T}" width="${W}" height="${H}" preserveAspectRatio="xMidYMax meet"/>`;
    const fy = T + (.22 + dy) * H;
    const soot = cfg.soot ? `<g class="soot">
        <circle cx="${cx - .2 * W}" cy="${fy}" r="${.13 * W}" fill="#222" opacity=".55"/><circle cx="${cx + .18 * W}" cy="${fy + .08 * H}" r="${.15 * W}" fill="#222" opacity=".5"/>
        <path d="M${cx - .3 * W} ${T + 6} l-8 -12 M${cx} ${T} v-14 M${cx + .3 * W} ${T + 6} l8 -12" stroke="#333" stroke-width="3" stroke-linecap="round"/></g>` : '';
    return { s, S, O, w, body: `
    <g class="slot" data-s="back">${slotImg('back', w.back, S, O)}</g>
    ${partsSVG('behind', w, at)}
    <g class="pose" ${hue}>
      ${pose('neutral', 'f-neutral f-chew')}${pose('happy', 'f-happy')}${pose('gross', 'f-gross f-burp f-spicy')}${pose('sad', 'f-sad f-shock')}
    </g>
    <ellipse class="f f-spicy" cx="${cx}" cy="${fy}" rx="${.42 * W}" ry="${.15 * H}" fill="#ff3b30" opacity=".35"/>
    ${soot}
    <g class="slot" data-s="feet">${slotImg('feet', w.feet, S, O)}</g>
    <g class="slot" data-s="body">${slotImg('body', w.body, S, O)}</g>
    ${partsSVG('over', w, at)}
    <g class="slot" data-s="neck">${slotImg('neck', w.neck, S, O)}</g>
    <g class="slot" data-s="face">${slotImg('face', w.face, S, O)}${partsSVG('face', w, at)}</g>
    <g class="slot" data-s="head">${slotImg('head', w.head, S, O)}${partsSVG('hood', w, at)}</g>
    <g class="slot" data-s="hand">${slotImg('hand', w.hand, S, O)}</g>
    ${['back', 'body', 'neck', 'feet', 'head', 'face', 'hand'].map(k => slotBox(k, S)).join('')}
    <ellipse class="mouth-anchor" cx="${cx}" cy="${T + (.32 + dy) * H}" rx="6" ry="6" fill="none"/>` };
  }

  L.charById = id => L.CHARS.find(c => c.id === id) || L.CHARS[0];

  L.avatarSVG = function (cfg) {
    const c = L.charById(cfg.form || cfg.char);
    if (c.img) return wrapSVG(c, bitmapSVG(c, cfg));
    const col = cfg.tint || cfg.color || c.top;
    const eyes = c.kind === 'meerkat' ? '#ffffff' : '#2b2b2b';
    const p = c.kind === 'human' ? human(c, col, eyes)
            : c.kind === 'parrot' ? parrot(c, col, eyes)
            : c.kind === 'meerkat' ? meerkat(c, col, eyes)
            : animal(c, col, eyes);
    const s = c.s, hs = s < .8 ? 1.2 : s < .95 ? 1.1 : 1;
    const w = cfg.worn || {};
    const cat = p => p.code;
    const soot = cfg.soot ? `<g class="soot">
        <circle cx="82" cy="70" r="12" fill="#222" opacity=".55"/><circle cx="118" cy="96" r="14" fill="#222" opacity=".5"/>
        <circle cx="96" cy="58" r="9" fill="#222" opacity=".45"/>
        <path d="M66 46 l-8 -12 M80 40 l-2 -14 M100 38 v-14 M120 40 l4 -14 M134 46 l10 -10" stroke="#333" stroke-width="3" stroke-linecap="round"/>
      </g>` : '';

    return wrapSVG(c, { s, w, body: `
    <g class="slot" data-s="back">${slotImg('back', w.back)}</g>
    ${p.tail}
    ${p.legs}
    ${p.torso}
    <g class="slot" data-s="feet">${slotImg('feet', w.feet)}</g>
    <g class="slot" data-s="body">${slotImg('body', w.body)}</g>
    <g class="slot" data-s="neck">${slotImg('neck', w.neck)}</g>
    ${p.arms}
    ${partsSVG('over', w, cat)}
    <g transform="translate(100 122) scale(${hs}) translate(-100 -122)">
     <g class="head">
      ${partsSVG('behind', w, cat)}
      ${p.headBack}
      ${p.head}
      ${p.faces}
      ${p.headFront}
      ${soot}
      <g class="slot" data-s="face">${slotImg('face', w.face)}${partsSVG('face', w, cat)}</g>
      <g class="slot" data-s="head">${slotImg('head', w.head)}${partsSVG('hood', w, cat)}</g>
      ${slotBox('face')}${slotBox('head')}
      <ellipse class="mouth-anchor" cx="100" cy="108" rx="6" ry="6" fill="none"/>
     </g>
    </g>
    <g class="slot" data-s="hand">${slotImg('hand', w.hand)}</g>
    ${slotBox('back')}${slotBox('body')}${slotBox('neck')}${slotBox('feet')}${slotBox('hand')}
` });
  };

  function wrapSVG(c, o) {
    const s = o.s, w = o.w;
    return `<svg class="av-svg" viewBox="0 -64 200 346" role="img" aria-label="${c.name}">
  <ellipse class="shadow" cx="100" cy="270" rx="${62 * s}" ry="8" fill="#00000040"/>
  <g transform="translate(100 270) scale(${s}) translate(-100 -270)">
   <g class="body">
${o.body}
   </g>
   <g class="fx fx-cloud">
    <circle cx="80" cy="-30" r="16" fill="#9aa3ad"/><circle cx="102" cy="-36" r="20" fill="#9aa3ad"/><circle cx="124" cy="-28" r="15" fill="#9aa3ad"/>
    <rect x="66" y="-30" width="72" height="16" rx="8" fill="#9aa3ad"/>
    <path class="rain" d="M82 -8 l-3 10 M100 -8 l-3 10 M118 -8 l-3 10" stroke="#6cc3ff" stroke-width="3" stroke-linecap="round"/>
   </g>
   <g class="fx fx-stink" stroke="#7bbf4a" stroke-width="4" fill="none" stroke-linecap="round">
    <path d="M52 70 q-10 -10 0 -20 q10 -10 0 -20"/><path d="M148 70 q10 -10 0 -20 q-10 -10 0 -20"/><path d="M100 30 q-10 -10 0 -20 q10 -10 0 -20"/>
   </g>
   <g class="fx fx-sparkle" fill="#ffd34d">
    <path d="M40 40 l4 10 l10 4 l-10 4 l-4 10 l-4 -10 l-10 -4 l10 -4 z"/>
    <path d="M160 70 l3 8 l8 3 l-8 3 l-3 8 l-3 -8 l-8 -3 l8 -3 z"/>
    <path d="M150 0 l3 7 l7 3 l-7 3 l-3 7 l-3 -7 l-7 -3 l7 -3 z"/>
   </g>
   <g class="fx fx-boom">
    <path d="M100 -20 l14 40 l40 -20 l-20 40 l44 10 l-44 14 l26 34 l-40 -12 l-8 40 l-14 -36 l-26 30 l4 -40 l-40 4 l30 -28 l-34 -24 l42 0 z" fill="#ffb020" opacity=".9"/>
   </g>
  </g>
  <g class="slot" data-s="ride">${slotImg('ride', w.ride)}</g>
  ${slotBox('ride')}
  <g class="slot pet" data-s="pet">${slotImg('pet', w.pet)}</g>
  ${slotBox('pet')}
</svg>`;
  }

  /* Screen rectangle of a slot or of the mouth, for flying items. */
  L.anchorRect = function (wrapper, slot) {
    const el = slot === 'mouth'
      ? wrapper.querySelector('.mouth-anchor')
      : wrapper.querySelector(`.anchor[data-slot="${slot}"]`);
    return el ? el.getBoundingClientRect() : wrapper.getBoundingClientRect();
  };
})();
