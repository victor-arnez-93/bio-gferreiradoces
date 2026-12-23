/* Logo em relevo dourado: a luz passa sozinha e acompanha o dedo ou o mouse */
(() => {
  const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelectorAll('.joia').forEach(caixa => {
    const svg = caixa.querySelector('svg'), cv = document.createElement('canvas'), cx = cv.getContext('2d');
    const [vx, vy, vw, vh] = svg.getAttribute('viewBox').split(' ').map(Number);
    let W, H, pos, nx, ny, cor, al, im, ini = 0, vendo = false, quadro = 0, alvo = null, luz = [0, 0], ult = 0;
    cv.setAttribute('aria-hidden', 'true');
    function esculpir() {
      W = Math.round(Math.min(1150, svg.clientWidth * Math.min(2, devicePixelRatio || 1))); H = Math.round(W * vh / vw); cv.width = W; cv.height = H;
      const e = W / vw; cx.setTransform(e, 0, 0, e, -vx * e, -vy * e); cx.fillStyle = '#fff'; cx.fill(new Path2D(document.getElementById('logo').getAttribute('d')), 'evenodd'); cx.setTransform(1, 0, 0, 1, 0, 0);
      const a = cx.getImageData(0, 0, W, H).data, m = new Float32Array(W * H); for (let i = 0; i < m.length; i++) m[i] = a[i * 4 + 3] / 255;
      const borra = (s, r) => { let o = s; for (let v = 0; v < 2; v++) { const b = new Float32Array(W * H), c = new Float32Array(W * H), k = 1 / (2 * r + 1);
        for (let y = 0; y < H; y++) { let t = 0; for (let x = -r; x < W; x++) { if (x + r < W) t += o[y * W + x + r]; if (x - r - 1 >= 0) t -= o[y * W + x - r - 1]; if (x >= 0) b[y * W + x] = t * k; } }
        for (let x = 0; x < W; x++) { let t = 0; for (let y = -r; y < H; y++) { if (y + r < H) t += b[(y + r) * W + x]; if (y - r - 1 >= 0) t -= b[(y - r - 1) * W + x]; if (y >= 0) c[y * W + x] = t * k; } } o = c; } return o; };
      const u = W / 700, f = borra(m, Math.max(1, Math.round(1.4 * u))), g = borra(m, Math.max(2, Math.round(4 * u))), z = new Float32Array(W * H); for (let i = 0; i < z.length; i++) z[i] = (f[i] * 4 + g[i] * 9) * u;
      pos = []; const X = [], Y = [], A = []; for (let y = 1; y < H - 1; y++) for (let x = 1; x < W - 1; x++) { const i = y * W + x; if (m[i] < .01) continue; const p = (z[i + 1] - z[i - 1]) * .9, q = (z[i + W] - z[i - W]) * .9, n = 1 / Math.sqrt(p * p + q * q + 1); pos.push(i); X.push(p * n); Y.push(q * n); A.push(a[i * 4 + 3]); }
      nx = Float32Array.from(X); ny = Float32Array.from(Y); al = A; pos = Int32Array.from(pos); im = cx.createImageData(W, H); ult = innerWidth;
    }
    function pinta(ag) {
      quadro = 0; if (!ini) ini = ag; const t = (ag - ini) / 1000, chega = calmo ? 1 : Math.min(1, t / 1.9);
      const auto = [W * (((t * .24) % 1.5) * 1.5 - .5), H * (.42 + .25 * Math.sin(t * .7))], vai = alvo || auto, v = alvo ? .16 : 1; luz[0] += (vai[0] - luz[0]) * v; luz[1] += (vai[1] - luz[1]) * v;
      const d = im.data, r2 = 1 / (W * W * .022), fr = chega * (W * 1.25) - W * .1; d.fill(0);
      for (let k = 0; k < pos.length; k++) {
        const i = pos[k], x = i % W, y = i / W | 0, borda = fr - x - Math.sin(y * 9 / H) * W * .035; if (borda < 0) continue;
        const lx = x - luz[0], ly = y - luz[1], s = Math.exp(-(lx * lx + ly * ly * .6) * r2), rel = nx[k] * .55 + ny[k] * .75, banda = .5 + .5 * Math.sin(rel * 4.2 + y / H * 3.4 + x / W * 2.2);
        const b = .74 + .24 * banda + .24 * rel + s * .3, w = s * (.30 + .7 * Math.max(0, rel)) + (chega < 1 ? Math.max(0, 1 - borda / (W * .09)) : 0), j = i * 4;
        d[j] = 255 * Math.min(1, b * 1.06 + w * .5); d[j + 1] = 214 * b + 200 * w * .62; d[j + 2] = 166 * b + 220 * w * .62; d[j + 3] = al[k];
      }
      cx.putImageData(im, 0, 0); if (vendo && !calmo) quadro = requestAnimationFrame(pinta);
    }
    const liga = () => { if (!quadro) quadro = requestAnimationFrame(pinta); };
    esculpir(); caixa.append(cv); caixa.classList.add('pronta');
    new IntersectionObserver(l => { vendo = l[0].isIntersecting; if (vendo) liga(); }, { threshold: .3 }).observe(caixa);
    const area = caixa.closest('section') || caixa, segue = e => { const b = cv.getBoundingClientRect(); alvo = [(e.clientX - b.left) * W / b.width, (e.clientY - b.top) * H / b.height]; };
    area.addEventListener('pointermove', segue, { passive: true }); area.addEventListener('pointerleave', () => { alvo = null; }); area.addEventListener('pointerup', e => { if (e.pointerType !== 'mouse') alvo = null; }); area.addEventListener('pointercancel', () => { alvo = null; });
    addEventListener('resize', () => { if (innerWidth !== ult) { esculpir(); liga(); } });
  });
})();
