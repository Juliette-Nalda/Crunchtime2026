/* =========================================================
   « Photos drone » illustratives (SVG procédural)
   Recadrages fictifs du scan de 7h00, avec annotation de l'IA
   ========================================================= */
(function () {
  let n = 0;
  function noise(id, base, op) {
    return `<filter id="${id}"><feTurbulence type="fractalNoise" baseFrequency="${base}" numOctaves="3" seed="${n}"/><feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 ${op} 0"/><feComposite in2="SourceGraphic" operator="in"/></filter>`;
  }
  function frame(inner, bg, box, label) {
    const id = 'ph' + (++n);
    const [bx, by, bw, bh] = box || [0, 0, 0, 0];
    return `<svg viewBox="0 0 200 160" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>${noise(id + 'n', .9, .35)}
        <radialGradient id="${id}v" cx=".5" cy=".5" r=".75"><stop offset=".6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".45"/></radialGradient>
      </defs>
      <rect width="200" height="160" fill="${bg}"/>
      ${inner}
      <rect width="200" height="160" fill="#fff" filter="url(#${id}n)" opacity=".55"/>
      <rect width="200" height="160" fill="url(#${id}v)"/>
      ${box ? `<rect x="${bx}" y="${by}" width="${bw}" height="${bh}" fill="rgba(194,96,74,.12)" stroke="#E2765C" stroke-width="2" stroke-dasharray="5 3" rx="2"/>
      <rect x="${bx}" y="${by - 14}" width="${label.length * 5.2 + 10}" height="13" fill="#C2604A" rx="2"/>
      <text x="${bx + 5}" y="${by - 4.5}" font-family="DM Sans, sans-serif" font-size="8.5" font-weight="700" fill="#fff">${label}</text>` : ''}
      <g stroke="#fff" stroke-opacity=".55" stroke-width="1" fill="none"><path d="M8 18V8h10M182 8h10v10M192 142v10h-10M18 152H8v-10"/></g>
    </svg>`;
  }

  const kinds = {
    slab: () => {
      let g = '';
      for (let x = 10; x < 200; x += 12) g += `<line x1="${x}" y1="0" x2="${x - 6}" y2="160" stroke="#6b5f55" stroke-width="1.2" opacity=".8"/>`;
      for (let y = 6; y < 160; y += 12) g += `<line x1="0" y1="${y}" x2="200" y2="${y + 4}" stroke="#6b5f55" stroke-width="1.2" opacity=".8"/>`;
      return frame(`<rect x="0" y="0" width="200" height="160" fill="#9b968e"/>
        <rect x="0" y="0" width="92" height="160" fill="#b8b3aa"/>${g}
        <rect x="110" y="56" width="24" height="18" fill="#2d2a27"/><rect x="122" y="62" width="24" height="18" fill="none" stroke="#9DB59A" stroke-width="1.5" stroke-dasharray="3 2"/>
        <rect x="40" y="96" width="30" height="8" fill="#d9a33c"/>`, '#9b968e', [102, 48, 52, 40], 'ÉCART 12 cm');
    },
    facade: () => {
      let b = '';
      for (let row = 0; row < 18; row++) {
        const off = row % 2 ? 0 : 9;
        for (let x = -18 + off; x < 200; x += 18) {
          const c = ['#a4503a', '#8f4431', '#b5654a', '#9a5a44', '#7e3c2b'][(row * 7 + x) % 5 < 0 ? 0 : (row * 7 + Math.abs(x)) % 5];
          b += `<rect x="${x}" y="${row * 9}" width="16.5" height="7.5" fill="${c}"/>`;
        }
      }
      return frame(`<rect width="200" height="160" fill="#cfc6b6"/>${b}<rect x="0" y="120" width="200" height="40" fill="#8a8580" opacity=".85"/><rect x="128" y="0" width="5" height="120" fill="#555"/>`, '#cfc6b6', [26, 40, 70, 46], 'CALEPINAGE');
    },
    nest: () => frame(`<rect width="200" height="160" fill="#d8cfbf"/>
        <rect x="0" y="0" width="200" height="60" fill="#b9644b"/>
        ${[30, 58, 90, 118].map(x => `<path d="M${x} 60 q8 10 16 0" fill="#7a5a3d"/>`).join('')}
        <rect x="0" y="60" width="200" height="4" fill="#8e8e88"/>
        <g stroke="#e3b23c" stroke-width="2.4">${[20, 40, 60, 80, 100].map(x => `<line x1="${x}" y1="96" x2="${x}" y2="130"/>`).join('')}<line x1="14" y1="104" x2="106" y2="104"/></g>
        <g stroke="#e3b23c" stroke-width="2.4" opacity=".4" stroke-dasharray="4 3"><line x1="104" y1="80" x2="190" y2="80"/></g>
        <rect x="140" y="110" width="50" height="10" fill="#d4a020"/>`, '#d8cfbf', [10, 72, 184, 64], 'PÉRIMÈTRE DÉPLACÉ'),
    waste: () => frame(`<rect width="200" height="160" fill="#8d877d"/>
        <rect x="18" y="30" width="76" height="98" rx="3" fill="#3f6a7a"/><rect x="104" y="30" width="76" height="98" rx="3" fill="#3f6a7a"/>
        ${Array.from({ length: 26 }, (_, i) => `<rect x="${24 + (i * 37) % 64}" y="${36 + (i * 23) % 84}" width="${8 + i % 9}" height="3" fill="${i % 3 ? '#b58b5b' : '#c0c4c8'}" transform="rotate(${(i * 41) % 90} ${30 + (i * 37) % 64} ${40 + (i * 23) % 84})"/>`).join('')}
        ${Array.from({ length: 18 }, (_, i) => `<rect x="${110 + (i * 29) % 64}" y="${36 + (i * 31) % 84}" width="${7 + i % 7}" height="3" fill="#b58b5b" transform="rotate(${(i * 53) % 90} ${112 + (i * 29) % 64} ${40 + (i * 31) % 84})"/>`).join('')}`, '#8d877d', [14, 26, 84, 106], 'BOIS + MÉTAL'),
    tank: () => frame(`<rect width="200" height="160" fill="#7c6a55"/>
        <ellipse cx="100" cy="82" rx="78" ry="52" fill="#5c4d3e"/>
        <rect x="34" y="52" width="132" height="60" rx="28" fill="#2f3a40"/>
        ${[60, 85, 110, 135].map(x => `<line x1="${x}" y1="52" x2="${x}" y2="112" stroke="#46545b" stroke-width="3"/>`).join('')}
        <circle cx="100" cy="82" r="9" fill="#1f272b" stroke="#9DB59A" stroke-width="2"/>
        <rect x="160" y="80" width="40" height="5" fill="#8a8f93"/>`, '#7c6a55', [28, 44, 144, 76], 'CITERNE 120 m³'),
    roof: () => {
      let s = '';
      for (let x = 0; x < 200; x += 10) s += `<line x1="${x}" y1="0" x2="${x}" y2="160" stroke="#24292a" stroke-width="1"/>`;
      return frame(`<rect width="200" height="160" fill="#383e40"/>${s}
        <rect x="20" y="24" width="30" height="22" fill="#7e868a"/><rect x="140" y="100" width="40" height="30" fill="#7e868a"/>
        <rect x="70" y="60" width="60" height="38" fill="#2a3a4a" stroke="#9db" stroke-width="1"/>
        ${[78, 92, 106, 120].map(x => `<line x1="${x}" y1="60" x2="${x}" y2="98" stroke="#9bb" stroke-width=".8"/>`).join('')}`, '#383e40', null);
    },
    window: () => frame(`<rect width="200" height="160" fill="#c8c1b4"/>
        <rect x="30" y="20" width="60" height="100" fill="#3b4b52"/><rect x="110" y="20" width="60" height="100" fill="#3b4b52"/>
        <rect x="30" y="20" width="60" height="100" fill="none" stroke="#8b6a45" stroke-width="6"/><rect x="110" y="20" width="60" height="100" fill="none" stroke="#9a9fa3" stroke-width="6"/>
        <line x1="60" y1="20" x2="60" y2="120" stroke="#8b6a45" stroke-width="4"/><line x1="140" y1="20" x2="140" y2="120" stroke="#9a9fa3" stroke-width="4"/>
        <text x="60" y="140" text-anchor="middle" font-family="DM Sans" font-size="10" font-weight="700" fill="#4a3a2a">BOIS-ALU</text>
        <text x="140" y="140" text-anchor="middle" font-family="DM Sans" font-size="10" font-weight="700" fill="#555">PVC</text>`, '#c8c1b4', null),
    interior: () => frame(`<rect width="200" height="160" fill="#e6dfd2"/>
        <polygon points="0,110 200,96 200,160 0,160" fill="#cbb79a"/>
        <rect x="120" y="30" width="56" height="70" fill="#f2efe9" stroke="#b8ae9e"/>
        <rect x="20" y="70" width="70" height="34" rx="6" fill="#fbfaf7" stroke="#b8ae9e"/>
        <circle cx="148" cy="64" r="10" fill="#9DB59A" opacity=".6"/>`, '#e6dfd2', null),
    trees: () => frame(`<rect width="200" height="160" fill="#7d8a5a"/>
        ${[[40, 40, 26], [110, 34, 30], [170, 70, 22], [60, 110, 28], [140, 124, 24], [96, 84, 16]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#3f6b3a"/><circle cx="${x - r / 3}" cy="${y - r / 3}" r="${r / 1.8}" fill="#5b8a4c"/>`).join('')}
        <path d="M0 150 Q100 120 200 140" stroke="#cdbb92" stroke-width="10" fill="none"/>`, '#7d8a5a', null),
    bikes: () => frame(`<rect width="200" height="160" fill="#a9a49a"/>
        ${[30, 62, 94, 126, 158].map(x => `<g stroke="#2d3a33" stroke-width="2.4" fill="none"><circle cx="${x}" cy="60" r="10"/><circle cx="${x}" cy="100" r="10"/><line x1="${x}" y1="60" x2="${x}" y2="100"/></g>`).join('')}
        <rect x="0" y="128" width="200" height="32" fill="#8b8579"/>`, '#a9a49a', null)
  };

  window.DronePhoto = { svg: kind => (kinds[kind] || kinds.slab)() };
})();
