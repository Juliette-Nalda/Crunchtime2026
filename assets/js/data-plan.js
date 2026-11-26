/* =========================================================
   GÉNIE — plan d'architecte et stocks des matériaux
   (données FICTIVES, cohérentes avec le scénario du 13/09/2027)
   ========================================================= */
(function (D) {

  // ------------------------------------------------------------------
  // Plan d'architecte : fiche par bâtiment
  // Échelle du plan masse : 1 unité = 0,38 m (site ≈ 380 × 236 m ≈ 9 ha)
  // ------------------------------------------------------------------
  const P = (code, titre, ind, date) => ({ code, titre, ind, date });
  const sheets = {
    A: { sbhs: 6200, logements: '49 lofts', origine: 'conserve', facade: 'Briques de la caserne, nettoyées et complétées par 1 600 m² de briques de réemploi', toiture: 'Toiture à versants, zinc, isolation par l’intérieur', note: 'Double hauteur sous charpente ; menuiseries dans les baies militaires d’origine.',
      plans: [P('PM-A-100', 'Plan masse du bâtiment', 'D', '12/05/2027'), P('PL-A-101', 'Plan du rez-de-chaussée', 'F', '02/07/2027'), P('FA-A-301', 'Façades sud et ouest (calepinage réemploi)', 'C', '18/03/2027'), P('CP-A-401', 'Coupe transversale', 'B', '18/03/2027')] },
    B: { sbhs: 5100, logements: '111 unités de co-living', origine: 'conserve', facade: 'Briques d’origine nettoyées ; nids d’hirondelles conservés sous la corniche', toiture: 'Charpente d’origine conservée, tuiles de réemploi', note: 'Espaces partagés (380 m²) au rez-de-chaussée, local vélos de 96 places.',
      plans: [P('PL-B-101', 'Plan du rez-de-chaussée', 'E', '21/06/2027'), P('PL-B-102', 'Plan des étages courants', 'D', '21/06/2027'), P('FA-B-301', 'Façades et protection des nids', 'B', '04/02/2027')] },
    C: { sbhs: 10400, logements: '96 appartements', origine: 'neuf', facade: 'Socle en briques de réemploi, étages en bardage bois et béton bas carbone', toiture: 'Toiture plate végétalisée + panneaux photovoltaïques', note: 'Aile C1 en R+4, aile C2 en R+7 : l’« immeuble signal » du quartier.',
      plans: [P('PL-C-101', 'Plan du rez-de-chaussée', 'G', '30/06/2027'), P('PL-C-105', 'Plan du R+5 (aile C2)', 'E', '30/06/2027'), P('FA-C-301', 'Façades nord et est', 'D', '15/04/2027'), P('CP-C-401', 'Coupe sur l’aile C2', 'C', '15/04/2027')] },
    D: { sbhs: 7200, logements: '74 appartements', origine: 'neuf', facade: 'Briques de réemploi et enduit à la chaux', toiture: 'Toiture plate végétalisée, citerne de 120 m³ au pied du bâtiment', note: 'Logements traversants ; jardins collectifs au sud.',
      plans: [P('PL-D-101', 'Plan du rez-de-chaussée', 'D', '09/06/2027'), P('FA-D-301', 'Façades', 'B', '09/06/2027')] },
    E: { sbhs: 8200, logements: '88 appartements dont 14 PMR', origine: 'neuf', facade: 'Socle en briques de réemploi, bardage bois en étage', toiture: 'Toiture plate végétalisée + photovoltaïque', note: 'Gradins de R+3 à R+6 ; 14 logements PMR au rez-de-chaussée et au R+1.',
      plans: [P('PL-E-101', 'Plan du rez-de-chaussée (PMR)', 'C', '27/05/2027'), P('CP-E-401', 'Coupe sur les gradins', 'B', '27/05/2027')] },
    F: { sbhs: 2950, logements: '19 maisons unifamiliales', origine: 'neuf', facade: 'Briques de réemploi, menuiseries bois', toiture: 'Toitures à deux versants, tuiles', note: 'Jardins privatifs de 80 à 120 m² ; local vélos commun (92 places prévues, 80 aux plans EXE).',
      plans: [P('PL-F-101', 'Plan type des maisons', 'D', '10/09/2027'), P('PM-F-100', 'Plan d’implantation rue Villana', 'C', '10/09/2027')] },
    G: { sbhs: 3600, logements: 'Services, Horeca, base nautique', origine: 'neuf', facade: 'Bois et verre, ouverte sur la Meuse', toiture: 'Toiture-terrasse accessible', note: 'Aire de livraison partagée avec la base nautique.',
      plans: [P('PL-G-101', 'Plan du rez-de-chaussée (esquisse)', 'A', '14/01/2027')] },
    H: { sbhs: 6800, logements: '57 appartements exclusifs', origine: 'neuf', facade: 'Brique claire et loggias vitrées face à la Meuse', toiture: 'Toiture plate végétalisée', note: 'Zone inondable : rez-de-chaussée surélevé de 1,20 m (cote de sécurité).',
      plans: [P('PL-H-101', 'Plan du rez-de-chaussée surélevé', 'C', '22/04/2027'), P('CP-H-401', 'Coupe sur la cote d’inondation', 'B', '22/04/2027')] }
  };
  D.buildings.forEach(b => { b.plan = sheets[b.id]; });

  D.plan = {
    scale: 0.38,             // mètres par unité du plan
    ref: 'Plan masse PM-00-001 · indice F · 02/07/2027',
    auteur: 'Atelier d’architecture (fictif)',
    // arbres conservés (positions de principe) et plantations futures
    trees: [[262, 292], [298, 300], [334, 296], [370, 304], [410, 296], [446, 302], [488, 298], [526, 306], [262, 362], [300, 356], [318, 352], [352, 364], [392, 358], [430, 366], [470, 360], [510, 364], [548, 356], [214, 320], [214, 360], [214, 400], [214, 440], [214, 480], [214, 520], [660, 556], [700, 560], [740, 552], [780, 562], [820, 556], [860, 560], [900, 552], [940, 560], [838, 250], [838, 290], [838, 330], [838, 370]],
    planted: [[620, 300], [700, 300], [600, 400], [452, 540], [300, 540], [120, 545], [40, 290], [40, 330], [980, 300], [980, 360]]
  };

  // ------------------------------------------------------------------
  // Stocks des matériaux (au vendredi 10/09/2027)
  // ------------------------------------------------------------------
  D.stocks = {
    updated: 'vendredi 10/09/2027',
    aires: [
      { id: 'S1', nom: 'Aire 1 — tri des briques (nord)', occ: 85, contenu: 'Briques de réemploi triées (palettes)', ok: true },
      { id: 'S2', nom: 'Aire 2 — tri des briques (lofts)', occ: 70, contenu: 'Briques de réemploi, lot RE-04', ok: true },
      { id: 'S3', nom: 'Aire 3 — Grand Jardin (provisoire)', occ: 40, contenu: 'Palettes d’isolant et de blocs', ok: false, alerte: 'À 3 m de l’arbre n°47 : zone protégée de 5 m. À déplacer aujourd’hui (écart n°1).' },
      { id: 'S4', nom: 'Base vie — Place Minérale', occ: 60, contenu: 'Petit matériel, menuiseries, PAC', ok: true }
    ],
    items: [
      { k: 'briques', nom: 'Briques de réemploi', eng: 'ressources', unit: 'm²', stock: 770, besoin: 1220, lieu: 'Aires 1 et 2', livraison: 'Aucune : 450 m² à trouver', statut: 'critique',
        note: '380 m² déjà reposés sur 1 600 m² promis. Le stock trié couvre 63 % du besoin restant : il manque 450 m². Ce stock est réservé aux lofts et ne doit servir à aucun autre lot.' },
      { k: 'isolant', nom: 'Isolant fibre de bois', eng: 'sante', unit: 'm²', stock: 1200, besoin: 9800, lieu: 'Aire 3 (à déplacer)', livraison: '20/09 · 2 400 m²', statut: 'attention',
        note: 'Palettes stockées dans l’aire provisoire du Grand Jardin : à déplacer vers l’aire 4, à l’abri de la pluie de mercredi.' },
      { k: 'pac', nom: 'Pompes à chaleur', eng: 'energie', unit: 'unités', stock: 2, besoin: 6, lieu: 'Base vie (abri)', livraison: '04/10 · 2 unités', statut: 'ok',
        note: 'Livraisons calées sur l’avancement des locaux techniques.' },
      { k: 'citernes', nom: 'Citernes d’eau de pluie', eng: 'eau', unit: 'citernes', stock: 0, besoin: 3, lieu: '—', livraison: 'Commande groupée à passer', statut: 'attention',
        note: '2 citernes sur 5 posées. Grouper la commande des 3 restantes sécurise les 650 m³ promis (−6 % négocié).' },
      { k: 'arbres', nom: 'Arbres tiges indigènes', eng: 'nature', unit: 'arbres', stock: 0, besoin: 373, lieu: 'Pépinière (sous contrat)', livraison: 'Automne 2028 · 120 pré-réservés', statut: 'attention',
        note: 'Pas de stock sur site : les arbres restent en pépinière jusqu’à la plantation. 120 sont pré-réservés, 253 restent à sécuriser.' },
      { k: 'chassis', nom: 'Châssis bois-alu', eng: 'energie', unit: 'm²', stock: 0, besoin: 1860, lieu: '—', livraison: 'Commande avant le 30/09', statut: 'attention',
        note: 'Fabrication sur mesure : 10 semaines de délai après la commande.' },
      { k: 'beton', nom: 'Béton bas carbone', eng: 'energie', unit: 'm³', stock: null, besoin: 6400, lieu: 'Livré à la demande', livraison: 'Mardi 14/09, 7 h · 85 m³', statut: 'ok',
        note: 'Pas de stock : livraison par toupie pour chaque coulage. Créneau de mardi 7 h réservé (dalle Villana).' },
      { k: 'pv', nom: 'Panneaux photovoltaïques', eng: 'energie', unit: 'kWc', stock: 0, besoin: 620, lieu: '—', livraison: 'Phase 3 (2028)', statut: 'ok',
        note: 'Commande prévue en phase 3, au meilleur prix (−12 % en un an).' }
    ]
  };
  D.stocks.items.forEach(i => { i.couv = i.stock == null ? null : Math.min(100, Math.round(i.stock / i.besoin * 100)); });
})(window.GENIE_DATA);

// ------------------------------------------------------------------
// Planning EXE par bâtiment et par lot (diagramme de Gantt)
// Mois comptés depuis janvier 2026 (0 = janv. 2026). Aujourd'hui = 13/09/2027.
// Chaque bâtiment suit le même enchaînement de lots, étiré par un
// coefficient (k) selon sa taille.
// ------------------------------------------------------------------
(function (D) {
  const TEMPLATE = { go: [0, 10], toit: [8, 13], menext: [10, 16], tech: [11, 20], fin: [15, 23], abords: [20, 25] };
  const START = { A: [10, 1], B: [12.5, 1], C: [6, 1.5], D: [11, 1.3], E: [17, 1.3], F: [13, 1], G: [26, 1], H: [19, 1.6] };
  const MOIS = ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'];
  D.planning = {
    months: 60,          // janvier 2026 → décembre 2030
    first: 2026,
    today: 20 + 12 / 30, // 13 septembre 2027
    label: m => MOIS[Math.floor(m) % 12] + ' ' + (2026 + Math.floor(Math.floor(m) / 12))
  };
  D.buildings.forEach(b => {
    const [s, k] = START[b.id];
    b.sched = {};
    Object.keys(TEMPLATE).forEach(l => {
      const [a, z] = TEMPLATE[l];
      b.sched[l] = { start: Math.round((s + a * k) * 2) / 2, end: Math.round((s + z * k) * 2) / 2 };
    });
    const all = Object.values(b.sched);
    b.span = { start: Math.min(...all.map(x => x.start)), end: Math.max(...all.map(x => x.end)) };
  });
})(window.GENIE_DATA);
