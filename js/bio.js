(() => {
  const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
  const zap = t => 'https://wa.me/5515991114837?text=' + encodeURIComponent(t);
  $$('[data-zap]').forEach(a => { a.href = zap(a.dataset.zap); a.target = '_blank'; a.rel = 'noopener'; });

  const ob = new IntersectionObserver(l => l.forEach(e => { if (e.isIntersecting || e.boundingClientRect.top < 0) { e.target.classList.add('on'); ob.unobserve(e.target); } }), { rootMargin: '0px 0px -6% 0px' });
  $$('.sobe,.pingo').forEach(e => ob.observe(e));
  /* texto justificado sem buracos: ajusta de leve o corpo da letra e, em último caso, alinha à esquerda */
  const vao = p => { let m = 0, n; const w = document.createTreeWalker(p, 4), r = document.createRange(); while (n = w.nextNode()) for (let i = 0; i < n.length; i++) if (n.data[i] === ' ') { r.setStart(n, i); r.setEnd(n, i + 1); m = Math.max(m, r.getBoundingClientRect().width); } return m; };
  let lj = 0; const ajusta = () => { if (lj === innerWidth) return; lj = innerWidth; $$('.j').forEach(p => { p.style.fontSize = p.style.textAlign = ''; const b = parseFloat(getComputedStyle(p).fontSize); let me = [1, vao(p)]; for (const f of [.985, .97, 1.015]) { if (me[1] < b * .5) break; p.style.fontSize = b * f + 'px'; const v = vao(p); if (v < me[1]) me = [f, v]; } p.style.fontSize = me[0] === 1 ? '' : b * me[0] + 'px'; if (me[1] > b * .85) p.style.textAlign = 'left'; }); };
  document.fonts.ready.then(ajusta); addEventListener('resize', ajusta);

  const cima = $('.cima'), rola = () => cima.classList.toggle('on', scrollY > 500); addEventListener('scroll', rola, { passive: true }); rola();

  /* aberto agora, no horário de Tatuí */
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-US', { timeZone: 'America/Sao_Paulo', weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date()).map(x => [x.type, x.value]));
  const m = +p.hour * 60 + +p.minute, aberto = p.weekday === 'Sun' && m >= 885 && m < 1200;
  $('#agora').textContent = aberto ? 'Aberto agora, até as 20h' : 'Próxima abertura: domingo, às 14h45';

  /* sabores tradicionais: textos do cardápio */
  const S = [
    { id: 'franui', n: 'Franuí', c: 'Chocolate nobre meio amargo', r: 'Geleia artesanal de framboesa', b: 'Cremosa', por: 'fio-escuro', fx: .55, fy: .2, alvo: [490, 346] },
    { id: 'pistache', n: 'Pistache com Frutas Vermelhas', c: 'Chocolate nobre branco com pistache triturado', r: 'Creme de pistache e geleia artesanal de frutas vermelhas', b: 'Cremosa, com creme de pistache', branco: 1, por: 'pistache', fx: .42, alvo: [550, 286] },
    { id: 'brigadeiro', n: 'Brigadeiro', c: 'Chocolate nobre meio amargo, finalizado com granulé', r: 'Brigadeiro cremoso', b: 'Cremosa', por: 'granulado', fx: .45, alvo: [390, 326] },
    { id: 'pacoca', n: 'Paçoca com Doce de Leite', c: 'Chocolate branco nobre com amendoim triturado', r: 'Doce de leite cozido', b: 'Cremosa, com Paçoquita', branco: 1, por: 'amendoim', fx: .52, alvo: [450, 246] },
    { id: 'maracuja', n: 'Maracujá com Brigadeiro', c: 'Chocolate nobre meio amargo', r: 'Brigadeiro cremoso', b: 'Cremosa, com suco da fruta', fx: .5, alvo: [410, 286] },
    { id: 'frutas', n: 'Frutas Vermelhas com Ninho', c: 'Chocolate nobre branco', r: 'Brigadeiro de Ninho', b: 'Cremosa, com geleia artesanal de frutas vermelhas', branco: 1, fx: .5, alvo: [460, 346] },
    { id: 'prestigio', n: 'Prestígio', c: 'Chocolate nobre meio amargo', r: 'Brigadeiro cremoso', b: 'Cremosa, com coco ralado fresco', por: 'fio-branco', fx: .55, alvo: [510, 246] },
    { id: 'limao', n: 'Limão Siciliano com Frutas Vermelhas', c: 'Chocolate nobre branco', r: 'Geleia artesanal de frutas vermelhas', b: 'Cremosa, com suco e raspas de limão siciliano', branco: 1, fx: .3, fy: .35, zoom: 1.12, alvo: [500, 416] },
    { id: 'ninho', n: 'Ninho com Nutella', c: 'Chocolate nobre meio amargo', r: 'Nutella original', b: 'Cremosa, de Ninho', fx: .5, alvo: [440, 216] }
  ];
  S.forEach((s, i) => { s.foto = 'img/' + s.id + '.webp'; s.semente = 11 + i * 7; });
  const mini = s => { const a = s.branco ? '#f3dfb4' : '#4b261e', b = { granulado: '#8a4a33', amendoim: '#d29a55', pistache: '#95a03e', 'fio-escuro': '#7a4537', 'fio-branco': '#f7e6c8' }[s.por];
    const pt = [[8, 12], [16, 9], [12, 18], [18, 20], [7, 23], [15, 27], [9, 31], [18, 32]];
    return `<svg viewBox="0 0 25 48" aria-hidden="true"><rect x="9.5" y="34" width="6" height="13" rx="3" fill="#dcb685"/><path d="M2 12.5a10.500 10.500 0 0 1 21 0V33a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4z" fill="${a}" stroke="#41003840"/>` +
      (!b ? '' : s.por.startsWith('fio') ? `<path d="M2.500 17 22.500 10M2.500 22l20-7M2.500 29l20-7M4 35l18-6" stroke="${b}" stroke-width="1.500"/>` : pt.map(q => `<circle cx="${q[0]}" cy="${q[1]}" r="1.700" fill="${b}"/>`).join('')) +
      `<path d="M5 13a7.500 7.500 0 0 1 4-6.500" stroke="#fff" stroke-opacity=".55" stroke-width="1.500" fill="none" stroke-linecap="round"/></svg>`; };

  const cv = $('#casca'), K = Casquinha(cv), lista = $('.sabores'), outra = $('#outra'); let at = 0;
  S.forEach((s, i) => { const li = document.createElement('li'); li.innerHTML = `<button type="button">${mini(s)}<span>${s.n}</span></button>`; li.firstChild.onclick = () => { ir(i); if (innerWidth < 900) $('.palco').scrollIntoView({ behavior: 'smooth', block: 'center' }); }; lista.append(li); });
  function ir(i) {
    at = (i + S.length) % S.length; const s = S[at];
    $('.nome').textContent = s.n; $('#d-c').textContent = s.c; $('#d-r').textContent = s.r; $('#d-b').textContent = s.b;
    $('#quero').href = zap(`Olá, Gabriela! Vim pela bio e quero o picolé de ${s.n}.`);
    cv.setAttribute('aria-label', `Picolé ${s.n} coberto por uma casquinha que quebra ao toque`);
    $$('button', lista).forEach((b, k) => b.setAttribute('aria-pressed', k === at)); K.sabor(s);
  }
  $('.seta.a').onclick = () => ir(at - 1); $('.seta.d').onclick = () => ir(at + 1);

  /* sons */
  let som = true, ac = null; const bs = $('.som');
  bs.onclick = () => { som = !som; bs.setAttribute('aria-pressed', som); bs.setAttribute('aria-label', som ? 'Desligar o som' : 'Ligar o som'); $('use', bs).setAttribute('href', som ? '#i-som' : '#i-mudo'); };
  K.aoQuebrar = n => {
    if (navigator.vibrate) navigator.vibrate(12);
    if (!som) return; try {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume();
      const t0 = ac.currentTime, buf = ac.createBuffer(1, ac.sampleRate * .22, ac.sampleRate), d = buf.getChannelData(0), sr = ac.sampleRate;
      for (let g = 0; g < Math.min(9, 3 + n); g++) { const o = (g ? Math.random() * .12 : 0) * sr | 0, f = .25 + Math.random() * .75, q = .002 + Math.random() * .007; for (let i = 0; i < sr * .05 && o + i < d.length; i++) d[o + i] += (Math.random() * 2 - 1) * f * Math.exp(-i / sr / q); }
      const s = ac.createBufferSource(), b = ac.createBiquadFilter(), v = ac.createGain(); s.buffer = buf; b.type = 'bandpass'; b.frequency.value = 2100 + Math.random() * 1200; b.Q.value = .7; v.gain.value = .5; s.connect(b).connect(v).connect(ac.destination); s.start(t0);
    } catch (e) {}
  };
  window.somPipoca = () => { if (!som) return; try {
    ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume();
    const t = ac.currentTime, o = ac.createOscillator(), v = ac.createGain(); o.type = 'triangle'; o.frequency.setValueAtTime(520 + Math.random() * 380, t); o.frequency.exponentialRampToValueAtTime(110, t + .06); v.gain.setValueAtTime(.22, t); v.gain.exponentialRampToValueAtTime(.001, t + .08); o.connect(v).connect(ac.destination); o.start(t); o.stop(t + .09);
  } catch (e) {} };
  let resta = 1; K.aoMudar = r => { resta = r; $('span', outra).textContent = r ? 'Quebrar tudo' : 'Nova casquinha'; };
  outra.onclick = () => resta ? K.tudo() : K.cobrir();
  let ult = [0, 0]; const bate = e => { const p = K.ponto(e); ult = p; K.quebrar(p[0], p[1], 66); };
  cv.addEventListener('pointerdown', e => { if (e.pointerType === 'mouse') bate(e); });
  cv.addEventListener('click', e => { if (e.pointerType !== 'mouse') bate(e); });
  cv.addEventListener('pointermove', e => { if (!e.buttons) return; const p = K.ponto(e); if (Math.hypot(p[0] - ult[0], p[1] - ult[1]) > 46) { ult = p; K.quebrar(p[0], p[1], 48); } });
  cv.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); K.quebrar(90 + Math.random() * 420, 80 + Math.random() * 540, 110); } });
  $('.nome').textContent = S[0].n; let ini = false;
  new IntersectionObserver((l, o) => { if (l[0].isIntersecting && !ini) { ini = true; o.disconnect(); ir(0); } }, { rootMargin: '300px' }).observe(cv);
})();
