/* =========================================================
   Pictogrammes — 6 engagements durables + icônes d'interface
   Tous en trait (stroke = currentColor), 24×24
   ========================================================= */
(function () {
  const wrap = (body, cls) =>
    `<svg class="ico ${cls || ''}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;

  const paths = {
    // --- Engagements ---
    energie: '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6"/><path d="M12.6 9.6 11 12.3h2l-1.6 2.6"/>',
    ressources: '<rect x="3" y="13" width="8" height="4.5" rx=".8"/><rect x="13" y="13" width="8" height="4.5" rx=".8"/><rect x="8" y="7.5" width="8" height="4.5" rx=".8"/><path d="M4.5 9.5a5 5 0 0 1 2.2-3.4M19.5 9.5a5 5 0 0 0-2.2-3.4"/><path d="M5.6 4.6l1.1 1.5-1.8.4"/>',
    eau: '<path d="M12 3.2c3.3 4 5.7 7.2 5.7 10.2a5.7 5.7 0 0 1-11.4 0c0-3 2.4-6.2 5.7-10.2Z"/><path d="M9 14.2a3 3 0 0 0 3 3"/>',
    nature: '<path d="M12 21v-7"/><path d="M12 14c-4.5 0-7-2.8-7-7.5 4.6 0 7 2.6 7 7.5Z"/><path d="M12 14c0-4.4 2.6-7.4 7-7.4 0 4.5-2.5 7.4-7 7.4Z"/><path d="M7 21h10"/>',
    sante: '<path d="M12 20s-7.5-4.4-7.5-10A4.3 4.3 0 0 1 12 7.4 4.3 4.3 0 0 1 19.5 10c0 5.6-7.5 10-7.5 10Z"/><path d="M8.2 12.2h2.2l1-2 1.6 4 1-2h1.8"/>',
    mobilite: '<circle cx="6" cy="16" r="3.6"/><circle cx="18" cy="16" r="3.6"/><path d="M6 16l3.4-6.5h6.3L18 16M9.4 9.5 8.5 7.2H7M12 16l3.7-6.5M13.6 7.2h2.6"/>',
    // --- Interface ---
    home: '<path d="M3.5 11 12 4l8.5 7"/><path d="M6 9.5V20h12V9.5"/>',
    bell: '<path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15Z"/><path d="M10 20.5a2.2 2.2 0 0 0 4 0"/>',
    chart: '<path d="M4 20V4"/><path d="M4 20h16"/><rect x="7" y="11" width="3" height="6" rx=".6"/><rect x="12" y="7" width="3" height="10" rx=".6"/><rect x="17" y="13" width="3" height="4" rx=".6"/>',
    tasks: '<rect x="4" y="4" width="16" height="16" rx="2.5"/><path d="m7.5 9 1.6 1.6L12 7.8M7.5 15l1.6 1.6L12 13.8M14 9.4h3M14 15.4h3"/>',
    chat: '<path d="M4 5.5h16v10.5H9.5L5.5 19.5V16H4Z"/><path d="M8 10h8M8 13h5"/>',
    passport: '<rect x="5" y="3" width="14" height="18" rx="2"/><circle cx="12" cy="10" r="3.2"/><path d="M8.5 16.5h7"/>',
    drone: '<rect x="9" y="10" width="6" height="4" rx="1.2"/><path d="M9 11 5.5 7.5M15 11l3.5-3.5M9 13l-3.5 3.5M15 13l3.5 3.5"/><path d="M2.5 7.5h6M15.5 7.5h6M2.5 16.5h6M15.5 16.5h6"/>',
    check: '<path d="m5 12.5 4.3 4.3L19 7.2"/>',
    flag: '<path d="M5.5 21V4"/><path d="M5.5 4.5h11l-2.2 3.8 2.2 3.8h-11"/>',
    camera: '<path d="M4 8h3.2l1.6-2.5h6.4L16.8 8H20v11H4Z"/><circle cx="12" cy="13.2" r="3.4"/>',
    mic: '<rect x="9" y="3.5" width="6" height="11" rx="3"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3"/>',
    send: '<path d="M4 12 20 4.5 16.5 20l-4-6.2Z"/><path d="m12.5 13.8 7.5-9.3"/>',
    doc: '<path d="M6 3h8.5L19 7.5V21H6Z"/><path d="M14 3v5h5M9 12.5h7M9 16h7"/>',
    photo: '<rect x="3.5" y="5" width="17" height="14" rx="2"/><circle cx="9" cy="10" r="1.8"/><path d="m4 17 5-4.5 4 3.5 2.5-2 4.5 3.5"/>',
    cert: '<circle cx="12" cy="9.5" r="5.5"/><path d="m9.8 9.6 1.6 1.6 3-3.1M8.8 14.2 7.5 21l4.5-2.4 4.5 2.4-1.3-6.8"/>',
    download: '<path d="M12 4v11M7.5 10.8 12 15.3l4.5-4.5M5 19.5h14"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M5.6 18.4 7 17M17 7l1.4-1.4"/>',
    cloud: '<path d="M7 18.5a4 4 0 0 1-.6-8 5.6 5.6 0 0 1 10.8-1.3A4.7 4.7 0 0 1 17 18.5Z"/>',
    wind: '<path d="M3 9h11.5a2.5 2.5 0 1 0-2.4-3.2M3 13h15.5a2.5 2.5 0 1 1-2.4 3.2M3 17h7"/>',
    clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
    pin: '<path d="M12 21s6.5-6.2 6.5-11.2a6.5 6.5 0 0 0-13 0C5.5 14.8 12 21 12 21Z"/><circle cx="12" cy="9.8" r="2.3"/>',
    user: '<circle cx="12" cy="8.5" r="3.8"/><path d="M4.5 20.5c1-4 4-5.8 7.5-5.8s6.5 1.8 7.5 5.8"/>',
    arrow: '<path d="M5 12h14M13.5 6.5 19 12l-5.5 5.5"/>',
    close: '<path d="M6 6l12 12M18 6 6 18"/>',
    phone: '<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M10.5 18.5h3"/>',
    desktop: '<rect x="3" y="4" width="18" height="12" rx="1.8"/><path d="M9 20h6M12 16v4"/>',
    alert: '<path d="M12 3.5 21.5 20h-19Z"/><path d="M12 10v4.5"/><circle cx="12" cy="17.2" r=".6" fill="currentColor"/>',
    layers: '<path d="m12 4 9 4.8-9 4.8-9-4.8Z"/><path d="m3 13.2 9 4.8 9-4.8"/>',
    lock: '<rect x="5" y="10.5" width="14" height="10" rx="2"/><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"/>',
    sparkle: '<path d="M12 3.5l1.8 5 5 1.8-5 1.8-1.8 5-1.8-5-5-1.8 5-1.8Z"/><path d="M19 15.5l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8Z"/>',
    filter: '<path d="M4 5h16l-6.2 7.4V19l-3.6-1.8v-4.8Z"/>',
    eye: '<path d="M2.5 12S6 5.8 12 5.8 21.5 12 21.5 12 18 18.2 12 18.2 2.5 12 2.5 12Z"/><circle cx="12" cy="12" r="3"/>'
  };

  function icon(name, cls) {
    return wrap(paths[name] || paths.sparkle, cls);
  }

  window.Icons = { icon };
})();
