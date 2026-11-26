/* =========================================================
   GÉNIE — base de données FICTIVE du projet
   Quartier du Génie, Jambes (Namur) · Thomas & Piron
   Prototype conceptuel : toutes les valeurs sont inventées
   mais cohérentes avec les données publiques du programme.
   ========================================================= */
window.GENIE_DATA = (function () {

  const today = {
    date: 'jeudi 26 novembre 2026',
    dateShort: '26/11/2026',
    yesterdayShort: '25/11/2026',
    scanTime: '07:00',
    analysedAt: '07:18',
    weather: { temp: 6, label: 'Nuageux, éclaircies', wind: 14, rain: 10, flight: 'Conditions de vol OK' }
  };

  const project = {
    name: 'Quartier du Génie',
    place: 'Jambes · Namur',
    surface: '≈ 9 ha',
    history: 'Ancienne caserne du Génie, désaffectée en 2018',
    housing: [
      { n: 445, l: 'équivalents-logements' },
      { n: 315, l: 'appartements neufs' },
      { n: 49, l: 'lofts en bâtiment militaire rénové' },
      { n: 111, l: 'unités de co-living' },
      { n: 19, l: 'maisons unifamiliales' },
      { n: 46, l: 'logements PMR' }
    ],
    figures: [
      { n: '55 000 m²', l: 'surfaces brutes hors sol, R+1 à R+7' },
      { n: '3 600 m²', l: 'services, Horeca et base nautique' },
      { n: '2 400 m²', l: 'Place Minérale' },
      { n: '6 500 m²', l: 'Grand Jardin' },
      { n: '16 000 m²', l: 'promenade « Plage »' }
    ]
  };

  const chain = ['Études', 'Devis & achats', 'Chantier', 'Contrôle SQEO', 'Réception', 'Livraison', 'SAV & usage'];

  const lots = [
    { k: 'go', l: 'Gros œuvre', ab: 'Gros œuvre', simple: 'Structure', w: .35 },
    { k: 'toit', l: 'Toiture & étanchéité', ab: 'Toiture', simple: 'Toiture', w: .10 },
    { k: 'menext', l: 'Menuiseries extérieures', ab: 'Menuis. ext.', simple: 'Fenêtres', w: .12 },
    { k: 'tech', l: 'Techniques (HVAC, élec, sanitaire)', ab: 'Techniques', simple: 'Installations', w: .18 },
    { k: 'fin', l: 'Finitions intérieures', ab: 'Finitions', simple: 'Finitions', w: .17 },
    { k: 'abords', l: 'Abords & plantations', ab: 'Abords', simple: 'Abords', w: .08 }
  ];

  // Géométrie en coordonnées « plan » 1000 × 620 (nord en haut, Meuse au nord)
  const buildings = [
    {
      id: 'A', name: 'Bâtiment A — Lofts', short: 'Lofts', type: '49 lofts · bâtiment militaire rénové', levels: 'R+2', stage: 3,
      rects: [[240, 188, 320, 62]],
      today: { go: 100, toit: 100, menext: 92, tech: 74, fin: 48, abords: 20 },
      yesterday: { go: 100, toit: 100, menext: 92, tech: 72, fin: 45, abords: 20 },
      planning: 0
    },
    {
      id: 'B', name: 'Bâtiment B — Co-living', short: 'Co-living', type: '111 unités de co-living · rénovation', levels: 'R+3', stage: 2,
      rects: [[600, 182, 200, 58], [742, 240, 58, 62]],
      today: { go: 100, toit: 100, menext: 64, tech: 41, fin: 12, abords: 0 },
      yesterday: { go: 100, toit: 100, menext: 60, tech: 40, fin: 11, abords: 0 },
      planning: 1
    },
    {
      id: 'C', name: 'Bâtiment C — Appartements', short: 'Appartements C', type: '96 appartements neufs · ailes C1 (R+4) et C2 (R+7)', levels: 'R+4 / R+7', stage: 2,
      rects: [[56, 300, 150, 70], [56, 370, 76, 150]],
      today: { go: 68, toit: 55, menext: 14, tech: 9, fin: 0, abords: 0 },
      yesterday: { go: 65, toit: 48, menext: 10, tech: 8, fin: 0, abords: 0 },
      planning: -2
    },
    {
      id: 'D', name: 'Bâtiment D — Appartements', short: 'Appartements D', type: '74 appartements neufs', levels: 'R+5', stage: 2,
      rects: [[250, 410, 172, 92]],
      today: { go: 82, toit: 30, menext: 6, tech: 4, fin: 0, abords: 0 },
      yesterday: { go: 81, toit: 26, menext: 5, tech: 4, fin: 0, abords: 0 },
      planning: 0
    },
    {
      id: 'E', name: 'Bâtiment E — Appartements & PMR', short: 'Appartements E', type: '88 appartements dont 14 PMR', levels: 'R+3 à R+6', stage: 2,
      rects: [[462, 410, 180, 110]],
      today: { go: 41, toit: 0, menext: 0, tech: 0, fin: 0, abords: 0 },
      yesterday: { go: 39, toit: 0, menext: 0, tech: 0, fin: 0, abords: 0 },
      planning: 0
    },
    {
      id: 'F', name: 'Îlot F — Maisons', short: 'Maisons', type: '19 maisons unifamiliales', levels: 'R+1', stage: 2,
      rects: [[690, 400, 46, 54], [746, 400, 46, 54], [802, 400, 46, 54], [858, 400, 46, 54], [914, 400, 46, 54],
              [690, 478, 46, 54], [746, 478, 46, 54], [802, 478, 46, 54], [858, 478, 46, 54], [914, 478, 46, 54]],
      today: { go: 24, toit: 0, menext: 0, tech: 0, fin: 0, abords: 0 },
      yesterday: { go: 22, toit: 0, menext: 0, tech: 0, fin: 0, abords: 0 },
      planning: 0
    },
    {
      id: 'G', name: 'Bâtiment G — Services & base nautique', short: 'Services', type: '3 600 m² services, Horeca, base nautique', levels: 'R+1', stage: 1,
      rects: [[846, 136, 116, 80]],
      today: { go: 0, toit: 0, menext: 0, tech: 0, fin: 0, abords: 0 },
      yesterday: { go: 0, toit: 0, menext: 0, tech: 0, fin: 0, abords: 0 },
      planning: 0
    },
    {
      id: 'H', name: 'Bâtiment H — Bord de Meuse', short: 'Bord de Meuse', type: '57 appartements exclusifs', levels: 'R+7', stage: 2,
      rects: [[40, 172, 162, 92]],
      today: { go: 12, toit: 0, menext: 0, tech: 0, fin: 0, abords: 0 },
      yesterday: { go: 11, toit: 0, menext: 0, tech: 0, fin: 0, abords: 0 },
      planning: 0
    }
  ];

  function overall(p) {
    return Math.round(lots.reduce((s, l) => s + p[l.k] * l.w, 0));
  }
  buildings.forEach(b => { b.pct = overall(b.today); b.pctY = overall(b.yesterday); });

  const zones = {
    meuse: [[0, 0], [1000, 0], [1000, 66], [0, 108]],
    plage: [[0, 108], [1000, 66], [1000, 112], [0, 156]],
    jardin: [[240, 272, 330, 112]],
    minerale: [[600, 318, 120, 66]],
    rail: [[0, 584, 1000, 10]]
  };

  const deviations = [
    { id: 1, b: 'C', x: 94, y: 438, label: 'Écart BIM n°1', text: 'Réservation gaine technique R+5 décalée de 12 cm' },
    { id: 2, b: 'C', x: 150, y: 302, label: 'Écart BIM n°2', text: 'Calepinage briques de réemploi non conforme (4 m²)' }
  ];

  const engagements = {
    energie: { n: 1, title: 'Énergie-climat', promise: 'Zéro énergie fossile, PEB A+, impact carbone calculé sur 60 ans.' },
    ressources: { n: 2, title: 'Ressources', promise: 'Bâtiments militaires conservés, 1 600 m² de briques réemployées, traçabilité des déchets.' },
    eau: { n: 3, title: 'Eau', promise: '650 m³ d’eau de pluie récupérée, infiltration sur le site.' },
    nature: { n: 4, title: 'Sol et nature', promise: 'Pleine terre de 28 % à 47,5 %, 89 arbres conservés, 373 plantés, nids d’hirondelles protégés.' },
    sante: { n: 5, title: 'Santé et bien-être', promise: 'Certification WELL Community visée.' },
    mobilite: { n: 6, title: 'Mobilité', promise: '1 067 emplacements vélos, voitures partagées, bornes électriques, 0,85 place de parking par logement.' }
  };

  const kpis = [
    { k: 'briques', eng: 'ressources', l: 'Briques réemployées', v: 1040, max: 1600, unit: 'm²' },
    { k: 'arbres', eng: 'nature', l: 'Arbres conservés et protégés', v: 89, max: 89, unit: '' },
    { k: 'eau', eng: 'eau', l: 'Citernes d’eau de pluie posées', v: 410, max: 650, unit: 'm³' },
    { k: 'dechets', eng: 'ressources', l: 'Déchets de chantier valorisés', v: 94, max: 100, unit: '%' }
  ];

  // ------------------------------------------------------------------
  // Profils
  // ------------------------------------------------------------------
  const groups = [
    { k: 'interne', l: 'Interne Thomas & Piron' },
    { k: 'externe', l: 'Partenaires externes' },
    { k: 'client', l: 'Clients & usagers' }
  ];

  const roles = [
    { k: 'chef', g: 'interne', l: 'Chef de chantier', who: 'Marc Lambert', focus: 'C', suggest: ['ecarts', 'briques', 'eauSemaine', 'planningC'],
      notif: { expr: 'alerte', title: 'Scan drone de 7h00 analysé', body: 'Bâtiment C : gros œuvre 68 % (+3 % depuis hier). 2 écarts détectés par rapport au BIM. 4 tâches pour vous aujourd’hui.', stats: [['68 %', 'Gros œuvre C'], ['2', 'Écarts BIM'], ['4', 'Tâches']] } },
    { k: 'conducteur', g: 'interne', l: 'Conducteur de travaux', who: 'Sofia Benali', focus: 'C', suggest: ['planningC', 'ecarts', 'eauSemaine', 'briques'],
      notif: { expr: 'concentre', title: 'Synthèse du scan de 7h00', body: 'Avancement global du site : 32 % (+1 pt). Bât. C : 2 écarts BIM. Bât. D : citerne prête pour le contrôle d’étanchéité. 6 tâches à arbitrer.', stats: [['32 %', 'Site'], ['-2 j', 'Bât. C2'], ['6', 'Tâches']] } },
    { k: 'be', g: 'interne', l: 'Bureau d’études', who: 'Lucas Martin', focus: 'C', suggest: ['chassis', 'ecarts', 'peb', 'engagements'],
      notif: { expr: 'concentre', title: 'Scan analysé — 1 point technique', body: 'Un écart BIM touche une réservation technique (C2, R+5). La note ACV de la variante de châssis attend votre validation.', stats: [['1', 'Réservation'], ['−31 %', 'CO₂ variante'], ['2', 'Tâches']] } },
    { k: 'acheteur', g: 'interne', l: 'Acheteur', who: 'Nadia Wouters', focus: 'A', suggest: ['briques', 'chassis', 'arbres', 'engagements'],
      notif: { expr: 'neutre', title: 'Réemploi : point stock', body: 'Briques de réemploi : 1 040 m² posés sur 1 600 m². Stock trié restant estimé à 340 m² : une commande complémentaire est à lancer. 3 tâches.', stats: [['1 040 m²', 'Posés'], ['340 m²', 'En stock'], ['3', 'Tâches']] } },
    { k: 'sqeo', g: 'interne', l: 'Contrôle qualité SQEO', who: 'Inès Dupont', focus: 'C', suggest: ['ecarts', 'peb', 'eauSemaine', 'briques'],
      notif: { expr: 'concentre', title: '6 points de contrôle générés', body: 'Le scan de 7h00 a produit 6 points de contrôle, dont 2 écarts BIM au Bât. C. La fiche SQEO n°113 (isolation toiture C1) est à ouvrir.', stats: [['6', 'Contrôles'], ['2', 'Écarts'], ['n°113', 'Fiche à ouvrir']] } },
    { k: 'marketing', g: 'interne', l: 'Marketing / commercial', who: 'Camille Renard', focus: 'A', suggest: ['argLofts', 'engagements', 'plage', 'briques'],
      notif: { expr: 'content', title: 'Nouvelle preuve à valoriser', body: 'Nouvelle photo drone : la toiture de l’aile C1 est fermée. 2 contenus commerciaux peuvent être mis à jour avec des preuves.', stats: [['1', 'Photo drone'], ['9/24', 'Preuves'], ['2', 'Tâches']] } },
    { k: 'direction', g: 'interne', l: 'Direction', who: 'Direction de projet', hi: 'l’équipe de direction', focus: 'C', suggest: ['engagements', 'planningC', 'chassis', 'argLofts'],
      notif: { expr: 'concentre', title: 'Tableau de bord du jour', body: 'Avancement 32 % (+1 pt). Engagements : 9 indicateurs prouvés sur 24. Point d’attention : 2 jours de retard sur l’aile C2.', stats: [['32 %', 'Site'], ['9/24', 'Prouvés'], ['-2 j', 'Aile C2']] } },
    { k: 'soustraitant', g: 'externe', l: 'Sous-traitant', who: 'Maçonnerie Mosane SRL', hi: 'l’équipe Mosane', focus: 'C', suggest: ['ecarts', 'briques', 'acces', 'eauSemaine'],
      notif: { expr: 'alerte', title: 'Intervention demandée', body: 'Le scan de 7h00 a détecté un écart de calepinage sur la façade nord C1 (4 m²). 2 interventions vous concernent aujourd’hui.', stats: [['4 m²', 'À reprendre'], ['C1', 'Façade nord'], ['2', 'Tâches']] } },
    { k: 'architecte', g: 'externe', l: 'Architecte', who: 'Atelier d’architecture (fictif)', hi: 'l’Atelier', focus: 'C', suggest: ['ecarts', 'chassis', 'briques', 'engagements'],
      notif: { expr: 'concentre', title: 'Votre avis est demandé', body: '2 écarts BIM au Bât. C, dont un sur la façade en briques de réemploi : une solution de reprise attend votre validation.', stats: [['2', 'Écarts'], ['1', 'Avis demandé'], ['3', 'Tâches']] } },
    { k: 'acquereur', g: 'client', l: 'Acquéreur occupant', who: 'Famille Henrard', hi: 'famille Henrard', unit: 'C-3.04', focus: 'C', suggest: ['peb', 'plage', 'visite', 'passeport'],
      notif: { expr: 'content', title: 'Bonne nouvelle pour votre appartement', body: 'Votre appartement C-3.04 : la toiture est fermée ! Prochaine étape : les menuiseries extérieures, à partir du 7 décembre.', stats: [['100 %', 'Toiture C1'], ['7 déc.', 'Fenêtres'], ['T4 2027', 'Clés']] } },
    { k: 'coliving', g: 'client', l: 'Résident co-living', who: 'Yasmine', unit: 'B-2.11', focus: 'B', suggest: ['velos', 'plage', 'visite', 'passeport'],
      notif: { expr: 'content', title: 'Votre résidence avance', body: 'Bât. B : 64 % des châssis sont posés (+4 % depuis hier). Votre future chambre B-2.11 sera bientôt hors d’eau, hors d’air. Un sondage vous attend.', stats: [['64 %', 'Châssis'], ['B-2.11', 'Votre unité'], ['1', 'Sondage']] } },
    { k: 'investisseur_part', g: 'client', l: 'Investisseur particulier', who: 'M. Dubois', hi: 'M. Dubois', focus: 'D', suggest: ['taxonomie', 'peb', 'engagements', 'passeport'],
      notif: { expr: 'neutre', title: 'Point sur vos biens', body: 'Bât. D : gros œuvre 82 %. Bât. E : 41 % (+2 %). Planning tenu sur les deux bâtiments. Le rapport ESG du trimestre est disponible.', stats: [['82 %', 'Bât. D'], ['41 %', 'Bât. E'], ['T4', 'Rapport ESG']] } },
    { k: 'investisseur_inst', g: 'client', l: 'Investisseur institutionnel', who: 'Fonds résidentiel (fictif)', hi: 'l’équipe du fonds', unit: 'BAT-E', focus: 'E', suggest: ['taxonomie', 'engagements', 'chassis', 'passeport'],
      notif: { expr: 'neutre', title: 'Bâtiment E — reporting', body: 'Bât. E (88 logements) : gros œuvre 41 % (+2 %). 9 indicateurs durables sur 24 sont prouvés. Le rapport ESG T4 est prêt pour votre comité.', stats: [['41 %', 'Gros œuvre'], ['9/24', 'Prouvés'], ['T4', 'Rapport']] } },
    { k: 'tertiaire', g: 'client', l: 'Occupant tertiaire / commerce', who: 'Café de la Plage (fictif)', hi: 'l’équipe du Café de la Plage', focus: 'G', suggest: ['plage', 'velos', 'engagements', 'acces'],
      notif: { expr: 'neutre', title: 'Bâtiment G — votre commerce', body: 'Bât. G (services & Horeca) : phase devis & achats. Votre plan d’aménagement du commerce 2 est attendu avant le 18 décembre.', stats: [['Devis', 'Phase'], ['18/12', 'Échéance'], ['2', 'Tâches']] } },
    { k: 'syndic', g: 'client', l: 'Syndic / gestionnaire', who: 'Gestion Meuse (fictif)', hi: 'l’équipe de Gestion Meuse', unit: 'A-L12', focus: 'A', suggest: ['eauUsage', 'velos', 'passeport', 'engagements'],
      notif: { expr: 'neutre', title: 'Bâtiment A — préparation réception', body: 'Le Bât. A (lofts) entre en contrôle SQEO : la réception provisoire des communs est prévue le 15/01/2027. 2 tâches de préparation.', stats: [['74 %', 'Techniques A'], ['15/01', 'Réception'], ['2', 'Tâches']] } }
  ];

  // ------------------------------------------------------------------
  // Tâches générées à partir du scan
  // ------------------------------------------------------------------
  const tasks = [
    { id: 't1', prio: 'haute', status: 'a-faire', eng: 'energie', photo: 'slab', b: 'C',
      title: 'Écart BIM n°1 — réservation gaine technique R+5 (aile C2)',
      detail: 'Le scan de 7h00 place la réservation 5.C2.07 à 12 cm de sa position BIM. Elle accueille la gaine de ventilation double flux : à corriger avant le coulage de la dalle R+6 prévu vendredi.',
      resp: 'Marc Lambert · chef de chantier', due: 'Aujourd’hui, 11:00',
      roles: ['chef', 'conducteur', 'be', 'sqeo', 'architecte'] },
    { id: 't2', prio: 'haute', status: 'a-faire', eng: 'ressources', photo: 'facade', b: 'C',
      title: 'Écart BIM n°2 — calepinage des briques de réemploi, façade nord C1',
      detail: 'Zone de 4 m² posée en panneresse continue au lieu de l’appareillage flamand prévu. Les briques proviennent du lot de réemploi RE-04 : reprise à valider avec l’architecte pour ne pas perdre de matériau.',
      resp: 'Maçonnerie Mosane SRL · sous-traitant', due: 'Aujourd’hui, 14:00',
      roles: ['chef', 'conducteur', 'soustraitant', 'sqeo', 'architecte'] },
    { id: 't3', prio: 'moyenne', status: 'a-faire', eng: 'nature', photo: 'nest', b: 'A',
      title: 'Nids d’hirondelles — clôture de protection déplacée, pignon est Bât. A',
      detail: 'Le scan montre la clôture de protection décalée d’environ 3 m, probablement lors du levage de la grue. Remettre le périmètre de 5 m en place avant 10:00.',
      resp: 'Marc Lambert · chef de chantier', due: 'Aujourd’hui, 10:00',
      roles: ['chef', 'conducteur'] },
    { id: 't4', prio: 'moyenne', status: 'en-cours', eng: 'ressources', photo: 'waste', b: 'D',
      title: 'Tri des déchets — benne bois/métal mélangée (zone logistique nord)',
      detail: 'Deux bennes contiennent un mélange bois/métal. Pour la traçabilité des déchets, faire re-trier avant l’enlèvement de 15:30 et photographier le résultat.',
      resp: 'Marc Lambert · chef de chantier', due: 'Aujourd’hui, 15:30',
      roles: ['chef', 'conducteur', 'sqeo'] },
    { id: 't5', prio: 'haute', status: 'a-faire', eng: 'eau', photo: 'tank', b: 'D',
      title: 'Citerne d’eau de pluie Bât. D (120 m³) — test d’étanchéité avant remblai',
      detail: 'La citerne est posée et raccordée. Le remblai est planifié lundi : le test d’étanchéité doit être réalisé et consigné aujourd’hui ou demain.',
      resp: 'Sofia Benali · conductrice de travaux', due: 'Demain, 09:00',
      roles: ['conducteur', 'sqeo', 'soustraitant'] },
    { id: 't6', prio: 'haute', status: 'en-cours', eng: 'energie', photo: 'roof', b: 'C',
      title: 'Fiche SQEO n°113 — réception de l’isolation de toiture, aile C1',
      detail: 'Toiture fermée d’après le scan. Contrôle visuel et mesures d’épaisseur à consigner. Cette fiche sert de preuve pour l’engagement PEB A+ des 38 logements de l’aile C1.',
      resp: 'Inès Dupont · contrôle qualité SQEO', due: 'Aujourd’hui, 16:00',
      roles: ['sqeo', 'conducteur', 'direction'] },
    { id: 't7', prio: 'haute', status: 'a-faire', eng: 'energie', photo: 'window', b: 'C',
      title: 'Valider la variante de châssis bois-alu (note ACV BE-C-027)',
      detail: 'La variante réduit l’impact carbone des menuiseries de 31 % sur 60 ans (−82 t CO₂e pour le Bât. C), pour un surcoût de 6 %. Décision attendue avant la commande du 4 décembre.',
      resp: 'Lucas Martin · bureau d’études', due: 'Vendredi 27/11',
      roles: ['be', 'acheteur', 'architecte', 'direction'] },
    { id: 't8', prio: 'moyenne', status: 'a-faire', eng: 'ressources', photo: 'facade', b: 'A',
      title: 'Commande complémentaire — 220 m² de briques de réemploi',
      detail: 'Le stock trié couvre 340 m² des 560 m² restants à poser. Il manque 220 m² pour tenir l’engagement de 1 600 m² : consulter deux filières de réemploi locales.',
      resp: 'Nadia Wouters · acheteuse', due: 'Lundi 30/11',
      roles: ['acheteur'] },
    { id: 't9', prio: 'basse', status: 'a-faire', eng: 'nature', photo: 'trees', b: 'A',
      title: 'Pré-réservation de 120 arbres tiges pour le Grand Jardin',
      detail: 'Les plantations débutent à l’automne 2027. Réserver dès maintenant des essences indigènes en pépinière garantit la disponibilité des 373 arbres promis.',
      resp: 'Nadia Wouters · acheteuse', due: 'Semaine prochaine',
      roles: ['acheteur'] },
    { id: 't10', prio: 'moyenne', status: 'a-faire', eng: 'ressources', photo: 'roof', b: 'A',
      title: 'Mettre à jour la page commerciale des lofts avec les preuves de réemploi',
      detail: 'Ajouter la photo drone du jour et la fiche de traçabilité RE-04 (412 m² de briques réemployées sur le Bât. A). Génie fournit les sources validées.',
      resp: 'Camille Renard · marketing', due: 'Aujourd’hui',
      roles: ['marketing'] },
    { id: 't11', prio: 'haute', status: 'a-faire', eng: 'sante', photo: 'roof', b: 'C',
      title: 'Rapport mensuel des engagements durables — 4 indicateurs à valider',
      detail: 'PEB (aile C1), déchets valorisés (94 %), briques réemployées (1 040 m²) et arbres protégés (89/89) : chiffres consolidés et sources jointes, prêts à signer.',
      resp: 'Direction de projet', due: 'Lundi 30/11',
      roles: ['direction', 'investisseur_inst'] },
    { id: 't12', prio: 'moyenne', status: 'a-faire', eng: 'sante', photo: 'interior', b: 'C',
      title: 'Choisir les finitions de votre salle de bain',
      detail: 'Trois ambiances vous sont proposées. Toutes utilisent des matériaux faiblement émissifs (classe A+ COV), en cohérence avec la certification WELL visée.',
      resp: 'Vous', due: 'Avant le 10/12/2026',
      roles: ['acquereur'] },
    { id: 't13', prio: 'basse', status: 'a-faire', eng: 'energie', photo: 'roof', b: 'C',
      title: 'Découvrir la photo drone de la toiture fermée de votre aile',
      detail: 'La toiture de l’aile C1 est terminée et isolée. La fiche de contrôle a été ajoutée à votre passeport durable comme preuve.',
      resp: 'Vous', due: 'Quand vous voulez',
      roles: ['acquereur', 'investisseur_part'] },
    { id: 't14', prio: 'basse', status: 'a-faire', eng: 'mobilite', photo: 'bikes', b: 'B',
      title: 'Sondage « espaces partagés » : atelier vélo ou salle de sport ?',
      detail: 'Le local de 42 m² au rez-de-chaussée du Bât. B peut encore changer d’usage. Votre vote compte (clôture le 4 décembre).',
      resp: 'Vous', due: 'Avant le 04/12',
      roles: ['coliving'] },
    { id: 't15', prio: 'basse', status: 'a-faire', eng: 'sante', photo: 'facade', b: 'C',
      title: 'Réserver une visite de chantier sécurisée',
      detail: 'Visites guidées le samedi 12 décembre (10:00 ou 11:30), équipements de sécurité fournis. Génie vous enverra un rappel la veille.',
      resp: 'Vous', due: 'Avant le 08/12',
      roles: ['acquereur', 'coliving'] },
    { id: 't16', prio: 'moyenne', status: 'a-faire', eng: 'energie', photo: 'slab', b: 'E',
      title: 'Consulter le rapport ESG du T4 (carbone, eau, biodiversité)',
      detail: 'Indicateurs consolidés au 20/11, avec renvoi vers les preuves. 9 indicateurs sur 24 sont prouvés, 11 en cours, 4 promis.',
      resp: 'Vous', due: 'Cette semaine',
      roles: ['investisseur_part', 'investisseur_inst'] },
    { id: 't17', prio: 'haute', status: 'a-faire', eng: 'energie', photo: 'window', b: 'G',
      title: 'Valider le plan d’aménagement du commerce 2 (RDC Bât. G)',
      detail: 'Le bureau d’études doit connaître le tracé de la gaine d’extraction Horeca pour l’intégrer au BIM avant les appels d’offres techniques.',
      resp: 'Vous', due: 'Avant le 18/12',
      roles: ['tertiaire'] },
    { id: 't18', prio: 'basse', status: 'a-faire', eng: 'mobilite', photo: 'bikes', b: 'G',
      title: 'Point mobilité : aire de livraison et stationnement vélos cargo',
      detail: 'L’aire de livraison est partagée avec la base nautique. Indiquez vos créneaux de livraison pour dimensionner les emplacements vélos cargo.',
      resp: 'Vous', due: 'Avant le 18/12',
      roles: ['tertiaire'] },
    { id: 't19', prio: 'moyenne', status: 'a-faire', eng: 'eau', photo: 'tank', b: 'A',
      title: 'Préparer le règlement d’usage de la citerne et des bornes de recharge',
      detail: 'L’eau de pluie alimente les WC et l’arrosage des jardins. Génie propose un modèle de règlement à partir du cahier des charges.',
      resp: 'Vous', due: 'Avant le 15/01/2027',
      roles: ['syndic'] },
    { id: 't20', prio: 'moyenne', status: 'a-faire', eng: 'sante', photo: 'interior', b: 'A',
      title: 'Planifier la réception provisoire des communs du Bât. A',
      detail: 'Date proposée : 15/01/2027. Les fiches SQEO des communs (n°101 à 112) sont disponibles et classées.',
      resp: 'Vous', due: 'Avant le 15/12',
      roles: ['syndic'] },
    { id: 't21', prio: 'basse', status: 'a-faire', eng: 'nature', photo: 'trees', b: 'A',
      title: 'Préparer la publication « 89 arbres conservés »',
      detail: 'L’inventaire arboré et les PV de protection constituent une preuve publiable. Visuel drone du Grand Jardin disponible.',
      resp: 'Camille Renard · marketing', due: 'Cette semaine',
      roles: ['marketing'] }
  ];

  // ------------------------------------------------------------------
  // Base de connaissance du chat (réponses sourcées)
  // ------------------------------------------------------------------
  const answers = {
    briques: {
      q: 'Combien de briques du site ont été réemployées sur le bâtiment des lofts ?',
      kw: ['brique', 'réemploi', 'reemploi', 'lofts'],
      expr: 'content',
      a: 'Sur le <b>bâtiment A (lofts)</b>, <b>412 m²</b> de briques issues de la démolition des annexes de la caserne ont été réemployées à ce jour. Elles servent aux réparations des façades sud et ouest et aux murets du futur Grand Jardin.<br><br>À l’échelle du quartier, on en est à <b>1 040 m² sur les 1 600 m²</b> promis (65 %). Chaque palette est tracée de la démolition jusqu’à sa pose (lot RE-04).',
      src: ['Inventaire réemploi RE-04, mis à jour le 20/11/2026', 'Fiche SQEO n°112, 14/11/2026']
    },
    peb: {
      q: 'Mon logement est-il PEB A+ et comment le prouver ?',
      kw: ['peb', 'a+', 'énergie', 'energie', 'prouver', 'performance'],
      expr: 'neutre',
      a: 'Oui, votre appartement <b>C-3.04</b> est conçu pour la classe <b>PEB A+</b> : la déclaration initiale donne une consommation spécifique de <b>38 kWh/m².an</b>, sans aucune énergie fossile (pompe à chaleur et panneaux photovoltaïques).<br><br>La preuve se construit en 3 étapes :<br>① déclaration PEB initiale — <span class="tag tag--ok">faite</span><br>② contrôles d’isolation et test d’étanchéité à l’air (mars 2027) — <span class="tag tag--wip">en cours</span><br>③ certificat PEB définitif, remis avec les clés — <span class="tag tag--todo">à venir</span><br><br>Tout est rangé dans votre <b>passeport durable</b>.',
      src: ['Déclaration PEB initiale DPI-C-0304, 02/09/2026', 'Fiche SQEO n°098 — isolation toiture C1, 05/11/2026']
    },
    plage: {
      q: 'Quand la promenade Plage sera-t-elle accessible ?',
      kw: ['plage', 'promenade', 'meuse', 'accessible', 'ouverture'],
      expr: 'content',
      a: 'La promenade « Plage » (≈ 16 000 m² le long de la Meuse) ouvrira en <b>deux temps</b> :<br>• <b>tronçon nord</b> (base nautique → Place Minérale) : <b>avril 2027</b>, après les plantations de printemps ;<br>• <b>tronçon sud</b> : <b>été 2027</b>.<br><br>Aujourd’hui, les terrassements sont réalisés à 85 % et les 12 arbres existants du quai sont protégés.',
      src: ['Planning général rév. 14, 03/11/2026', 'Rapport de chantier hebdomadaire S47, 20/11/2026']
    },
    chassis: {
      q: 'Quel est l’impact carbone de la variante de châssis proposée ?',
      kw: ['châssis', 'chassis', 'carbone', 'variante', 'co2', 'menuiserie'],
      expr: 'concentre',
      a: 'La variante <b>bois-aluminium</b> (à la place du PVC triple vitrage) a été calculée sur <b>60 ans</b>, comme le prévoit l’engagement Énergie-climat :<br><br><table class="mini"><tr><th></th><th>PVC (base)</th><th>Bois-alu</th></tr><tr><td>kg CO₂e / m² de châssis</td><td>142</td><td><b>98</b></td></tr><tr><td>Bât. C (1 860 m²)</td><td>264 t</td><td><b>182 t</b></td></tr><tr><td>Coût</td><td>réf.</td><td>+6 %</td></tr></table><br>Soit <b>−31 % (−82 t CO₂e)</b>. La performance thermique (Uw = 0,8) est identique : le PEB A+ n’est pas affecté.',
      src: ['Note ACV BE-C-027 (méthode TOTEM), 18/11/2026', 'Cahier des charges lot 05 — menuiseries ext., art. 5.3']
    },
    ecarts: {
      q: 'Quels sont les écarts BIM détectés ce matin ?',
      kw: ['écart', 'ecart', 'bim', 'scan', 'drone', 'détecté'],
      expr: 'alerte',
      a: 'Le scan de <b>7h00</b> comparé à la maquette BIM (rév. 22) relève <b>2 écarts</b>, tous deux au <b>Bât. C</b> :<br><br><b>① Aile C2, R+5</b> — réservation 5.C2.07 décalée de <b>12 cm</b>. Impact : passage de la gaine de ventilation. À corriger avant le coulage R+6 (vendredi).<br><b>② Façade nord C1</b> — <b>4 m²</b> de briques de réemploi en mauvais appareillage. Impact : esthétique et engagement Ressources.<br><br>Tolérance appliquée : ±3 cm. Aucun autre écart sur les 7 autres bâtiments.',
      src: ['Rapport d’analyse du scan drone #0331, 26/11/2026 07:18', 'Maquette BIM rév. 22, 10/11/2026']
    },
    planningC: {
      q: 'Le planning du bâtiment C est-il tenu ?',
      kw: ['planning', 'retard', 'délai', 'delai', 'avance'],
      expr: 'concentre',
      a: 'Presque. L’<b>aile C1</b> est dans les temps (toiture fermée ce mois-ci). L’<b>aile C2</b> accuse <b>2 jours de retard</b> sur le gros œuvre, à cause du gel de la semaine 46.<br><br>Le rattrapage est possible sans toucher la date de livraison : le planning révisé propose un poste de coffrage supplémentaire le samedi 5 décembre.',
      src: ['Planning général rév. 14, 03/11/2026', 'Journal de chantier, 16-18/11/2026']
    },
    eauSemaine: {
      q: 'Quelles tâches sont liées à l’engagement Eau cette semaine ?',
      kw: ['eau', 'citerne', 'pluie', 'infiltration'],
      expr: 'neutre',
      a: 'Une seule tâche cette semaine pour l’engagement <b>Eau</b> : le <b>test d’étanchéité de la citerne du Bât. D</b> (120 m³), à faire avant le remblai de lundi.<br><br>Pour l’ensemble du quartier : <b>410 m³</b> de citernes posées sur <b>650 m³</b> prévus. Les noues d’infiltration du Grand Jardin seront réalisées au printemps 2027.',
      src: ['Cahier des charges lot 12 — eaux pluviales', 'Planning général rév. 14, 03/11/2026']
    },
    engagements: {
      q: 'Où en est-on sur les 6 engagements durables ?',
      kw: ['engagement', 'durable', 'bilan', 'synthèse', 'synthese', 'esg'],
      expr: 'content',
      a: 'Sur les <b>24 indicateurs</b> qui suivent les 6 engagements :<br><span class="tag tag--ok">9 prouvés</span> <span class="tag tag--wip">11 en cours</span> <span class="tag tag--todo">4 promis</span><br><br>Points forts : les 89 arbres sont protégés, 94 % des déchets sont valorisés et l’isolation de l’aile C1 est validée.<br>À surveiller : il manque 220 m² de briques de réemploi, et la pré-certification WELL Community doit être lancée.',
      src: ['Tableau de suivi des engagements, 20/11/2026', 'Rapport de chantier hebdomadaire S47']
    },
    argLofts: {
      q: 'Quels arguments durables mettre en avant pour les lofts ?',
      kw: ['argument', 'vente', 'commercial', 'marketing'],
      expr: 'content',
      a: 'Trois arguments <b>prouvés</b> (pas seulement promis) :<br>① <b>Un bâtiment militaire conservé</b> : la structure de 1930 est réemployée au lieu d’être démolie.<br>② <b>412 m² de briques du site réemployées</b>, tracées palette par palette.<br>③ <b>Les nids d’hirondelles du pignon est sont protégés</b> pendant tout le chantier.<br><br>À formuler avec précaution : la certification WELL est « visée », pas encore obtenue.',
      src: ['Inventaire réemploi RE-04, 20/11/2026', 'Charte de communication responsable T&P (fictive)']
    },
    visite: {
      q: 'Quand pourrai-je visiter mon logement ?',
      kw: ['visite', 'visiter', 'voir'],
      expr: 'content',
      a: 'Une <b>visite de chantier sécurisée</b> est organisée le <b>samedi 12 décembre</b> (10:00 ou 11:30). Vous verrez votre étage, mais pas encore les cloisons.<br><br>La visite « logement fini » (pré-réception) est prévue en <b>septembre 2027</b>. Je vous ai ajouté une tâche pour réserver votre créneau.',
      src: ['Planning des visites acquéreurs, 15/11/2026']
    },
    passeport: {
      q: 'Que contiendra mon passeport durable ?',
      kw: ['passeport', 'clés', 'cles', 'remise'],
      expr: 'content',
      a: 'Votre passeport rassemble, pour <b>chacun des 6 engagements</b>, la promesse de départ et ses preuves : certificat PEB, fiches de contrôle SQEO, photos drone datées, traçabilité des briques de réemploi, inventaire des arbres, etc.<br><br>Il vous est <b>remis à la remise des clés</b>, puis il reste consultable : c’est aussi le carnet d’entretien durable de votre logement.',
      src: ['Cahier des charges « Passeport durable » v1.2 (fictif)']
    },
    velos: {
      q: 'Où pourrai-je garer mon vélo ?',
      kw: ['vélo', 'velo', 'mobilité', 'mobilite', 'parking', 'voiture', 'borne'],
      expr: 'neutre',
      a: 'Le quartier prévoit <b>1 067 emplacements vélos</b>. Pour le Bât. B : un local sécurisé de <b>96 places</b> au rez-de-chaussée, avec un atelier de réparation si le sondage le confirme.<br><br>Également : voitures partagées, bornes électriques, et <b>0,85 place de parking par logement</b>.',
      src: ['Plan de mobilité du quartier, rév. 3', 'Plans d’exécution Bât. B, niveau 0']
    },
    taxonomie: {
      q: 'Quelles preuves environnementales sont disponibles pour mon investissement ?',
      kw: ['taxonomie', 'investissement', 'rendement', 'valeur', 'esg', 'investisseur'],
      expr: 'neutre',
      a: 'Je ne donne pas d’avis financier, mais voici les <b>preuves vérifiables</b> disponibles aujourd’hui :<br>• PEB A+ visé (déclarations initiales déposées pour 100 % des lots) ;<br>• ACV carbone sur 60 ans, par bâtiment ;<br>• 94 % de déchets valorisés, registre à l’appui ;<br>• 89 arbres conservés, inventaire certifié.<br><br>Le rapport ESG T4 les rassemble avec leurs sources.',
      src: ['Rapport ESG T4 2026 (fictif), 20/11/2026', 'Tableau de suivi des engagements']
    },
    arbres: {
      q: 'Combien d’arbres restent à planter ?',
      kw: ['arbre', 'planter', 'plantation', 'jardin', 'nature', 'hirondelle'],
      expr: 'neutre',
      a: '<b>373 arbres</b> sont à planter, et aucun ne l’est encore : les plantations commencent à l’<b>automne 2027</b>, saison la plus favorable. Les <b>89 arbres conservés</b> sont protégés (périmètres balisés et contrôlés chaque semaine par le scan drone).',
      src: ['Inventaire arboré + PV de protection, 15/03/2026', 'Plan paysager rév. 4']
    },
    acces: {
      q: 'Quels sont les accès et horaires du chantier aujourd’hui ?',
      kw: ['accès', 'acces', 'horaire', 'livraison', 'grue'],
      expr: 'neutre',
      a: 'Chantier ouvert de <b>7:00 à 17:30</b>. Livraisons par l’<b>entrée nord</b> (rue fictive des Sapeurs), créneaux de 30 minutes à réserver. La grue G2 est indisponible de 12:00 à 13:00 (contrôle périodique).',
      src: ['Plan d’installation de chantier rév. 5', 'Journal de chantier, 26/11/2026']
    },
    eauUsage: {
      q: 'Comment sera utilisée l’eau de pluie récupérée ?',
      kw: ['eau', 'pluie', 'citerne', 'usage', 'règlement'],
      expr: 'neutre',
      a: 'Les <b>650 m³</b> de citernes alimentent les <b>WC des logements</b> et l’<b>arrosage des jardins</b>. Le surplus s’infiltre sur place grâce aux noues. Pour le Bât. A : une citerne de 80 m³ avec un compteur dédié, utile pour le suivi en copropriété.',
      src: ['Cahier des charges lot 12 — eaux pluviales', 'Note technique gestion des eaux, 2025']
    }
  };

  answers.prix = {
    q: 'Quel est le prix d’un logement ou d’un parking ?',
    kw: ['prix', 'tarif', 'coûte', 'coute', 'coût', 'cout', 'loyer', 'combien coûte'],
    expr: 'neutre',
    a: 'Les prix et conditions de vente ne font pas partie de la base technique du projet sur laquelle je m’appuie : je préfère ne pas vous donner un chiffre approximatif.<br><br>Je transmets votre question à l’équipe commerciale, qui vous répondra sous 48 h avec une offre à jour.',
    src: ['Périmètre de la base Génie : plans, BIM, cahiers des charges, contrôles et rapports de chantier']
  };

  const fallback = {
    expr: 'concentre',
    a: 'Je ne trouve pas de réponse fiable à cette question dans la base du projet. Je préfère ne rien inventer : je l’ai transmise à l’équipe concernée, qui vous répondra sous 48 h.',
    src: ['Aucune source correspondante — question transmise au service client']
  };

  // ------------------------------------------------------------------
  // Passeports durables
  // ------------------------------------------------------------------
  const D = (t, d, k) => ({ t, d, k });
  const basePassport = {
    energie: [
      { l: 'Classe PEB', target: 'A+', value: 'Calcul : 38 kWh/m².an', s: 'encours', doc: D('Déclaration PEB initiale', '02/09/2026', 'doc') },
      { l: 'Chauffage sans énergie fossile', target: 'PAC + photovoltaïque', value: 'PAC collective livrée sur site', s: 'encours', doc: D('Bon de livraison PAC — lot techniques', '18/11/2026', 'doc') },
      { l: 'Isolation de toiture', target: 'U ≤ 0,15 W/m²K', value: 'U = 0,13 W/m²K mesuré', s: 'prouve', doc: D('Fiche SQEO n°098 — isolation toiture', '05/11/2026', 'cert') },
      { l: 'Impact carbone sur 60 ans', target: '≤ 650 kg CO₂e/m²', value: '612 kg CO₂e/m² (ACV phase PRO)', s: 'encours', doc: D('Note ACV BE-C-019 (TOTEM)', '12/06/2026', 'doc') }
    ],
    ressources: [
      { l: 'Briques de réemploi en façade', target: '38 m²', value: '38 m² posés — lot RE-04 tracé', s: 'prouve', doc: D('Photo drone, façade nord', '26/11/2026', 'photo') },
      { l: 'Déchets de chantier valorisés', target: '≥ 90 %', value: '94 % à fin octobre', s: 'encours', doc: D('Registre de traçabilité des déchets', '08/11/2026', 'doc') }
    ],
    eau: [
      { l: 'Citerne d’eau de pluie du bâtiment', target: '110 m³', value: 'Posée — test d’étanchéité planifié', s: 'encours', doc: D('PV de pose de la citerne', '21/10/2026', 'doc') },
      { l: 'Infiltration des eaux de toiture', target: '100 % sur site', value: 'Noues du Grand Jardin à réaliser', s: 'promis', doc: null }
    ],
    nature: [
      { l: 'Arbres conservés sur le site', target: '89', value: '89 arbres protégés et suivis', s: 'prouve', doc: D('Inventaire arboré + PV de protection', '15/03/2026', 'cert') },
      { l: 'Arbres plantés', target: '373', value: '0 / 373 — plantations automne 2027', s: 'promis', doc: null },
      { l: 'Pleine terre de l’îlot', target: '≥ 28 %', value: '31 % au plan d’implantation', s: 'encours', doc: D('Plan d’implantation rév. 6', '30/01/2026', 'doc') }
    ],
    sante: [
      { l: 'Certification WELL Community', target: 'Visée', value: 'Projet enregistré — pré-audit 2027', s: 'promis', doc: D('Attestation d’enregistrement (fictive)', '11/04/2026', 'doc') },
      { l: 'Matériaux faiblement émissifs', target: 'Classe A+ (COV)', value: 'Fiches produits en cours de collecte', s: 'encours', doc: null }
    ],
    mobilite: [
      { l: 'Emplacements vélos réservés', target: '2 places', value: 'Local vélos niveau 0 — en gros œuvre', s: 'encours', doc: D('Plan du local vélos', '30/01/2026', 'doc') },
      { l: 'Voitures partagées & bornes', target: 'Accès inclus', value: 'Contrat opérateur à signer', s: 'promis', doc: null }
    ]
  };

  function clone(o) { return JSON.parse(JSON.stringify(o)); }
  function variant(changes) {
    const p = clone(basePassport);
    Object.keys(changes).forEach(path => {
      const [eng, idx] = path.split('.');
      Object.assign(p[eng][+idx], changes[path]);
    });
    return p;
  }

  const units = [
    { id: 'C-3.04', kind: 'Appartement', label: 'Appartement C-3.04', sub: '3 chambres · 94 m² · aile C1, 3e étage · terrasse sud', b: 'C', keys: 'T4 2027', photo: 'roof',
      p: variant({
        'energie.0': { doc: D('Déclaration PEB initiale DPI-C-0304', '02/09/2026', 'doc') },
        'ressources.0': { doc: D('Photo drone, façade nord C1', '26/11/2026', 'photo') }
      }) },
    { id: 'A-L12', kind: 'Loft', label: 'Loft A-12', sub: '128 m² · ancien bâtiment militaire rénové · double hauteur', b: 'A', keys: 'T2 2027', photo: 'facade',
      p: variant({
        'energie.0': { value: 'Calcul : 41 kWh/m².an · test blower door réussi', s: 'encours', doc: D('Rapport d’étanchéité à l’air n50 = 0,9', '09/11/2026', 'cert') },
        'energie.1': { value: 'PAC raccordée et mise en service', s: 'prouve', doc: D('PV de mise en service PAC — Bât. A', '13/11/2026', 'cert') },
        'ressources.0': { l: 'Briques de réemploi (façades A)', target: '412 m²', value: '412 m² posés — lot RE-04 tracé', s: 'prouve', doc: D('Inventaire réemploi RE-04', '20/11/2026', 'cert') },
        'ressources.1': { l: 'Bâtiment militaire conservé', target: 'Structure 1930', value: 'Structure et façades conservées', s: 'prouve', doc: D('Rapport de stabilité — conservation', '22/02/2025', 'cert') },
        'eau.0': { target: '80 m³', value: 'Testée et mise en service', s: 'prouve', doc: D('PV d’essai citerne A', '29/10/2026', 'cert') },
        'nature.2': { l: 'Nids d’hirondelles protégés', target: 'Pignon est', value: '14 nids suivis — 11 occupés au printemps', s: 'prouve', doc: D('Suivi ornithologique (fictif)', '30/06/2026', 'photo') },
        'mobilite.0': { value: 'Local vélos A terminé (48 places)', s: 'prouve', doc: D('Photo de réception du local', '19/11/2026', 'photo') }
      }) },
    { id: 'B-2.11', kind: 'Co-living', label: 'Unité co-living B-2.11', sub: '24 m² privatifs · 380 m² d’espaces partagés · Bât. B rénové', b: 'B', keys: 'T3 2027', photo: 'facade',
      p: variant({
        'ressources.0': { l: 'Bâtiment militaire conservé', target: 'Structure', value: 'Structure conservée, renforcée', s: 'prouve', doc: D('Rapport de stabilité Bât. B', '14/03/2025', 'cert') },
        'eau.0': { target: '90 m³', value: 'Posée et raccordée', s: 'encours' },
        'mobilite.0': { l: 'Local vélos partagé', target: '96 places', value: 'Gros œuvre terminé, équipements à poser', s: 'encours' }
      }) },
    { id: 'F-07', kind: 'Maison', label: 'Maison F-07', sub: '4 chambres · 156 m² · jardin privatif 120 m²', b: 'F', keys: 'T1 2028', photo: 'slab',
      p: variant({
        'energie.2': { value: 'Toiture non commencée', s: 'promis', doc: null },
        'ressources.0': { l: 'Briques de réemploi en façade', target: '22 m²', value: 'Briques réservées dans le stock RE-04', s: 'encours', doc: D('Bon de réservation de stock', '02/11/2026', 'doc') },
        'eau.0': { l: 'Citerne individuelle', target: '10 m³', value: 'Prévue en phase abords', s: 'promis', doc: null },
        'nature.2': { l: 'Pleine terre de la parcelle', target: '≥ 47,5 %', value: '52 % au permis', s: 'encours' }
      }) },
    { id: 'BAT-E', kind: 'Bâtiment', label: 'Bâtiment E — 88 logements', sub: '88 appartements dont 14 PMR · R+3 à R+6 · ≈ 7 400 m²', b: 'E', keys: 'T2 2028', photo: 'slab',
      p: variant({
        'energie.0': { value: '88 déclarations PEB initiales déposées', doc: D('Dossier PEB Bât. E (88 lots)', '15/10/2026', 'doc') },
        'energie.2': { value: 'Toiture non commencée', s: 'promis', doc: null },
        'ressources.0': { l: 'Briques de réemploi (socle)', target: '160 m²', value: '42 m² posés', s: 'encours', doc: D('Photo drone, socle Bât. E', '26/11/2026', 'photo') },
        'mobilite.0': { l: 'Emplacements vélos du bâtiment', target: '210 places', value: 'Local en cours de gros œuvre', s: 'encours' }
      }) }
  ];

  return { today, project, chain, lots, buildings, zones, deviations, engagements, kpis, groups, roles, tasks, answers, fallback, units };
})();

// Avancement global du site, pondéré par le nombre d'équivalents-logements
(function (d) {
  const w = { A: 49, B: 62, C: 96, D: 74, E: 88, F: 19, G: 20, H: 57 };
  let s = 0, sy = 0, t = 0;
  d.buildings.forEach(b => { s += b.pct * w[b.id]; sy += b.pctY * w[b.id]; t += w[b.id]; });
  d.site = { pct: Math.round(s / t), pctY: Math.round(sy / t) };
})(window.GENIE_DATA);
