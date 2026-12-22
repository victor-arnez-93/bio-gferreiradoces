/* Casquinha de chocolate: textura calculada, quebra em lascas e revela a foto real do sabor */
window.Casquinha = function (cv) {
  const W = 600, H = 860, X = 50, Y = 24, SW = 500, SH = 646, RT = 215, RB = 74;
  const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const q = Math.max(1, Math.min(1.6, cv.clientWidth * (devicePixelRatio || 1) / W));
  cv.width = W * q; cv.height = H * q;
  const cx = cv.getContext('2d');
  const novo = () => { const c = document.createElement('canvas'); c.width = W; c.height = H; return c; };
  const pele = novo(), presa = novo(), borda = novo(), fixo = document.createElement('canvas');
  fixo.width = cv.width; fixo.height = cv.height;
  let foto = null, tipo = null, celas = [], soltas = [], farelos = [], calda = 1, quadro = 0, antes = 0, abertura = false, pedido = 0;
  const api = { aoQuebrar() {}, aoMudar() {} };

  const forma = c => {
    c.beginPath(); c.moveTo(X + RT, Y); c.arcTo(X + SW, Y, X + SW, Y + SH, RT); c.arcTo(X + SW, Y + SH, X, Y + SH, RB);
    c.arcTo(X, Y + SH, X, Y, RB); c.arcTo(X, Y, X + SW, Y, RT); c.closePath();
  };
  const sorte = s => () => (s = Math.imul(s ^ s >>> 15, 2246822519) + 0x9e3779b9 | 0, (s >>> 0) / 4294967296);

  function assar() {
    const a = new Float32Array(W * H), cor = new Float32Array(W * H * 3), r = sorte(tipo.semente || 11);
    const base = tipo.branco ? [246, 226, 184] : [74, 38, 30];
    for (let y = 0, i = 0; y < H; y++) for (let x = 0; x < W; x++, i++) {
      const px = Math.abs(x - X - SW / 2) - SW / 2, py = Math.abs(y - Y - SH / 2) - SH / 2, R = y < Y + SH / 2 ? RT : RB;
      const u = px + R, v = py + R, d = Math.min(Math.max(u, v), 0) + Math.hypot(Math.max(u, 0), Math.max(v, 0)) - R;
      const t = Math.min(1, Math.max(0, -d / 95)), k = 1 - t;
      a[i] = 62 * Math.sqrt(1 - k * k) + 2.4 * Math.sin(x * .021 + 1.7 * Math.sin(y * .013)) * Math.sin(y * .017 + 1.3) + .7 * Math.sin(x * .07 + y * .031 + 2 * Math.sin(y * .04));
      cor[i * 3] = base[0]; cor[i * 3 + 1] = base[1]; cor[i * 3 + 2] = base[2];
    }
    const base0 = a.slice();
    const carimbo = (x1, y1, x2, y2, R, alto, c, reto) => {
      const dx = x2 - x1, dy = y2 - y1, n = dx * dx + dy * dy || 1;
      for (let y = Math.max(0, Math.min(y1, y2) - R | 0); y < Math.min(H, Math.max(y1, y2) + R + 1); y++)
        for (let x = Math.max(0, Math.min(x1, x2) - R | 0); x < Math.min(W, Math.max(x1, x2) + R + 1); x++) {
          const t = Math.min(1, Math.max(0, ((x - x1) * dx + (y - y1) * dy) / n)), d = Math.hypot(x - x1 - t * dx, y - y1 - t * dy) / R;
          if (d >= 1) continue;
          const i = y * W + x, h = base0[i] + alto * (reto ? Math.min(1, (1 - d) * 2.6) : Math.sqrt(1 - d * d));
          if (h > a[i]) { a[i] = h; cor[i * 3] = c[0]; cor[i * 3 + 1] = c[1]; cor[i * 3 + 2] = c[2]; }
        }
    };
    const espalha = (n, f) => { for (let i = 0; i < n; i++) f(X + 14 + r() * (SW - 28), Y + 14 + r() * (SH - 28), r() * 6.283); };
    const fios = c => { for (let i = -1; i < 9; i++) { const y = Y + 40 + i * 74 + r() * 16, s = y + 26 + r() * 20;
      carimbo(X - 10, y + 150, X + SW + 10, y - 40, 6.5, 8, c); carimbo(X + SW + 10, y - 40, X - 10, s + 156, 5.5, 7, c); } };
    if (tipo.por === 'granulado') espalha(330, (x, y, t) => { const l = 7 + r() * 5, m = .85 + r() * .4; carimbo(x, y, x + Math.cos(t) * l * 1.6, y + Math.sin(t) * l * 1.6, 9, 12, [112 * m, 58 * m, 38 * m], 1); });
    if (tipo.por === 'amendoim') espalha(64, (x, y, t) => { const l = 3 + r() * 8; carimbo(x, y, x + Math.cos(t) * l, y + Math.sin(t) * l, 6 + r() * 7, 7, r() < .5 ? [214, 158, 92] : [240, 208, 156]); });
    if (tipo.por === 'pistache') espalha(80, (x, y, t) => { const l = 3 + r() * 9; carimbo(x, y, x + Math.cos(t) * l, y + Math.sin(t) * l, 5 + r() * 8, 8, [[142, 156, 62], [186, 180, 88], [226, 208, 140]][r() * 3 | 0]); });
    if (tipo.por === 'fio-escuro') fios([66, 32, 25]);
    if (tipo.por === 'fio-branco') fios([250, 232, 200]);
    const c = pele.getContext('2d'), im = c.createImageData(W, H), o = im.data;
    const amb = tipo.branco ? .62 : .42, dif = tipo.branco ? .46 : .86, bri = tipo.branco ? 60 : 105;
    for (let y = 1; y < H - 1; y++) for (let x = 1; x < W - 1; x++) {
      const i = y * W + x, gx = (a[i + 1] - a[i - 1]) * .5, gy = (a[i + W] - a[i - W]) * .5, n = 1 / Math.sqrt(gx * gx + gy * gy + 1);
      const l = Math.max(0, (gx * .5 + gy * .62 + .6) * n), s = Math.max(0, (gx * .28 + gy * .35 + .894) * n), e = Math.pow(s, 60) * bri, m = amb + dif * l;
      o[i * 4] = cor[i * 3] * m + e; o[i * 4 + 1] = cor[i * 3 + 1] * m + e * .93; o[i * 4 + 2] = cor[i * 3 + 2] * m + e * .86; o[i * 4 + 3] = 255;
    }
    c.globalCompositeOperation = 'source-over'; c.putImageData(im, 0, 0);
    c.globalCompositeOperation = 'destination-in'; forma(c); c.fill();
  }

  function rachar() {
    const r = Math.random, s = []; celas = []; soltas = []; farelos = [];
    for (let j = 0; j < 10; j++) for (let i = 0; i < 8; i++) s.push([X + (i + .5 + (r() - .5) * .95) * SW / 8, Y + (j + .5 + (r() - .5) * .95) * SH / 10]);
    s.forEach((p, i) => {
      let g = [[X - 4, Y - 4], [X + SW + 4, Y - 4], [X + SW + 4, Y + SH + 4], [X - 4, Y + SH + 4]];
      s.forEach((o, k) => {
        if (k === i || Math.hypot(o[0] - p[0], o[1] - p[1]) > 240) return;
        const mx = (p[0] + o[0]) / 2, my = (p[1] + o[1]) / 2, nx = o[0] - p[0], ny = o[1] - p[1], f = v => (v[0] - mx) * nx + (v[1] - my) * ny, n = [];
        g.forEach((v, z) => { const w = g[(z + 1) % g.length], fa = f(v), fb = f(w); if (fa <= 0) n.push(v); if (fa * fb < 0) { const t = fa / (fa - fb); n.push([v[0] + (w[0] - v[0]) * t, v[1] + (w[1] - v[1]) * t]); } });
        g = n;
      });
      if (g.length > 2) celas.push({ p, g, presa: true, trinca: 0 });
    });
  }
  const poli = (c, g) => { c.moveTo(g[0][0], g[0][1]); for (let i = 1; i < g.length; i++) c.lineTo(g[i][0], g[i][1]); c.closePath(); };

  function compor() {
    let c = presa.getContext('2d'); c.globalCompositeOperation = 'source-over'; c.clearRect(0, 0, W, H);
    c.beginPath(); celas.forEach(k => k.presa && poli(c, k.g)); c.fillStyle = c.strokeStyle = '#000'; c.lineWidth = 1.2; c.fill(); c.stroke();
    c.globalCompositeOperation = 'source-in'; c.drawImage(pele, 0, 0); c.globalCompositeOperation = 'source-atop';
    celas.forEach(k => { if (!k.presa || !k.trinca) return; c.beginPath(); poli(c, k.g);
      c.save(); c.translate(1, 1.4); c.strokeStyle = tipo.branco ? '#fffbe8' : '#a56e58'; c.lineWidth = 1.3; c.globalAlpha = .6; c.stroke(); c.restore();
      c.strokeStyle = tipo.branco ? '#a8844d' : '#160806'; c.lineWidth = 1.7; c.stroke(); });
    c = borda.getContext('2d'); c.globalCompositeOperation = 'copy'; c.drawImage(presa, 0, 0); c.globalCompositeOperation = 'source-in';
    c.fillStyle = tipo.branco ? '#d9bb83' : '#43211a'; c.fillRect(0, 0, W, H);
    c = fixo.getContext('2d'); c.setTransform(q, 0, 0, q, 0, 0); c.clearRect(0, 0, W, H);
    // palito
    const g = c.createLinearGradient(262, 0, 338, 0); g.addColorStop(0, '#b98a57'); g.addColorStop(.35, '#ecca9b'); g.addColorStop(.65, '#f0d3a8'); g.addColorStop(1, '#bd8f5c');
    c.fillStyle = g; c.beginPath(); c.moveTo(262, 655); c.lineTo(262, 806); c.arc(300, 806, 38, Math.PI, 0, true); c.lineTo(338, 655); c.fill();
    const s = c.createLinearGradient(0, 668, 0, 704); s.addColorStop(0, '#4a250fb0'); s.addColorStop(1, '#4a250f00'); c.fillStyle = s; c.fillRect(262, 668, 76, 36);
    c.save(); forma(c); c.clip();
    if (foto) { const z = tipo.zoom || 1, l = SH * z, fx = tipo.fx ?? .5, fy = tipo.fy ?? .5; c.imageSmoothingQuality = 'high'; c.drawImage(foto, X - (l - SW) * fx, Y - (l - SH) * fy, l, l); }
    c.save(); c.shadowColor = '#1b0508b8'; c.shadowBlur = 20 * q; c.shadowOffsetX = 5 * q; c.shadowOffsetY = 10 * q; c.drawImage(borda, 0, 0); c.restore();
    for (let i = 9; i > 0; i--) c.drawImage(borda, i * .45, i);
    c.restore(); c.drawImage(presa, 0, 0);
  }

  function pintar() {
    cx.setTransform(1, 0, 0, 1, 0, 0); cx.clearRect(0, 0, cv.width, cv.height);
    if (calda < 1) {
      cx.setTransform(q, 0, 0, q, 0, 0); cx.save(); forma(cx); cx.clip(); if (foto) { const z = tipo.zoom || 1, l = SH * z; cx.drawImage(foto, X - (l - SW) * (tipo.fx ?? .5), Y - (l - SH) * (tipo.fy ?? .5), l, l); } cx.restore();
      cx.save(); cx.beginPath(); cx.rect(0, 670, W, 200); cx.clip(); cx.drawImage(fixo, 0, 0, W, H); cx.restore();
      cx.save(); cx.beginPath(); cx.moveTo(0, 0); cx.lineTo(W, 0); const f = Y - 90 + calda * (SH + 260);
      for (let x = W; x >= 0; x -= 10) cx.lineTo(x, f + 46 * Math.sin(x * .022 + tipo.semente) + 26 * Math.sin(x * .051));
      cx.closePath(); cx.clip(); cx.drawImage(pele, 0, 0); cx.restore();
    } else cx.drawImage(fixo, 0, 0);
    cx.setTransform(q, 0, 0, q, 0, 0);
    soltas.forEach(k => { cx.save(); cx.globalAlpha = Math.max(0, Math.min(1, (H + 40 - k.p[1] - k.y) / 120)); cx.translate(k.p[0] + k.x, k.p[1] + k.y); cx.rotate(k.a); cx.scale(1, Math.cos(k.t)); cx.translate(-k.p[0], -k.p[1]);
      cx.beginPath(); poli(cx, k.g); cx.fillStyle = tipo.branco ? '#d9bb83' : '#2f1511'; cx.save(); cx.translate(2, 5); cx.fill(); cx.restore(); cx.clip(); cx.drawImage(pele, 0, 0); cx.restore(); });
    cx.fillStyle = tipo.branco ? '#efd9a8' : '#54291f';
    farelos.forEach(f => { cx.globalAlpha = Math.max(0, Math.min(1, f.v)); cx.fillRect(f.x, f.y, f.r, f.r * .8); }); cx.globalAlpha = 1;
  }

  function passo(t) {
    quadro = 0; const d = Math.min(.034, (t - antes) / 1000 || .016); antes = t;
    if (calda < 1) { calda = Math.min(1, calda + d / .95); if (calda === 1) primeira(); }
    soltas.forEach(k => { k.vy += 1900 * d; k.x += k.vx * d; k.y += k.vy * d; k.a += k.va * d; k.t += k.vt * d; }); soltas = soltas.filter(k => k.p[1] + k.y < H + 60);
    farelos.forEach(f => { f.vy += 1500 * d; f.x += f.vx * d; f.y += f.vy * d; f.v -= d * 1.3; }); farelos = farelos.filter(f => f.v > 0);
    pintar(); if (calda < 1 || soltas.length || farelos.length) mover();
  }
  const mover = () => { if (!quadro) { quadro = requestAnimationFrame(passo); } };

  function quebrar(x, y, raio, quieto) {
    if (calda < 1 || !tipo) return 0;
    const alvo = celas.filter(k => k.presa && Math.hypot(k.p[0] - x, k.p[1] - y) < raio);
    if (!alvo.length && !quieto) { const perto = celas.filter(k => k.presa).sort((a, b) => Math.hypot(a.p[0] - x, a.p[1] - y) - Math.hypot(b.p[0] - x, b.p[1] - y))[0]; if (perto && Math.hypot(perto.p[0] - x, perto.p[1] - y) < 120) alvo.push(perto); }
    alvo.forEach(k => { k.presa = false; if (calmo) return;
      soltas.push(Object.assign(k, { x: 0, y: 0, a: 0, t: 0, vx: (k.p[0] - x) * 2.4 + (Math.random() - .5) * 90, vy: -160 - Math.random() * 190, va: (Math.random() - .5) * 7, vt: (Math.random() - .5) * 6 }));
      for (let i = 0; i < 4; i++) farelos.push({ x: k.p[0], y: k.p[1], r: 2 + Math.random() * 5, v: .7 + Math.random() * .6, vx: (Math.random() - .5) * 420, vy: -120 - Math.random() * 260 }); });
    if (alvo.length) {
      celas.forEach(k => { if (k.presa && Math.hypot(k.p[0] - x, k.p[1] - y) < raio + 85) k.trinca = 1; });
      const resta = celas.filter(k => k.presa).length;
      compor(); antes = performance.now(); mover();
      if (!quieto) api.aoQuebrar(alvo.length);
      if (resta && resta < celas.length * .2) setTimeout(() => quebrar(300, 350, 2000, false), 220);
      api.aoMudar(resta);
    }
    return alvo.length;
  }
  const primeira = () => { const l = SH * (tipo.zoom || 1), a = tipo.alvo; quebrar(X - (l - SW) * (tipo.fx ?? .5) + a[0] / 888 * l, Y - (l - SH) * (tipo.fy ?? .5) + a[1] / 888 * l, 112, true); };

  api.quebrar = quebrar;
  api.tudo = () => { let y = Y; const v = pedido; const f = () => { if (v !== pedido) return; quebrar(300, y, 270, false); y += 150; if (y < Y + SH + 200) setTimeout(f, 110); }; f(); };
  api.cobrir = () => { pedido++; rachar(); compor(); calda = calmo ? 1 : 0; antes = performance.now(); api.aoMudar(celas.length); calmo ? primeira() : mover(); };
  api.sabor = (s) => { const v = ++pedido, im = new Image(); im.onload = () => { if (v !== pedido) return; foto = im; tipo = s; assar(); api.cobrir(); }; im.src = s.foto; };
  api.ponto = e => { const b = cv.getBoundingClientRect(); return [(e.clientX - b.left) * W / b.width, (e.clientY - b.top) * H / b.height]; };
  return api;
};
