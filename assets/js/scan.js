/* =========================================================
   Vue aérienne « nuage de points » du scan drone
   - deux rendus (hier / aujourd'hui) superposés
   - comparateur à curseur
   - zones cliquables par bâtiment + marqueurs d'écarts BIM
   ========================================================= */
(function () {
  const W = 1000, H = 620;

  function rng(seed) {
    return function () {
      seed |= 0; seed = seed + 0x6D2B79F5 | 0;
      let t = Math.imul(seed ^ seed >>> 15, 1 | seed);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }

  function progressColor(p) {
    if (p >= 75) return [76, 154, 87];
    if (p >= 50) return [150, 200, 140];
    if (p >= 25) return [232, 176, 78];
    if (p > 0) return [240, 128, 100];
    return [120, 120, 116];
  }

  function inPoly(x, y, poly) {
    let c = false;
    for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
      const [xi, yi] = poly[i], [xj, yj] = poly[j];
      if (((yi > y) !== (yj > y)) && (x < (xj - xi) * (y - yi) / (yj - yi) + xi)) c = !c;
    }
    return c;
  }

  // Arbres conservés (positions fixes, déterministes)
  function treeSpots() {
    const r = rng(89);
    const spots = [];
    const areas = [
      [250, 280, 310, 96, 34],   // Grand Jardin
      [10, 160, 980, 8, 14],     // bord de la promenade
      [210, 300, 30, 270, 10],   // allée ouest
      [650, 540, 330, 30, 12],   // lisière sud-est
      [430, 520, 30, 50, 6],
      [820, 236, 40, 150, 13]    // allée est
    ];
    areas.forEach(([x, y, w, h, n]) => {
      for (let i = 0; i < n; i++) spots.push([x + r() * w, y + r() * h, 6 + r() * 7]);
    });
    return spots.slice(0, 89);
  }

  function draw(canvas, data, which) {
    const ctx = canvas.getContext('2d');
    const cw = canvas.width, ch = canvas.height;
    const s = cw / W;
    const r = rng(2026);
    ctx.clearRect(0, 0, cw, ch);

    // fond
    const g = ctx.createLinearGradient(0, 0, 0, ch);
    g.addColorStop(0, '#1E1E1D');
    g.addColorStop(1, '#121212');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, cw, ch);

    const pt = (x, y, rgb, a, size) => {
      ctx.fillStyle = `rgba(${rgb[0]},${rgb[1]},${rgb[2]},${a})`;
      const z = (size || 1.6) * s;
      ctx.fillRect(x * s, y * s, z, z);
    };

    // sol nu
    for (let i = 0; i < 14000; i++) {
      const x = r() * W, y = r() * H;
      const v = 95 + r() * 50;
      pt(x, y, [v, v * 0.93, v * 0.82], 0.28 + r() * 0.2, 1.4);
    }
    // Meuse
    const meuse = data.zones.meuse;
    for (let i = 0; i < 9000; i++) {
      const x = r() * W, y = r() * 112;
      if (!inPoly(x, y, meuse)) continue;
      const wave = Math.sin(x * 0.05 + y * 0.4) * 0.5 + 0.5;
      pt(x, y, [70 + wave * 30, 110 + wave * 30, 130 + wave * 25], 0.55, 1.6);
    }
    // promenade « Plage »
    const plage = data.zones.plage;
    for (let i = 0; i < 6000; i++) {
      const x = r() * W, y = 60 + r() * 100;
      if (!inPoly(x, y, plage)) continue;
      pt(x, y, [210, 188, 140], 0.45 + r() * 0.25, 1.5);
    }
    // Grand Jardin
    data.zones.jardin.forEach(([x0, y0, w, h]) => {
      for (let i = 0; i < 5200; i++) {
        pt(x0 + r() * w, y0 + r() * h, [88 + r() * 30, 124 + r() * 30, 80], 0.45 + r() * 0.25, 1.5);
      }
    });
    // Place Minérale
    data.zones.minerale.forEach(([x0, y0, w, h]) => {
      for (let x = x0; x < x0 + w; x += 3.4) for (let y = y0; y < y0 + h; y += 3.4) {
        const v = 180 + r() * 40;
        pt(x + r(), y + r(), [v, v * 0.96, v * 0.9], 0.55, 1.6);
      }
    });
    // voies internes
    const roads = [[0, 268, W, 10], [218, 160, 12, 430], [440, 384, 12, 200], [654, 384, 12, 200], [0, 386, W, 10]];
    roads.forEach(([x0, y0, w, h]) => {
      for (let i = 0; i < w * h * 0.35; i++) pt(x0 + r() * w, y0 + r() * h, [150, 150, 145], 0.35, 1.4);
    });
    // voie ferrée
    data.zones.rail.forEach(([x0, y0, w]) => {
      for (let x = x0; x < x0 + w; x += 2.2) { pt(x, y0, [160, 150, 140], 0.6, 1.5); pt(x, y0 + 8, [160, 150, 140], 0.6, 1.5); }
      for (let x = x0; x < x0 + w; x += 9) for (let y = y0; y < y0 + 9; y += 2) pt(x, y, [120, 105, 90], 0.5, 1.4);
    });

    // bâtiments : maquette BIM fantôme + partie réalisée
    data.buildings.forEach(b => {
      const prog = b[which];
      const pct = which === 'today' ? b.pct : b.pctY;
      const col = progressColor(pct);
      const total = b.rects.reduce((a, [, , w, h]) => a + w * h, 0);
      let remaining = total * prog.go / 100;
      b.rects.forEach(([x0, y0, w, h]) => {
        // contour BIM
        const step = 4;
        for (let x = x0; x <= x0 + w; x += step) { pt(x, y0, [180, 180, 175], 0.5, 1.3); pt(x, y0 + h, [180, 180, 175], 0.5, 1.3); }
        for (let y = y0; y <= y0 + h; y += step) { pt(x0, y, [180, 180, 175], 0.5, 1.3); pt(x0 + w, y, [180, 180, 175], 0.5, 1.3); }
        // trame BIM intérieure, très légère
        for (let x = x0 + 6; x < x0 + w; x += 9) for (let y = y0 + 6; y < y0 + h; y += 9) pt(x, y, [180, 180, 175], 0.14, 1.1);

        const area = w * h;
        const frac = Math.max(0, Math.min(1, remaining / area));
        remaining -= area;
        if (frac <= 0) return;
        const horizontal = w >= h;
        const builtW = horizontal ? w * frac : w;
        const builtH = horizontal ? h : h * frac;
        const by0 = horizontal ? y0 : y0 + h - builtH; // les ailes verticales montent du sud vers le nord
        const roofFrac = prog.toit / 100;
        for (let x = x0; x < x0 + builtW; x += 2.3) {
          for (let y = by0; y < by0 + builtH; y += 2.3) {
            const jx = x + (r() - 0.5) * 1.4, jy = y + (r() - 0.5) * 1.4;
            const edge = Math.min(jx - x0, x0 + w - jx, jy - y0, y0 + h - jy);
            const lift = edge < 4 ? 1.12 : 0.92 + r() * 0.16;
            const onRoof = ((horizontal ? (jx - x0) / w : (y0 + h - jy) / h) <= roofFrac);
            const c = onRoof ? [col[0] * 0.78, col[1] * 0.82, col[2] * 0.86] : col;
            pt(jx, jy, [Math.min(255, c[0] * lift), Math.min(255, c[1] * lift), Math.min(255, c[2] * lift)], 0.86, 1.7);
          }
        }
      });
    });

    // grues (identiques sur les deux scans)
    [[150, 470, -1], [430, 470, 1], [560, 400, -1], [120, 230, 1]].forEach(([x, y, d]) => {
      for (let i = 0; i < 110; i += 1.6) pt(x + d * i, y - i * 0.18, [240, 205, 90], 0.9, 1.6);
      for (let i = 0; i < 26; i += 1.6) pt(x - d * i, y + i * 0.05, [240, 205, 90], 0.9, 1.6);
      for (let a = 0; a < 6.28; a += 0.5) pt(x + Math.cos(a) * 3, y + Math.sin(a) * 3, [240, 205, 90], 1, 1.8);
    });

    // arbres conservés
    treeSpots().forEach(([x, y, rad]) => {
      for (let i = 0; i < rad * rad * 1.2; i++) {
        const a = r() * Math.PI * 2, d = Math.sqrt(r()) * rad;
        const shade = 0.75 + (1 - d / rad) * 0.4;
        pt(x + Math.cos(a) * d, y + Math.sin(a) * d, [70 * shade, 140 * shade, 85 * shade], 0.8, 1.6);
      }
    });
  }

  function create(root, data, opts) {
    opts = opts || {};
    root.innerHTML = `
      <div class="scan" style="--split:50%">
        <canvas class="scan__cv scan__cv--y" aria-hidden="true"></canvas>
        <canvas class="scan__cv scan__cv--t" aria-hidden="true"></canvas>
        <div class="scan__layer"></div>
        <div class="scan__divider" role="presentation"><span class="scan__knob">${Icons.icon('arrow')}</span></div>
        <span class="scan__tag scan__tag--l">Scan du ${data.today.prevShort}</span>
        <span class="scan__tag scan__tag--r">Scan du ${data.today.scanShort} · ${data.today.scanTime}</span>
        <div class="scan__north" aria-hidden="true">N</div>
        <div class="scan__tip" hidden></div>
      </div>
      <div class="scan-controls">
        <span>Samedi ${data.today.prevShort.slice(0, 5)}</span>
        <input type="range" min="0" max="100" value="50" class="scan-range" aria-label="Comparer le scan précédent et celui de ce week-end">
        <span>Samedi ${data.today.scanShort.slice(0, 5)}</span>
      </div>`;

    const scan = root.querySelector('.scan');
    const cvY = root.querySelector('.scan__cv--y');
    const cvT = root.querySelector('.scan__cv--t');
    const layer = root.querySelector('.scan__layer');
    const range = root.querySelector('.scan-range');
    const tip = root.querySelector('.scan__tip');

    // calque HTML : zones des bâtiments, étiquettes, écarts
    const pctX = x => (x / W * 100) + '%';
    const pctY = y => (y / H * 100) + '%';
    let html = '';
    data.buildings.forEach(b => {
      b.rects.forEach(([x, y, w, h], i) => {
        html += `<button class="scan__hit scan__hit--${b.statut}" data-b="${b.id}" style="left:${pctX(x)};top:${pctY(y)};width:${pctX(w)};height:${pctY(h)}" ${i ? 'tabindex="-1"' : ''} aria-label="${b.name}, ${b.pct} %"></button>`;
      });
      const [x, y, w] = b.rects[0];
      html += `<span class="scan__label" data-b="${b.id}" style="left:${pctX(x + w / 2)};top:${pctY(y)}"><b>${b.id}</b>${b.pct}%</span>`;
    });
    (data.espaces || []).forEach(e => {
      const [x, y, w, h] = e.rect;
      html += `<button class="scan__hit scan__hit--espace scan__hit--${e.statut}" data-b="${e.id}" style="left:${pctX(x)};top:${pctY(y)};width:${pctX(w)};height:${pctY(h)}" aria-label="${e.name}, ${e.pct} %"></button>`;
      html += `<span class="scan__zone" data-b="${e.id}" style="left:${pctX(e.label[0])};top:${pctY(e.label[1])}">${e.short}</span>`;
    });
    data.deviations.forEach(d => {
      html += `<button class="scan__dev" data-b="${d.b}" style="left:${pctX(d.x)};top:${pctY(d.y)}" title="${d.label} — ${d.text}" aria-label="${d.label}"><i>${d.id}</i></button>`;
    });
    html += `<span class="scan__zone scan__zone--water" style="left:${pctX(420)};top:${pctY(42)}">La Meuse</span>`;
    layer.innerHTML = html;

    function setSplit(v) {
      v = Math.max(0, Math.min(100, v));
      scan.style.setProperty('--split', v + '%');
      range.value = v;
    }
    range.addEventListener('input', () => setSplit(+range.value));

    let dragging = false;
    const divider = root.querySelector('.scan__divider');
    divider.addEventListener('pointerdown', e => { dragging = true; divider.setPointerCapture(e.pointerId); });
    divider.addEventListener('pointermove', e => {
      if (!dragging) return;
      const rc = scan.getBoundingClientRect();
      setSplit((e.clientX - rc.left) / rc.width * 100);
    });
    divider.addEventListener('pointerup', () => { dragging = false; });

    layer.addEventListener('click', e => {
      const hit = e.target.closest('[data-b]');
      if (hit && opts.onSelect) opts.onSelect(hit.dataset.b);
    });
    layer.addEventListener('pointermove', e => {
      const hit = e.target.closest('.scan__hit');
      if (!hit) { tip.hidden = true; return; }
      const b = data.buildings.concat(data.espaces || []).find(x => x.id === hit.dataset.b);
      const rc = scan.getBoundingClientRect();
      const d = b.pctY != null ? b.pct - b.pctY : 0;
      const st = { ecart: '<em class="bad">écart</em>', conforme: '<em>conforme</em>', attente: '<em class="flat">pas commencé</em>' }[b.statut];
      tip.innerHTML = `<b>${b.name}</b><span>${b.pct} % · prévu ${b.prevu} % ${d > 0 ? `· +${d} pts` : ''}</span><span>${st}</span>`;
      tip.style.left = (e.clientX - rc.left) + 'px';
      tip.style.top = (e.clientY - rc.top) + 'px';
      tip.hidden = false;
    });
    layer.addEventListener('pointerleave', () => { tip.hidden = true; });

    function select(id) {
      layer.querySelectorAll('.scan__hit, .scan__label, .scan__zone').forEach(el => el.classList.toggle('is-sel', el.dataset.b === id));
    }

    function render() {
      const w = scan.clientWidth;
      if (!w) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      [cvY, cvT].forEach(cv => { cv.width = Math.round(w * dpr); cv.height = Math.round(w * H / W * dpr); });
      draw(cvY, data, 'yesterday');
      draw(cvT, data, 'today');
    }
    let lastW = 0;
    const ro = new ResizeObserver(() => {
      if (Math.abs(scan.clientWidth - lastW) < 4) return;
      lastW = scan.clientWidth;
      render();
    });
    ro.observe(scan);
    if (opts.selected) select(opts.selected);
    return { select, setSplit, destroy: () => ro.disconnect() };
  }

  window.Scan = { create, progressColor };
})();
