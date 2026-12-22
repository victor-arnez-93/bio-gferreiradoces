/* A pipoca que vira picolé: cada quadro depende só do ponto t (0 a 1), então dá para arrastar para frente e para trás */
(() => {
  const cv = document.getElementById('historia'), fx = document.getElementById('tempo'); if (!cv) return;
  const W = 800, H = 820, cx = cv.getContext('2d'), calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const q = Math.max(1, Math.min(1.6, cv.clientWidth * (devicePixelRatio || 1) / W)); cv.width = W * q; cv.height = H * q;
  let sd = 5; const r = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
  const P = { x: 208, y: 44, w: 384, h: 512 }, mola = t => 1 + 2.2 * Math.pow(t - 1, 3) + 1.2 * Math.pow(t - 1, 2), lim = t => Math.min(1, Math.max(0, t)), suave = t => t * t * (3 - 2 * t);
  const G = [];
  for (let j = 0; j < 8; j++) for (let i = 0; i < 6; i++) {
    const x = P.x + 40 + i * 61 + (r() - .5) * 14, y = P.y + 42 + j * 61 + (r() - .5) * 14;
    if (j < 2 && Math.hypot(Math.max(0, Math.abs(x - 400) - 17), Math.max(0, P.y + 175 - y)) > 150) continue;
    const a = r() * 6.283, d = Math.sqrt(r());
    G.push({ x, y, ax: 400 + Math.cos(a) * d * 95, ay: 566 + Math.sin(a) * d * 16, mx: 60 + r() * 680, my: 40 + r() * 400, p: .19 + r() * .25, k: r() < .56 ? [0, 1, 2, 6][r() * 4 | 0] : [3, 4, 5, 7][r() * 4 | 0], a0: r() * 6.283, a1: r() * 6.283 + (r() - .5) * 8, e: .64 + r() * .12 });
  }
  G.sort((a, b) => a.ay - b.ay);
  const sp = new Image(), pic = new Image(), selo = new Image(), balde = new Image(), novo = new Image(), T = [sp, pic, selo, balde, novo]; let prontas = 0, t = 0, alvo = null, rodando = 0, tocou = false, ult = 0;
  const estouro = () => window.somPipoca && window.somPipoca();

  function pinta() {
    cx.setTransform(q, 0, 0, q, 0, 0); cx.clearRect(0, 0, W, H);
    const cobre = lim((t - .73) / .19), pal = suave(lim((t - .58) / .15)), abre = suave(lim((t - .05) / .06)), solta = suave(lim((t - .1) / .08)), some = lim((t - .46) / .1), carimba = lim((t - .92) / .07);
    // brilho e sombra no chão
    const z = cx.createRadialGradient(400, 330, 20, 400, 330, 390); z.addColorStop(0, `rgba(238,111,169,${.16 + .24 * cobre})`); z.addColorStop(1, 'rgba(238,111,169,0)'); cx.fillStyle = z; cx.fillRect(0, 0, W, H);
    if (pal > 0) { cx.globalAlpha = pal; cx.fillStyle = 'rgba(20,0,17,.42)'; cx.beginPath(); cx.ellipse(400, 742, 120, 22, 0, 0, 7); cx.fill(); cx.globalAlpha = 1; }
    // logo antiga: o selo abre e o balde fica
    if (abre < 1) { cx.globalAlpha = 1 - abre; cx.drawImage(selo, 30, 30, 740, 740); cx.globalAlpha = 1; }
    if (pal > 0) { const y = 530 + (1 - pal) * 290, g = cx.createLinearGradient(374, 0, 426, 0); g.addColorStop(0, '#b98a57'); g.addColorStop(.4, '#f0d3a8'); g.addColorStop(1, '#bd8f5c'); cx.globalAlpha = lim(pal * 2); cx.fillStyle = g; cx.beginPath(); cx.moveTo(374, y); cx.lineTo(374, y + 184); cx.arc(400, y + 184, 26, Math.PI, 0, true); cx.lineTo(426, y); cx.fill(); cx.globalAlpha = 1; }
    if (cobre < 1) for (const g of G) {
      const u = lim((t - g.p) / (.7 - g.p)); let x, y, a, s;
      if (t < g.p) continue;
      const e = 1 - Math.pow(1 - lim(u / .45), 2), f = suave(lim((u - .4) / .6));
      x = g.ax + (g.mx - g.ax) * e; y = g.ay + (g.my - g.ay) * e; x += (g.x - x) * f; y += (g.y - y) * f; a = g.a0 + (g.a1 - g.a0) * suave(u); s = g.e * mola(lim((t - g.p) / .045));
      cx.save(); cx.translate(x, y); cx.rotate(a); cx.scale(s, s); cx.drawImage(sp, g.k * 180, 0, 180, 180, -90, -90, 180, 180); cx.restore();
    }
    if (abre > 0 && some < 1) { // balde na frente das pipocas que saltam
      const l = 740 + 60 * solta, ch = 1 - some, tre = t > .16 && t < .44 ? Math.sin(t * 700) * 2.4 : 0; cx.save(); cx.globalAlpha = Math.min(1, abre * 2.5) * ch; cx.translate(400 + 16 * solta * l / 800 + tre, 400 + 200 * solta + 160 * some * some); cx.drawImage(balde, -l / 2, -l / 2, l, l); cx.restore();
    }
    if (cobre > 0) {
      cx.save(); if (cobre < 1) { const f = P.y - 70 + cobre * (P.h + 170); cx.beginPath(); cx.moveTo(0, 0); cx.lineTo(W, 0); for (let x = W; x >= 0; x -= 8) cx.lineTo(x, f + 34 * Math.sin(x * .035 + 1) + 20 * Math.sin(x * .083)); cx.closePath(); cx.clip(); }
      cx.shadowColor = 'rgba(20,0,17,.55)'; cx.shadowBlur = 26 * q; cx.shadowOffsetY = 12 * q; cx.drawImage(pic, P.x, P.y, P.w, P.h); cx.restore();
      if (carimba > 0) { const e = mola(carimba), l = 214 * (1.5 - .5 * e); cx.save(); cx.globalAlpha = lim(carimba * 2.5); cx.shadowColor = 'rgba(20,0,17,.6)'; cx.shadowBlur = 14 * q; cx.shadowOffsetY = 5 * q; cx.translate(400, 262); cx.rotate(-.1 + (1 - e) * .5); cx.drawImage(novo, -l / 2, -l / 2, l, l); cx.restore(); }
    }
  }
  function vai(v) { v = lim(v); if (tocou) { const n = G.filter(g => (g.p > t && g.p <= v)).length; if (n && performance.now() - ult > 45) { ult = performance.now(); estouro(); } } t = v; fx.value = Math.round(t * 1000); fx.style.setProperty('--v', t * 100 + '%'); if (prontas === T.length) pinta(); }
  function anda() { let a = performance.now(); const id = ++rodando; const f = n => { if (id !== rodando) return; vai(t + (n - a) / 7000); a = n; if (t < 1) requestAnimationFrame(f); }; requestAnimationFrame(f); }
  fx.addEventListener('input', () => { tocou = true; rodando++; vai(fx.value / 1000); });
  cv.addEventListener('click', () => { tocou = true; vai(0); calmo ? vai(1) : anda(); });
  const foi = () => { if (++prontas < T.length) return; vai(calmo ? 1 : 0); if (!calmo) new IntersectionObserver((l, o) => { if (l[0].isIntersecting) { o.disconnect(); if (!tocou) anda(); } }, { threshold: .55 }).observe(cv); };
  ['pipocas', 'picole', 'divina-pipoca', 'balde', 'selo-novo'].forEach((n, i) => { T[i].onload = foi; T[i].src = 'img/' + n + '.webp'; });
})();
