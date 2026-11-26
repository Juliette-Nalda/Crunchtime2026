/* =========================================================
   GÉNIE — mascotte vectorielle (bélier/bouc stylisé)
   Expressions : neutre | content | concentre | alerte
   Usage : Mascot.svg('content', { full: true, size: 220 })
   ========================================================= */
(function () {
  const C = {
    fur: '#EFE6D6',
    furShade: '#E2D3BC',
    beard: '#E7DBC5',
    horn: '#3A3633',
    hornRidge: '#141312',
    hornDark: '#121110',
    ear: '#E8B9A0',
    helmet: '#C8260F',
    helmetLight: '#F0442A',
    sage: '#FF8A70',
    brick: '#2A2A28',
    brickDark: '#111110',
    ink: '#1E241F',
    iris: '#D4A84B',
    white: '#FBF7EF',
    blush: '#E8A48C'
  };

  let uid = 0;

  function horn(id) {
    // spirale enroulée côté gauche ; le côté droit est obtenu par symétrie
    const d = 'M80 78 C 62 48, 26 50, 21 80 C 17 104, 37 122, 55 112 C 68 104, 64 84, 49 86 C 40 88, 39 99, 47 101';
    return `
      <path d="${d}" fill="none" stroke="${C.hornDark}" stroke-width="19" stroke-linecap="round"/>
      <path d="${d}" fill="none" stroke="${C.horn}" stroke-width="15" stroke-linecap="round"/>
      <path d="${d}" fill="none" stroke="${C.hornRidge}" stroke-width="15" stroke-linecap="butt" stroke-dasharray="1.6 6.5" opacity=".55"/>
      <path d="M76 70 C 60 50, 32 54, 27 78" fill="none" stroke="#8C857E" stroke-width="3" stroke-linecap="round" opacity=".8"/>`;
  }

  function eyes(expr) {
    const eye = (cx, cy, dx, scale) => {
      const s = scale || 1;
      return `
        <ellipse cx="${cx}" cy="${cy}" rx="${9 * s}" ry="${7.6 * s}" fill="${C.white}" stroke="${C.ink}" stroke-width="1.4" stroke-opacity=".25"/>
        <circle cx="${cx + dx}" cy="${cy}" r="${(expr === 'alerte' ? 4.6 : 6)}" fill="${C.iris}"/>
        <rect x="${cx + dx - 4.4}" y="${cy - 1.6}" width="8.8" height="3.2" rx="1.6" fill="${C.ink}"/>
        <circle cx="${cx + dx + 2.2}" cy="${cy - 2.6}" r="1.6" fill="#fff"/>`;
    };
    if (expr === 'content') {
      return `
        <path d="M73 114 Q82 104 91 114" fill="none" stroke="${C.ink}" stroke-width="3.6" stroke-linecap="round"/>
        <path d="M109 114 Q118 104 127 114" fill="none" stroke="${C.ink}" stroke-width="3.6" stroke-linecap="round"/>
        <ellipse cx="70" cy="129" rx="7" ry="4" fill="${C.blush}" opacity=".55"/>
        <ellipse cx="130" cy="129" rx="7" ry="4" fill="${C.blush}" opacity=".55"/>
        <path d="M74 99 Q82 95 90 98" fill="none" stroke="#C3AD8C" stroke-width="2.6" stroke-linecap="round"/>
        <path d="M110 98 Q118 95 126 99" fill="none" stroke="#C3AD8C" stroke-width="2.6" stroke-linecap="round"/>`;
    }
    if (expr === 'concentre') {
      return `
        ${eye(82, 113, 2.5)}${eye(118, 113, 2.5)}
        <path d="M71 106 Q82 101 93 107 L93 112 Q82 107 71 111 Z" fill="${C.fur}"/>
        <path d="M107 107 Q118 101 129 106 L129 111 Q118 107 107 112 Z" fill="${C.fur}"/>
        <path d="M71 108 Q82 103 93 109" fill="none" stroke="${C.ink}" stroke-width="2" stroke-linecap="round" opacity=".7"/>
        <path d="M107 109 Q118 103 129 108" fill="none" stroke="${C.ink}" stroke-width="2" stroke-linecap="round" opacity=".7"/>
        <path d="M73 99 L91 102" stroke="#B49C7A" stroke-width="3" stroke-linecap="round"/>
        <path d="M109 102 L127 99" stroke="#B49C7A" stroke-width="3" stroke-linecap="round"/>`;
    }
    if (expr === 'alerte') {
      return `
        ${eye(82, 113, 0, 1.12)}${eye(118, 113, 0, 1.12)}
        <path d="M72 97 Q82 90 92 96" fill="none" stroke="#B49C7A" stroke-width="3" stroke-linecap="round"/>
        <path d="M108 96 Q118 90 128 97" fill="none" stroke="#B49C7A" stroke-width="3" stroke-linecap="round"/>`;
    }
    // neutre
    return `
      ${eye(82, 113, 0)}${eye(118, 113, 0)}
      <path d="M74 100 Q82 96 90 99" fill="none" stroke="#C3AD8C" stroke-width="2.6" stroke-linecap="round"/>
      <path d="M110 99 Q118 96 126 100" fill="none" stroke="#C3AD8C" stroke-width="2.6" stroke-linecap="round"/>`;
  }

  function mouth(expr) {
    switch (expr) {
      case 'content':
        return `<path d="M88 154 Q100 168 112 154 Q100 160 88 154 Z" fill="#6B3A2C" stroke="${C.ink}" stroke-width="2" stroke-linejoin="round"/>`;
      case 'concentre':
        return `<path d="M94 158 Q100 156 107 158" fill="none" stroke="${C.ink}" stroke-width="2.4" stroke-linecap="round"/>`;
      case 'alerte':
        return `<ellipse cx="100" cy="159" rx="4.2" ry="5" fill="#6B3A2C" stroke="${C.ink}" stroke-width="1.8"/>`;
      default:
        return `<path d="M92 156 Q100 162 108 156" fill="none" stroke="${C.ink}" stroke-width="2.4" stroke-linecap="round"/>`;
    }
  }

  function extras(expr) {
    if (expr === 'alerte') {
      return `
        <g class="m-badge" transform="translate(4,-12)">
          <circle cx="164" cy="50" r="15" fill="#E43017" stroke="${C.white}" stroke-width="3.5"/>
          <rect x="161.8" y="40" width="4.4" height="12" rx="2.2" fill="#fff"/>
          <circle cx="164" cy="57.5" r="2.5" fill="#fff"/>
        </g>`;
    }
    if (expr === 'content') {
      return `
        <g class="m-spark" fill="${C.sage}" transform="translate(6,-14)">
          <path d="M163 44 l3 8 8 3 -8 3 -3 8 -3 -8 -8 -3 8 -3 z"/>
          <path d="M150 28 l1.6 4 4 1.6 -4 1.6 -1.6 4 -1.6 -4 -4 -1.6 4 -1.6 z" opacity=".7"/>
        </g>`;
    }
    if (expr === 'concentre') {
      return `
        <g class="m-radar" transform="translate(8,-14)" fill="none" stroke="${C.sage}" stroke-width="3" stroke-linecap="round">
          <path d="M156 52 a10 10 0 0 1 10 -10" />
          <path d="M152 48 a18 18 0 0 1 18 -18" opacity=".7"/>
          <path d="M148 44 a26 26 0 0 1 26 -26" opacity=".4"/>
        </g>`;
    }
    return '';
  }

  function svg(expr, opts) {
    expr = expr || 'neutre';
    opts = opts || {};
    const id = 'gm' + (++uid);
    const full = !!opts.full;
    const vb = full ? '0 10 200 222' : '4 14 192 192';
    const size = opts.size ? `width="${opts.size}" height="${opts.size}"` : '';
    const label = { neutre: 'neutre', content: 'content', concentre: 'concentré', alerte: 'en alerte' }[expr] || expr;
    return `
<svg class="mascot mascot--${expr}" viewBox="${vb}" ${size} role="img" aria-label="Génie, la mascotte, ${label}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="${id}-helm" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${C.helmetLight}"/>
      <stop offset="1" stop-color="${C.helmet}"/>
    </linearGradient>
  </defs>
  ${opts.bg ? `<radialGradient id="${id}-bg" cx="35%" cy="28%" r="80%"><stop offset="0" stop-color="#FF7A5C"/><stop offset=".55" stop-color="#E43017"/><stop offset="1" stop-color="#9E1F0B"/></radialGradient><circle cx="100" cy="110" r="96" fill="url(#${id}-bg)"/>` : ''}
  ${full ? `<path d="M44 232 C 48 200 70 186 100 186 C 130 186 152 200 156 232 Z" fill="${C.furShade}"/>
            <path d="M70 232 C 74 210 86 200 100 200 C 114 200 126 210 130 232 Z" fill="${C.fur}"/>` : ''}
  <!-- cornes -->
  <g>${horn(id)}</g>
  <g transform="translate(200,0) scale(-1,1)">${horn(id)}</g>
  <!-- oreilles -->
  <g>
    <ellipse cx="46" cy="128" rx="16" ry="7" transform="rotate(-22 46 128)" fill="${C.fur}" stroke="${C.furShade}" stroke-width="1.5"/>
    <ellipse cx="48" cy="127.5" rx="9" ry="3.4" transform="rotate(-22 48 127.5)" fill="${C.ear}"/>
    <ellipse cx="154" cy="128" rx="16" ry="7" transform="rotate(22 154 128)" fill="${C.fur}" stroke="${C.furShade}" stroke-width="1.5"/>
    <ellipse cx="152" cy="127.5" rx="9" ry="3.4" transform="rotate(22 152 127.5)" fill="${C.ear}"/>
  </g>
  <!-- tête -->
  <path d="M100 66 C 128 66 144 84 143 108 C 142 130 132 146 122 158 C 116 166 108 171 100 171 C 92 171 84 166 78 158 C 68 146 58 130 57 108 C 56 84 72 66 100 66 Z" fill="${C.fur}"/>
  <path d="M66 140 C 74 156 86 168 100 171 C 92 171 84 166 78 158 C 72 151 68 146 66 140 Z" fill="${C.furShade}" opacity=".6"/>
  <ellipse cx="100" cy="150" rx="25" ry="18.5" fill="${C.furShade}"/>
  <ellipse cx="91.5" cy="146" rx="3.3" ry="2.3" transform="rotate(-18 91.5 146)" fill="#5A4634"/>
  <ellipse cx="108.5" cy="146" rx="3.3" ry="2.3" transform="rotate(18 108.5 146)" fill="#5A4634"/>
  ${mouth(expr)}
  ${eyes(expr)}
  <!-- casque de chantier -->
  <path d="M64 84 C 64 54 82 40 100 40 C 118 40 136 54 136 84 Z" fill="url(#${id}-helm)"/>
  <rect x="96" y="40.5" width="8" height="42" rx="3" fill="${C.helmetLight}"/>
  <path d="M72 70 C 74 56 84 47 95 45" fill="none" stroke="#fff" stroke-opacity=".22" stroke-width="4" stroke-linecap="round"/>
  <rect x="56" y="80" width="88" height="10" rx="5" fill="${C.helmetLight}"/>
  <rect x="56" y="86" width="88" height="4" rx="2" fill="${C.helmet}" opacity=".6"/>
  <circle cx="124" cy="58" r="6.5" fill="#fff" opacity=".92"/><text x="124" y="61.6" text-anchor="middle" font-family="Space Grotesk, sans-serif" font-size="9.5" font-weight="700" fill="#C8260F">G</text>
  
  <!-- écharpe -->
  <path d="M66 168 C 80 184 120 184 134 168 L 139 181 C 121 198 79 198 61 181 Z" fill="${C.brick}"/>
  <path d="M70 176 C 84 188 116 188 130 176" fill="none" stroke="${C.brickDark}" stroke-width="2" opacity=".55"/>
  <path d="M117 186 L 110 216 L 125 218 L 130 189 Z" fill="${C.brick}"/>
  <path d="M110 216 l1 5 M114 216.6 l.8 5 M118 217.2 l.8 5 M122 217.8 l.6 5" stroke="${C.brickDark}" stroke-width="1.6" stroke-linecap="round"/>
  <circle cx="124" cy="186" r="8" fill="${C.brickDark}"/>
  <circle cx="124" cy="186" r="5.5" fill="${C.brick}"/>
  <!-- barbichette -->
  <path d="M90 168 C 92 182 97 194 100 198 C 103 194 108 182 110 168 C 104 172 96 172 90 168 Z" fill="${C.beard}" stroke="${C.furShade}" stroke-width="1.2"/>
  ${extras(expr)}
</svg>`;
  }

  window.Mascot = { svg };
})();
