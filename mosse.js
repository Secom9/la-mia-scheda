// Disegni animati degli esercizi: un manichino con ossa a lunghezza fissa.
// Ogni mossa descrive la posizione di partenza e quella di arrivo; il resto si calcola.
// Viste: 's' di lato (il manichino guarda a destra), 'f' di fronte.
// Angoli di braccia e gambe: 0 = in giù, 90 = avanti, 180 = in su. Busto: 0 = dritto, + = avanti.
const Mosse = (() => {
  const T = 48, UA = 26, FA = 25, TH = 38, SH = 38, G = 178;
  const rad = d => d * Math.PI / 180;
  const st = [100, 97], ft = [100, 172];
  const M = {
    squat: { n: 'Squat', h: [st, [74, 138]], a: [4, 38], hand: [[6, 5], [6, 5]], foot: ft, at: 'sh', d: 'bb', mu: ['quadricipiti', 'glutei'] },
    goblet: { n: 'Squat con peso davanti', h: [st, [76, 138]], a: [2, 28], hand: [[15, 14], [15, 14]], foot: ft, d: 'db', mu: ['quadricipiti', 'glutei'] },
    leg_press: { n: 'Leg press', h: [60, 138], a: -45, hand: [[24, 34], [24, 34]], foot: [[114, 87], [90, 108]], toe: [-8, -9], back: 1, plate: 1, d: 'no', mu: ['quadricipiti', 'glutei'] },
    squat_macchina: { n: 'Squat alla macchina (pendulum, hack)', h: [[96, 98], [80, 136]], a: [-6, -10], hand: [[12, 8], [12, 8]], foot: [112, 172], back: 1, d: 'no', mu: ['quadricipiti', 'glutei'] },
    pressa_verticale: { n: 'Pressa verticale', h: [100, 160], a: -90, hand: [[44, 2], [44, 2]], foot: [[104, 88], [112, 118]], toe: [-12, 0], back: 1, plate: 1, d: 'no', mu: ['quadricipiti', 'glutei'] },
    affondi: { n: 'Affondi', h: [[94, 106], [92, 137]], a: 3, hand: [[2, 50], [2, 50]], foot: [130, 172], foot2: [58, 170], toe2: [6, 7], d: 'db', mu: ['quadricipiti', 'glutei'] },
    bulgaro: { n: 'Squat bulgaro', h: [[98, 107], [94, 139]], a: [6, 14], hand: [[2, 50], [2, 50]], foot: [124, 172], foot2: [46, 140], toe2: [-8, 5], box: [22, 148, 36], d: 'db', mu: ['quadricipiti', 'glutei'] },
    stacco: { n: 'Stacco da terra', h: [[72, 126], [98, 98]], a: [58, 0], hand: [[-8, 50], [6, 50]], foot: [98, 172], d: 'bb', mu: ['glutei', 'femorali', 'lombari'] },
    stacco_rumeno: { n: 'Stacco rumeno', h: [[98, 98], [76, 104]], a: [0, 72], hand: [[6, 50], [-12, 49]], foot: [98, 172], d: 'bb', mu: ['femorali', 'glutei'] },
    good_morning: { n: 'Good morning', h: [[98, 98], [76, 104]], a: [0, 66], hand: [[6, 5], [6, 5]], foot: [98, 172], at: 'sh', d: 'bb', mu: ['femorali', 'lombari'] },
    iperestensioni: { n: 'Iperestensioni', h: [96, 112], a: [128, 47], hand: [[2, 14], [12, 6]], foot: [44, 164], toe: [8, 8], line: [38, 178, 106, 122], d: 'no', mu: ['lombari', 'glutei'] },
    hip_thrust: { n: 'Hip thrust', h: [[88, 158], [96, 130]], a: [-56, -88], hand: [[36, 20], [44, -8]], foot: [136, 172], box: [18, 138, 40], at: 'hip', d: 'bb', mu: ['glutei', 'femorali'] },
    ponte: { n: 'Ponte glutei', h: [[96, 166], [92, 140]], a: [-90, -118], hand: [[46, 6], [46, 12]], foot: [130, 172], at: 'hip', d: 'no', mu: ['glutei'] },
    leg_extension: { n: 'Leg extension', h: [72, 122], a: -10, hand: [[8, 46], [8, 46]], leg: [[88, -4], [88, 84]], back: 1, seat: 1, pad: 1, d: 'no', mu: ['quadricipiti'] },
    leg_curl: { n: 'Leg curl', h: [104, 122], a: 90, hand: [[14, 34], [14, 34]], leg: [[-90, -90], [-90, -190]], toe: [0, 10], toeB: [-10, -2], front: 1, pad: -1, d: 'no', mu: ['femorali'] },
    polpacci: { n: 'Polpacci', h: [[100, 97], [100, 86]], a: 0, hand: [[4, 50], [4, 50]], foot: [[100, 172], [100, 161]], toe: [12, 4], toeB: [8, 14], d: 'db', mu: ['polpacci'] },
    abduttori: { n: 'Abduttori', v: 'f', h: [100, 122], hand: [[4, 46], [4, 46]], foot: [[4, 170], [40, 160]], kf: .35, seat: 1, d: 'no', mu: ['glutei'] },
    adduttori: { n: 'Adduttori', v: 'f', h: [100, 122], hand: [[4, 46], [4, 46]], foot: [[40, 160], [4, 170]], kf: .35, seat: 1, d: 'no', mu: ['adduttori'] },
    slanci: { n: 'Slanci dietro per i glutei', h: [104, 98], a: [12, 20], hand: [[36, 26], [34, 26]], leg: [[0, -6], [-42, -52]], foot2: [106, 172], post: 150, d: 'no', mu: ['glutei'] },

    panca: { n: 'Panca piana', h: [112, 128], a: -90, hand: [[4, -50], [12, -13]], ef: .8, foot: [150, 172], back: 1, d: 'bb', mu: ['petto', 'tricipiti'] },
    panca_inclinata: { n: 'Panca inclinata', h: [96, 140], a: -45, hand: [[6, -50], [16, -14]], ef: .8, foot: [138, 172], back: 1, seat: 1, d: 'db', mu: ['petto', 'spalle'] },
    chest_press: { n: 'Chest press', h: [74, 124], a: -6, hand: [[14, 8], [50, 2]], ef: .7, foot: [118, 172], back: 1, seat: 1, d: 'ma', mu: ['petto', 'tricipiti'] },
    croci: { n: 'Croci per il petto', v: 'f', h: st, hand: [[49, 2], [-14, 10]], stiff: 1, foot: [6, 172], d: 'db', mu: ['petto'] },
    pullover: { n: 'Pullover', h: [112, 128], a: -90, arm: [[176, 180], [262, 268]], foot: [150, 172], back: 1, d: 'db', mu: ['dorso', 'petto'] },
    piegamenti: { n: 'Piegamenti', h: [[91, 141.5], [95, 162]], a: [70, 85.4], H: [136, 175], foot: [20, 168], toe: [3, 8], d: 'no', mu: ['petto', 'tricipiti'] },
    dip: { n: 'Dip alle parallele', h: [[96, 96], [95, 127]], a: [5, 18], H: [104, 98], foot: [[70, 148], [62, 160]], toe: [-4, 9], bars: [82, 102, 44], d: 'no', mu: ['petto', 'tricipiti'] },

    dip_panche: { n: 'Dip tra due panche', h: [[86, 116], [88, 142]], a: [-2, -5], H: [68, 118], foot: [156, 118], toe: [3, -12], box: [34, 122, 40], box2: [142, 126, 36], d: 'no', mu: ['tricipiti'] },

    lento_avanti: { n: 'Spinte sopra la testa', v: 'f', h: [100, 98], hand: [[14, -8], [2, -50]], foot: [8, 172], d: 'db', mu: ['spalle', 'tricipiti'] },
    alzate_laterali: { n: 'Alzate laterali', v: 'f', h: st, hand: [[6, 49], [50, -2]], stiff: 1, foot: [6, 172], d: 'db', mu: ['spalle'] },
    alzate_frontali: { n: 'Alzate frontali', h: st, a: 0, arm: [[6, 8], [88, 90]], foot: ft, d: 'db', mu: ['spalle'] },
    alzate_posteriori: { n: 'Alzate posteriori', v: 'f', bent: 1, h: [100, 104], hand: [[-8, 46], [49, 4]], stiff: 1, foot: [8, 172], d: 'db', mu: ['spalle', 'dorso'] },
    face_pull: { n: 'Face pull', h: [70, 97], a: -4, hand: [[50, -6], [14, -14]], ef: .35, foot: [70, 172], cable: [186, 34], fix: 'cavo', mu: ['spalle', 'dorso'] },
    face_pull_seduto: { n: 'Face pull da seduto', h: [64, 130], a: -4, hand: [[50, -6], [14, -14]], ef: .35, foot: [106, 172], seat: 1, cable: [186, 67], fix: 'cavo', mu: ['spalle', 'dorso'] },
    scrollate: { n: 'Scrollate', v: 'f', h: st, lift: [0, 9], hand: [[6, 49], [6, 49]], foot: [6, 172], d: 'db', mu: ['dorso'] },
    tirate_mento: { n: 'Tirate al mento', v: 'f', h: st, hand: [[-9, 46], [-9, 4]], es: 1, foot: [6, 172], d: 'bb', mu: ['spalle'] },

    lat_machine: { n: 'Lat machine', v: 'f', h: [100, 124], hand: [[22, -45], [22, -10]], foot: [16, 172], kf: .2, seat: 1, cable: [100, -6], fix: 'barra', mu: ['dorso', 'bicipiti'] },
    trazioni: { n: 'Trazioni alla sbarra', v: 'f', h: [[100, 104], [100, 74]], hand: [[22, -46], [22, -16]], foot: [[5, 168], [5, 140]], kf: .2, sbarra: 10, d: 'no', mu: ['dorso', 'bicipiti'] },
    rematore: { n: 'Rematore', h: [80, 104], a: 60, hand: [[0, 50], [-24, 24]], foot: [98, 172], d: 'bb', mu: ['dorso', 'bicipiti'] },
    pulley: { n: 'Pulley o rematore seduto', h: [64, 146], a: [14, -6], hand: [[49, 14], [12, 30]], foot: [130, 158], toe: [3, -12], seat: 1, cable: [188, 118], d: 'cavo', mu: ['dorso', 'bicipiti'] },
    pulldown_braccia_tese: { n: 'Pulldown a braccia tese', h: [84, 98], a: 18, arm: [[118, 122], [6, 10]], foot: [92, 172], cable: [180, 0], fix: 'cavo', mu: ['dorso'] },

    curl: { n: 'Curl per i bicipiti', h: st, a: 0, arm: [[4, 8], [12, 138]], foot: ft, d: 'db', mu: ['bicipiti'] },
    curl_panca: { n: 'Curl su panca Scott', h: [72, 124], a: 18, arm: [[48, 52], [48, 150]], foot: [104, 172], seat: 1, line: [98, 110, 122, 128], d: 'bb', mu: ['bicipiti'] },
    pushdown: { n: 'Push down ai cavi', h: st, a: 8, arm: [[6, 112], [2, 8]], foot: ft, cable: [142, -4], fix: 'cavo', mu: ['tricipiti'] },
    tricipiti_sopra: { n: 'Estensioni sopra la testa', h: [100, 98], a: 0, arm: [[172, 296], [174, 184]], foot: ft, d: 'db', mu: ['tricipiti'] },
    french_press: { n: 'French press', h: [112, 128], a: -90, arm: [[184, 288], [180, 180]], foot: [150, 172], back: 1, d: 'bb', mu: ['tricipiti'] },
    french_inclinata: { n: 'French press su panca inclinata', h: [96, 140], a: -45, arm: [[176, 286], [174, 178]], foot: [138, 172], back: 1, seat: 1, d: 'bb', mu: ['tricipiti'] },
    kickback: { n: 'Kickback tricipiti', h: [80, 104], a: 64, arm: [[-72, 8], [-72, -74]], foot: [98, 172], d: 'db', mu: ['tricipiti'] },

    crunch: { n: 'Crunch', h: [96, 166], a: [-90, -48], head: 1, foot: [134, 172], d: 'no', mu: ['addome'] },
    alza_gambe: { n: 'Alzate gambe a terra', h: [96, 166], a: -90, hand: [[46, 6], [46, 6]], leg: [[96, 96], [172, 172]], toe: [6, -9], toeB: [-6, -9], d: 'no', mu: ['addome'] },
    alza_gambe_sbarra: { n: 'Alzate gambe alla sbarra', h: [96, 96], a: 0, arm: [[180, 180], [180, 180]], leg: [[2, -6], [92, 88]], toe: [10, 6], bars: [84, -3, 24], hang: 1, d: 'no', mu: ['addome'] },
    russian_twist: { n: 'Torsioni del busto', v: 'f', h: [100, 146], swing: [-34, 34], sy: 30, foot: [26, 172], kf: .8, d: 'db', mu: ['addome'] },
    plank: { n: 'Plank', h: [[90.6, 155.8], [90.6, 154]], a: 80.7, H: [165, 174], foot: [16, 168], toe: [3, 8], still: 1, d: 'no', mu: ['addome'] },

    swing: { n: 'Kettlebell swing', h: [[78, 110], [98, 98]], a: [58, -2], arm: [[-14, -14], [84, 86]], foot: [98, 172], d: 'db', mu: ['glutei', 'femorali'] },
    corsa: { n: 'Corsa, camminata, ellittica', h: [98, 96], a: 8, alt: 1, leg: [[34, 8], [-26, -78]], arm: [[-40, 40], [32, 112]], tread: 1, d: 'no', mu: ['cardio'] },
    bici: { n: 'Bici', h: [74, 92], a: 34, H: [138, 76], ped: [104, 146, 14], bike: 1, d: 'no', mu: ['cardio'] },
    vogatore: { n: 'Vogatore', h: [[96, 146], [62, 146]], a: [22, -16], hand: [[49, 12], [12, 28]], foot: [138, 156], toe: [3, -12], seat: 1, cable: [188, 130], fix: 'cavo', mu: ['dorso', 'quadricipiti'] },
    allungamento: { n: 'Allungamento e mobilità', h: [66, 164], a: [6, 46], hand: [[34, 34], [48, 16]], foot: [141, 168], toe: [2, -12], d: 'no', mu: ['femorali'] },
    altro: { n: 'Altro movimento', h: st, a: 0, hand: [[4, 50], [4, 50]], foot: ft, still: 1, none: 1, d: 'no', mu: [] }
  };

  const mix = (a, b, t) => a + (b - a) * t;
  const V = (v, t) => Array.isArray(v[0]) ? v[0].map((x, i) => mix(x, v[1][i], t)) : v;
  const N = (v, t) => Array.isArray(v) ? mix(v[0], v[1], t) : (v || 0);
  // gomito o ginocchio tra due punti, con lunghezze fisse
  function ik(A, B, l1, l2, s, f = 1) {
    let dx = B[0] - A[0], dy = B[1] - A[1], d = Math.hypot(dx, dy) || .01;
    const mx = l1 + l2 - .3;
    if (d > mx) { B = [A[0] + dx / d * mx, A[1] + dy / d * mx]; dx = B[0] - A[0]; dy = B[1] - A[1]; d = mx; }
    const k = (l1 * l1 - l2 * l2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, l1 * l1 - k * k)) * s * f;
    const ux = dx / d, uy = dy / d;
    return [[A[0] + ux * k + uy * h, A[1] + uy * k - ux * h], B];
  }
  const pol = (P, ang, l) => [P[0] + Math.sin(rad(ang)) * l, P[1] + Math.cos(rad(ang)) * l];
  const fk = (P, [a, b], l1, l2) => { const k = pol(P, a, l1); return [k, pol(k, b, l2)]; };
  const r1 = x => Math.round(x * 10) / 10;
  const ln = (p, c, w, x = '') => `<path d="M${p.map(q => r1(q[0]) + ' ' + r1(q[1])).join('L')}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${x}/>`;
  const ci = (p, r, c, x = '') => `<circle cx="${r1(p[0])}" cy="${r1(p[1])}" r="${r}" fill="${c}" ${x}/>`;
  const C = { body: 'url(#mB)', far: '#6d727c', prop: '#3a3e46', load: '#555b67', hot: 'url(#mH)', edge: '#a9b0bd' };

  const seg = (A, B, off, p, q, w) => { // muscolo a fuso lungo A-B
    const l = Math.hypot(B[0] - A[0], B[1] - A[1]) || 1, d = [(B[0] - A[0]) / l, (B[1] - A[1]) / l], n = [d[1], -d[0]];
    const P = (t, z) => r1(A[0] + d[0] * l * t + n[0] * (off + z)) + ' ' + r1(A[1] + d[1] * l * t + n[1] * (off + z)), c = p + (q - p) * .4;
    return `<path d="M${P(p, 0)}Q${P(c, w * 1.05)} ${P(q, 0)}Q${P(c, -w * 1.05)} ${P(p, 0)}Z" fill="${C.hot}" stroke="${C.hot}" stroke-width="1.6" stroke-linejoin="round"/>`;
  };
  // arto che si assottiglia: raggio a in A, raggio b in B
  const tp = (A, B, a, b, c) => { const l = Math.hypot(B[0] - A[0], B[1] - A[1]) || 1, n = [(B[1] - A[1]) / l, -(B[0] - A[0]) / l], P = (p, r) => r1(p[0] + n[0] * r) + ' ' + r1(p[1] + n[1] * r);
    return `<path d="M${P(A, a)}L${P(B, b)}L${P(B, -b)}L${P(A, -a)}Z" fill="${c}"/>` + ci(A, a, c) + ci(B, b, c); };

  function side(m, t, eq, mus) {
    const has = x => mus.includes(x), h = V(m.h, t), a = rad(N(m.a, t));
    const u = [Math.sin(a), -Math.cos(a)], f = [Math.cos(a), Math.sin(a)];
    const on = (al, fr) => [h[0] + u[0] * al + f[0] * fr, h[1] + u[1] * al + f[1] * fr];
    const s = on(T, 0), hd = on(T + 17, 2);
    const arm = (def, tt) => {
      if (m.head) return ik(s, [hd[0] + u[0] * 4 - f[0] * 2, hd[1] + u[1] * 4 - f[1] * 2], UA, FA, -1);
      if (m.arm) return fk(s, V(m.arm, tt), UA, FA);
      const b = m.H || (() => { const r = V(m.hand, tt); return [s[0] + r[0], s[1] + r[1]]; })();
      return ik(s, b, UA, FA, m.es || -1, m.ef || 1);
    };
    const leg = tt => m.leg ? fk(h, V(m.leg, tt), TH, SH) : ik(h, V(m.foot, tt), TH, SH, 1, m.kf || 1);
    let [e, w] = arm(0, t), k, o, k2, o2, e2, w2;
    if (m.ped) {
      const an = t * Math.PI * 2, p = m.ped, at = z => [p[0] + Math.cos(z) * p[2], p[1] + Math.sin(z) * p[2]];
      [k, o] = ik(h, at(an), TH, SH, 1); [k2, o2] = ik(h, at(an + Math.PI), TH, SH, 1);
    } else {
      [k, o] = leg(t);
      if (m.foot2) [k2, o2] = ik(h, m.foot2, TH, SH, 1);
      if (m.alt) { [k2, o2] = leg(1 - t);[e, w] = arm(0, t);[e2, w2] = arm(0, 1 - t); }
    }
    const toe = m.toeB ? V([m.toe, m.toeB], t) : (m.toe || [12, 3]), add = (p, q) => [p[0] + q[0], p[1] + q[1]];
    let z = '';
    // attrezzi dietro
    if (m.box2) z += `<rect x="${m.box2[0]}" y="${m.box2[1]}" width="${m.box2[2]}" height="${G - m.box2[1]}" rx="4" fill="${C.prop}"/>`;
    if (m.box) z += `<rect x="${m.box[0]}" y="${m.box[1]}" width="${m.box[2]}" height="${G - m.box[1]}" rx="4" fill="${C.prop}"/>`;
    if (m.back) { z += ln([on(-4, -15), on(T + 20, -15)], C.prop, 9); const q = on(22, -15); z += ln([q, [q[0], G]], C.prop, 5); }
    if (m.front) z += ln([[h[0] - 34, h[1] + 14], on(T + 6, 14)], C.prop, 9) + ln([[h[0] - 8, h[1] + 14], [h[0] - 8, G]], C.prop, 5);
    if (m.seat) z += ln([[h[0] - 12, h[1] + 14], [h[0] + 16, h[1] + 14]], C.prop, 9) + ln([[h[0], h[1] + 14], [h[0], G]], C.prop, 5);
    if (m.line) z += ln([[m.line[0], m.line[1]], [m.line[2], m.line[3]]], C.prop, 9) + (m.line[1] < 170 ? ln([[(m.line[0] + m.line[2]) / 2, (m.line[1] + m.line[3]) / 2], [(m.line[0] + m.line[2]) / 2, G]], C.prop, 5) : ln([[m.line[2], m.line[3]], [m.line[2], G]], C.prop, 5));
    if (m.post) z += ln([[m.post, 60], [m.post, G]], C.prop, 7);
    if (m.bars) z += ln([[m.bars[0], m.bars[1]], [m.bars[0] + m.bars[2], m.bars[1]]], C.prop, 7) + (m.hang ? '' : ln([[m.bars[0] + m.bars[2] - 6, m.bars[1]], [m.bars[0] + m.bars[2] - 6, G]], C.prop, 5));
    if (m.tread) z += ln([[44, G + 2], [160, G + 2]], C.prop, 9) + ln([[156, G], [146, 78], [134, 82]], C.prop, 6);
    if (m.bike) {
      const p = m.ped; z += ci([52, 156], 22, 'none', `stroke="${C.prop}" stroke-width="6"`) + ci([158, 156], 22, 'none', `stroke="${C.prop}" stroke-width="6"`)
        + ln([[52, 156], [p[0], p[1]], [78, 112], [52, 156]], C.prop, 5) + ln([[p[0], p[1]], [140, 100], [80, 112]], C.prop, 5) + ln([[158, 156], [140, 80], [148, 74]], C.prop, 5)
        + ln([[74, 112], [73, 106]], C.prop, 5) + ln([[62, 105], [86, 105]], C.prop, 8) + ln([o, o2], C.load, 4);
    }
    if (m.plate) { const n = [(o[0] - h[0]), (o[1] - h[1])], l = Math.hypot(...n), q = [o[0] + n[0] / l * 7, o[1] + n[1] / l * 7]; z += ln([[q[0] - n[1] / l * 24, q[1] + n[0] / l * 24], [q[0] + n[1] / l * 24, q[1] - n[0] / l * 24]], C.load, 8); }
    const L = m.at === 'sh' ? on(T - 1, -9) : m.at === 'hip' ? on(2, 13) : w;
    const cab = m.cable || (eq === 'cavo' && !m.at ? [178, 172] : null);
    if (cab && (eq === 'cavo')) z += ln([w, cab], C.load, 2) + ci(cab, 5, C.load);
    // arti lontani
    if (k2) z += tp(h, k2, 8.6, 6, C.far) + tp(k2, o2, 5.8, 3.6, C.far) + tp(h, [mix(h[0], k2[0], .5), mix(h[1], k2[1], .5)], 9, 8, '#2f333b') + ln([o2, add(o2, m.toe2 || [12, 3])], C.far, 7);
    if (e2) z += tp(s, e2, 6, 4.4, C.far) + tp(e2, w2, 4.4, 3.2, C.far);
    // corpo
    z += ln([on(T + 2, 0), hd], C.body, 8) + ci(hd, 10.5, C.body) + tp(on(T - 9, 0), on(20, 0), 12, 9, C.body) + tp(on(20, 0), on(2, -1), 9, 10, C.body);
    if (has('petto')) z += ln([on(41, 6), on(29, 7)], C.hot, 8);
    if (has('dorso')) z += ln([on(41, -6), on(22, -6)], C.hot, 8);
    if (has('lombari')) z += ln([on(17, -7), on(5, -7)], C.hot, 7);
    if (has('addome')) z += ln([on(26, 7), on(6, 7)], C.hot, 7);
    z += tp(h, k, 9.4, 6.4, C.body) + tp(k, o, 6.3, 3.8, C.body) + tp(on(7, 0), h, 9.9, 9.9, '#41464f') + tp(h, [mix(h[0], k[0], .5), mix(h[1], k[1], .5)], 9.9, 8.8, '#41464f') + ln([o, add(o, toe)], 'var(--hot)', 7.4);
    if (has('glutei')) z += `<ellipse cx="${r1(on(0,-4)[0])}" cy="${r1(on(0,-4)[1])}" rx="6.4" ry="6.4" fill="${C.hot}"/>`;
    if (has('quadricipiti')) z += seg(h, k, 3.5, .2, .85, 6);
    if (has('femorali')) z += seg(h, k, -3.5, .2, .9, 6);
    if (has('adduttori')) z += seg(h, k, 0, .1, .6, 6);
    if (has('polpacci')) z += seg(k, o, -2, .12, .5, 6);
    if (m.pad) { const p = [mix(k[0], o[0], .86), mix(k[1], o[1], .86)], l = Math.hypot(o[0] - k[0], o[1] - k[1]), n = [(o[1] - k[1]) / l, -(o[0] - k[0]) / l]; z += ci([p[0] + n[0] * 11 * m.pad, p[1] + n[1] * 11 * m.pad], 6, C.load); }
    const disc = p => ci(p, 19, '#2b2e35', `stroke="${C.edge}" stroke-width="1.6"`) + ci(p, 13, 'none', `stroke="#636a77" stroke-width="1.6"`) + ci(p, 3.5, C.edge);
    if (eq === 'bb') z += disc(L);
    // braccio vicino, con un bordo che lo stacca dal busto
    z += ln([s, e, w], '#0c0d0f', 13.5, 'opacity=".5"') + tp(s, e, 6.6, 4.8, C.body) + tp(e, w, 4.8, 3.4, C.body) + ci(w, 4, C.body);
    if (has('spalle')) z += ci(s, 6.5, C.hot);
    if (has('bicipiti')) z += seg(s, e, 1.6, .25, .9, 5.5);
    if (has('tricipiti')) z += seg(s, e, -1.6, .2, .9, 5.5);
    if (has('avambracci')) z += seg(e, w, 0, .1, .7, 5);
    if (eq === 'bb') z += ci(L, 3.5, C.edge);
    if (eq === 'db' && !m.at) z += ln([[w[0] - 7, w[1]], [w[0] + 7, w[1]]], C.load, 5) + ln([[w[0] - 8, w[1] - 4], [w[0] - 8, w[1] + 4]], C.load, 7) + ln([[w[0] + 8, w[1] - 4], [w[0] + 8, w[1] + 4]], C.load, 7);
    if (eq === 'db' && m.at === 'hip') z += ln([[L[0] - 8, L[1]], [L[0] + 8, L[1]]], C.load, 11);
    if (eq === 'cavo' || eq === 'ma') z += ci(w, 5, C.load);
    return { z, p: m.plate || m.leg ? o : m.at ? L : (m.head ? s : w) };
  }

  function front(m, t, eq, mus) {
    const has = x => mus.includes(x), h = V(m.h, t), cx = h[0], up = N(m.lift, t);
    const tl = m.bent ? 34 : T, sy = h[1] - tl - up, hd = [cx, sy - (m.bent ? 6 : 17)], kf = m.kf || 1;
    const side = g => {
      const X = p => [cx + (p[0] - cx) * g, p[1]], S = [cx + 18, sy], Hp = [cx + 9, h[1]];
      let r; if (m.swing) r = [N(m.swing, t) * g - 18, m.sy]; else r = V(m.hand, t);
      let H = [S[0] + r[0], S[1] + r[1]], e, w;
      if (m.stiff) { const d = Math.hypot(...r) || 1; w = H; e = [S[0] + r[0] / 2 + r[1] / d * 3, S[1] + r[1] / 2 + Math.abs(r[0]) / d * 3]; }
      else[e, w] = ik(S, H, UA, FA, m.es || -1, m.swing ? .5 : 1);
      const fo = V(m.foot, t), [k, o] = ik(Hp, [cx + 9 + fo[0], fo[1]], TH, SH, 1, kf);
      return { S: X(S), e: X(e), w: X(w), H: X(Hp), k: X(k), o: X(o), g };
    };
    const D = [side(1), side(-1)]; let z = '';
    if (m.seat) z += ln([[cx - 20, h[1] + 12], [cx + 20, h[1] + 12]], C.prop, 11) + ln([[cx, h[1] + 12], [cx, G]], C.prop, 6);
    if (m.sbarra) z += ln([[30, m.sbarra], [170, m.sbarra]], C.prop, 6);
    if (m.cable && (eq === 'barra' || eq === 'cavo')) z += ln([m.cable, [cx, (D[0].w[1])]], C.load, 2);
    if (eq === 'cavo' && !m.cable) for (const q of D) { const c = [q.g > 0 ? 190 : 10, m.stiff && m.mu[0] === 'petto' ? 20 : 172]; z += ln([q.w, c], C.load, 2) + ci(c, 5, C.load); }
    for (const q of D) z += tp(q.H, q.k, 9, 6.2, C.body) + tp(q.k, q.o, 6.2, 3.8, C.body) + tp(q.H, [mix(q.H[0], q.k[0], .52), mix(q.H[1], q.k[1], .52)], 9.6, 8.6, '#41464f') + ln([q.o, [q.o[0] + 4 * q.g, q.o[1] + 4]], 'var(--hot)', 7.4);
    z += ln([[cx, sy - 2], hd], C.body, 8)
      + `<path d="M${cx - 15} ${r1(sy + 2)}L${cx + 15} ${r1(sy + 2)}L${cx + 7} ${r1(sy + tl * .62)}L${cx + 10} ${r1(h[1])}L${cx - 10} ${r1(h[1])}L${cx - 7} ${r1(sy + tl * .62)}Z" fill="${C.body}" stroke="${C.body}" stroke-width="12" stroke-linejoin="round"/>`;
    z += ln([[cx - 9, h[1] - 2], [cx + 9, h[1] - 2]], '#41464f', 15);
    if (has('dorso')) z += ln([[cx - 14, sy + 8], [cx - 9, sy + tl * .6]], C.hot, 8) + ln([[cx + 14, sy + 8], [cx + 9, sy + tl * .6]], C.hot, 8);
    if (has('petto')) z += ln([[cx - 13, sy + 11], [cx - 6, sy + 13]], C.hot, 11) + ln([[cx + 13, sy + 11], [cx + 6, sy + 13]], C.hot, 11);
    if (has('addome')) z += ln([[cx, sy + tl * .5], [cx, h[1] - 4]], C.hot, 11);
    z += ci(hd, 10.5, C.body);
    for (const q of D) {
      if (has('glutei')) z += ci([q.H[0] + 5 * q.g, q.H[1] + 2], 6.5, C.hot);
      if (has('quadricipiti')) z += seg(q.H, q.k, 0, .2, .85, 7);
      if (has('adduttori')) z += seg(q.H, q.k, -3.5 * q.g, .1, .8, 6);
      z += ln([q.S, q.e, q.w], '#0c0d0f', 13, 'opacity=".4"') + tp(q.S, q.e, 6.8, 4.8, C.body) + tp(q.e, q.w, 4.8, 3.3, C.body) + ci(q.w, 4, C.body);
      if (has('spalle')) z += ci(q.S, 7, C.hot);
      if (has('bicipiti')) z += seg(q.S, q.e, 0, .3, .9, 5.5);
      if (has('tricipiti')) z += seg(q.S, q.e, 0, .3, .9, 5.5);
    }
    const [A, B] = D;
    if (eq === 'bb' || eq === 'barra') { const ext = eq === 'bb' ? 26 : 12; z += ln([[B.w[0] - ext, B.w[1]], [A.w[0] + ext, A.w[1]]], C.load, 4.5); if (eq === 'bb') z += ln([[B.w[0] - 22, B.w[1] - 13], [B.w[0] - 22, B.w[1] + 13]], C.load, 7) + ln([[A.w[0] + 22, A.w[1] - 13], [A.w[0] + 22, A.w[1] + 13]], C.load, 7); }
    if (eq === 'db') for (const q of m.swing ? [A] : D) z += ln([[q.w[0] - 7, q.w[1]], [q.w[0] + 7, q.w[1]]], C.load, 5) + ln([[q.w[0] - 8, q.w[1] - 4], [q.w[0] - 8, q.w[1] + 4]], C.load, 7) + ln([[q.w[0] + 8, q.w[1] - 4], [q.w[0] + 8, q.w[1] + 4]], C.load, 7);
    if (eq === 'cavo' || eq === 'ma') for (const q of D) z += ci(q.w, 5, C.load);
    return { z, p: m.d === 'no' && !m.sbarra ? A.o : A.w };
  }

  const EQ = { bilanciere: 'bb', manubri: 'db', kettlebell: 'db', cavo: 'cavo', macchina: 'ma', corpo: 'no' };
  function pick(id, attr) {
    let m = M[id] || M.altro, eq = m.fix || EQ[attr] || m.d;
    if (id === 'squat' && eq === 'db') m = M.goblet;
    if (m.d === 'no' && !m.at) eq = 'no';
    if (id === 'squat' && eq === 'ma') eq = 'bb';
    return [m, eq];
  }
  function frame(id, attr, mus, t, trail) {
    const [m, eq] = pick(id, attr), mu = mus && mus.length ? mus : m.mu, fn = m.v === 'f' ? front : side;
    let z = m.tread ? '' : `<ellipse cx="100" cy="${G + 2}" rx="92" ry="5" fill="url(#mO)"/>`;
    if (trail && !m.still && !m.ped && !m.alt) { const P = []; for (let i = 0; i <= 12; i++) P.push(fn(m, i / 12, eq, []).p); const l = Math.hypot(P[12][0] - P[0][0], P[12][1] - P[0][1]); if (l > 14) z += ln(P, 'var(--hott)', 2, 'stroke-dasharray="1 6" opacity=".8"'); }
    return z + fn(m, t, eq, mu).z;
  }
  // corpo anatomico, davanti e dietro: mezza figura disegnata e specchiata
  const SAG = 'M100 50L109 52C110 64 112 68 122 72C138 75 151 82 154 98C158 112 158 122 161 136C165 150 169 160 170 176C171 192 171 202 172 212C176 222 175 233 170 239C166 242 162 236 161 226C160 214 158 204 155 192C150 178 146 164 144 150C141 138 139 128 137 118C137 134 133 148 130 162C129 176 131 188 135 202C141 222 141 246 137 268C134 284 132 292 132 304C137 322 136 342 130 360C127 374 125 386 125 396C131 402 135 408 130 412L114 412C112 402 114 392 114 382C112 360 111 340 112 322C112 308 111 298 110 288C108 262 104 240 100 222Z';
  const DEL = 'M128 76C143 78 152 87 153 102C153 110 151 115 148 117C144 104 138 92 128 76Z', AVA = 'M150 156C158 152 164 161 166 175C168 189 169 199 168 207L162 207C158 191 152 175 150 156Z', BRA = 'M142 114C150 116 155 126 157 138C158 148 155 152 150 152C145 142 142 130 142 114Z';
  const DAV = { spalle: [DEL], petto: ['M102 84C112 79 126 80 136 93C138 106 129 116 117 117C108 117 103 113 102 108Z'], bicipiti: [BRA], tricipiti: ['M153 114C159 122 161 133 163 147C159 146 156 134 153 114Z'], avambracci: [AVA],
    addome: ['M102 122L114 121C116 126 116 131 115 135L102 136Z', 'M102 139L115 138C116 143 116 148 115 152L102 153Z', 'M102 156L115 155C116 160 116 166 115 170L102 171Z', 'M102 174L115 173C115 186 110 198 102 208Z', 'M119 121C126 124 130 134 128 150C126 164 129 178 132 190C125 187 120 180 118 172Z'],
    quadricipiti: ['M125 210C137 218 139 244 134 268C132 280 128 284 125 281C120 262 119 232 125 210Z', 'M114 220C121 224 122 250 122 272C121 283 116 285 113 276C109 258 108 236 114 220Z'], adduttori: ['M102 220C109 224 110 236 109 250C105 242 102 232 102 220Z'], polpacci: ['M122 306C132 318 132 342 125 362C120 346 118 326 122 306Z'] };
  const DIE = { spalle: [DEL], dorso: ['M101 58C108 65 115 71 126 75C120 90 111 108 101 128Z', 'M114 94C121 82 134 85 139 98C136 105 124 104 112 107Z', 'M135 109C137 127 132 148 122 164C113 152 108 143 104 132C112 118 123 109 135 109Z'], tricipiti: [BRA], avambracci: [AVA], lombari: ['M101 137C108 147 116 158 120 168C118 180 110 187 101 190Z'],
    glutei: ['M101 195C116 188 132 194 136 212C137 228 124 237 110 232C104 230 101 224 101 216Z'], femorali: ['M126 238C136 235 138 250 134 268C131 284 128 292 126 296C121 280 120 256 126 238Z', 'M112 238C120 239 122 256 120 276C118 288 115 294 112 292C109 272 107 254 112 238Z'], polpacci: ['M124 304C135 314 137 334 129 349C124 346 121 326 124 304Z', 'M115 304C121 314 122 334 119 350C112 340 111 320 115 304Z'] };
  const POST = ['dorso', 'tricipiti', 'lombari', 'glutei', 'femorali', 'polpacci'];
  const specchio = z => z + `<g transform="matrix(-1 0 0 1 200 0)">${z}</g>`;
  function figura(dietro, o, piatto) {
    let base = `<path d="${SAG}" fill="url(#mC)"/>`, z = '', luce = '';
    for (const [id, l] of Object.entries(dietro ? DIE : DAV)) for (const d of l) {
      const n = o[id] || 0; z += `<path d="${d}" fill="${n ? (piatto ? 'var(--h1)' : 'url(#mH2)') : '#5a606c'}" ${n ? `opacity="${n < 5 ? .55 : n < 10 ? .72 : n < 15 ? .88 : 1}"` : 'opacity=".55"'}/>`;
      if (n) luce += `<path d="${d}" fill="none" stroke="var(--hot)" stroke-width="7" stroke-linejoin="round" opacity=".16"/>`;
    }
    return `<ellipse cx="100" cy="31" rx="16.5" ry="21" fill="url(#mC)"/>` + specchio(base) + specchio(luce) + specchio(z);
  }
  const corpo = o => `<svg viewBox="22 4 368 412" role="img" aria-label="Muscoli allenati, davanti e dietro">${figura(0, o)}<g transform="translate(212 0)">${figura(1, o)}</g></svg>`;
  // un solo lato, inquadrato sulla zona allenata
  function zona(mus, taglio) {
    const o = Object.fromEntries(mus.map(m => [m, 20])), p = mus[0], die = POST.includes(p), bassa = ['quadricipiti', 'femorali', 'glutei', 'polpacci', 'adduttori'].includes(p);
    const v = !taglio ? '10 0 180 420' : bassa ? '38 196 124 108' : '18 2 164 214';
    return `<svg viewBox="${v}" preserveAspectRatio="xMidYMid ${taglio ? 'slice' : 'meet'}" aria-hidden="true">${figura(die, o, taglio)}</svg>`;
  }
  return { M, frame, corpo, zona, POST, ids: Object.keys(M), box: '-4 -20 208 206', still: id => !!(M[id] || M.altro).still, loop: id => !!(M[id] || {}).ped, none: id => !!(M[id] || M.altro).none };
})();
