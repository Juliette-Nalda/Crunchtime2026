/* =========================================================
   GÉNIE — base de données FICTIVE du projet (version commune)
   Quartier du Génie, Jambes (Namur) · Thomas & Piron
   Scénario de démonstration : lundi 13 septembre 2027,
   après le scan drone du samedi 11 septembre.
   Toutes les valeurs sont inventées mais cohérentes avec
   les données publiques du programme.
   ========================================================= */
window.GENIE_DATA = (function () {

  const today = {
    date: 'lundi 13 septembre 2027',
    dateShort: '13/09/2027',
    scanDay: 'samedi 11/09',
    scanShort: '11/09/2027',
    prevShort: '04/09/2027',
    scanTime: '07:00',
    analysedAt: 'dimanche 12/09 à 18:40',
    weather: { temp: 14, label: 'Couvert', wind: 12, alert: 'Forte pluie mercredi : 25 mm', flight: 'Vol de samedi : conditions OK' }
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
  // statut : 'ecart' | 'conforme' | 'attente' (pas commencé)
  const buildings = [
    {
      id: 'A', name: 'Bâtiment A — Lofts', short: 'Lofts', type: '49 lofts · ancien bâtiment militaire rénové', levels: 'R+2', stage: 2,
      rects: [[240, 188, 320, 62]], pct: 41, pctY: 39, prevu: 40, statut: 'ecart', eng: 'ressources',
      today: { go: 92, toit: 60, menext: 18, tech: 22, fin: 6, abords: 0 },
      yesterday: { go: 88, toit: 55, menext: 15, tech: 20, fin: 5, abords: 0 },
      obs: ['Démontage de la façade arrière terminé.', 'Briques récupérées triées sur 2 aires : environ 1 150 m² sur les 1 600 m² promis.'],
      action: 'Alerte envoyée à l’architecte et à la gestionnaire : une brique neuve « équivalente » est proposée alors qu’il manque 450 m² de briques de réemploi. Arbitrage ajouté à l’agenda de lundi.'
    },
    {
      id: 'B', name: 'Bâtiment B — Co-living', short: 'Co-living', type: '111 unités de co-living · rénovation', levels: 'R+3', stage: 2,
      rects: [[600, 182, 200, 58], [742, 240, 58, 62]], pct: 35, pctY: 33, prevu: 35, statut: 'conforme', eng: 'nature',
      today: { go: 78, toit: 40, menext: 10, tech: 14, fin: 0, abords: 0 },
      yesterday: { go: 75, toit: 34, menext: 8, tech: 12, fin: 0, abords: 0 },
      obs: ['Toiture déposée, charpente d’origine conservée.', 'Nids d’hirondelles toujours en place et protégés.'],
      action: 'Preuve datée ajoutée à l’engagement Sol et nature (nids d’hirondelles protégés).'
    },
    {
      id: 'C', name: 'Bâtiment C — Immeuble signal', short: 'Immeuble signal', type: '96 appartements neufs · ailes C1 (R+4) et C2 (R+7)', levels: 'R+4 / R+7', stage: 2,
      rects: [[56, 300, 150, 70], [56, 370, 76, 150]], pct: 52, pctY: 49, prevu: 50, statut: 'conforme', eng: 'energie',
      today: { go: 96, toit: 70, menext: 40, tech: 28, fin: 8, abords: 0 },
      yesterday: { go: 92, toit: 62, menext: 34, tech: 25, fin: 6, abords: 0 },
      obs: ['Voiles du 4e étage de l’aile C2 coulés.', 'Grue et accès pompiers dégagés.'],
      action: 'Rien à signaler. Avancement mis à jour dans le planning général.'
    },
    {
      id: 'D', name: 'Bâtiment D — Appartements', short: 'Appartements D', type: '74 appartements neufs', levels: 'R+5', stage: 2,
      rects: [[250, 410, 172, 92]], pct: 30, pctY: 28, prevu: 30, statut: 'conforme', eng: 'eau',
      today: { go: 70, toit: 20, menext: 6, tech: 6, fin: 0, abords: 0 },
      yesterday: { go: 66, toit: 15, menext: 4, tech: 5, fin: 0, abords: 0 },
      obs: ['Dalle du R+4 coulée.', 'Citerne d’eau de pluie n°2 posée au pied du bâtiment.'],
      action: 'Preuve ajoutée à l’engagement Eau : 2 citernes sur 5 posées sur le site.'
    },
    {
      id: 'E', name: 'Bâtiment E — Appartements & PMR', short: 'Appartements E', type: '88 appartements dont 14 PMR', levels: 'R+3 à R+6', stage: 2,
      rects: [[462, 410, 180, 110]], pct: 12, pctY: 11, prevu: 12, statut: 'conforme', eng: 'sante',
      today: { go: 34, toit: 0, menext: 0, tech: 0, fin: 0, abords: 0 },
      yesterday: { go: 31, toit: 0, menext: 0, tech: 0, fin: 0, abords: 0 },
      obs: ['Fondations terminées, voiles du rez-de-chaussée en cours.'],
      action: 'Rien à signaler.'
    },
    {
      id: 'F', name: 'Îlot F — Maisons rue Villana', short: 'Maisons Villana', type: '19 maisons unifamiliales', levels: 'R+1', stage: 2,
      rects: [[690, 400, 46, 54], [746, 400, 46, 54], [802, 400, 46, 54], [858, 400, 46, 54], [914, 400, 46, 54],
              [690, 478, 46, 54], [746, 478, 46, 54], [802, 478, 46, 54], [858, 478, 46, 54], [914, 478, 46, 54]],
      pct: 28, pctY: 27, prevu: 30, statut: 'ecart', eng: 'eau',
      today: { go: 74, toit: 0, menext: 0, tech: 8, fin: 0, abords: 0 },
      yesterday: { go: 71, toit: 0, menext: 0, tech: 8, fin: 0, abords: 0 },
      obs: ['Coffrage de la dalle prêt à 90 %.', 'Traces de lavage de toupie hors de l’aire étanche, au nord de la rue.'],
      action: 'Coulage avancé à mardi 7 h à cause de la pluie de mercredi. Rappel de la consigne eau envoyé au conducteur, avec la photo du drone.'
    },
    {
      id: 'G', name: 'Bâtiment G — Services & base nautique', short: 'Services', type: '3 600 m² services, Horeca, base nautique', levels: 'R+1', stage: 1,
      rects: [[846, 136, 116, 80]], pct: 0, pctY: 0, prevu: 0, statut: 'attente', eng: 'mobilite',
      today: { go: 0, toit: 0, menext: 0, tech: 0, fin: 0, abords: 0 },
      yesterday: { go: 0, toit: 0, menext: 0, tech: 0, fin: 0, abords: 0 },
      obs: ['Terrain libre, stockage de matériaux de la base nautique existante.'],
      action: 'Appels d’offres en cours. Début des travaux prévu en 2028.'
    },
    {
      id: 'H', name: 'Bâtiment H — Bord de Meuse', short: 'Bord de Meuse', type: '57 appartements exclusifs', levels: 'R+7', stage: 2,
      rects: [[40, 172, 162, 92]], pct: 4, pctY: 3, prevu: 4, statut: 'conforme', eng: 'eau',
      today: { go: 11, toit: 0, menext: 0, tech: 0, fin: 0, abords: 0 },
      yesterday: { go: 9, toit: 0, menext: 0, tech: 0, fin: 0, abords: 0 },
      obs: ['Pieux de fondation en cours (zone inondable : cote de sécurité respectée).'],
      action: 'Rien à signaler.'
    }
  ];

  // Espaces publics cliquables sur le scan (pas de lots)
  const espaces = [
    { id: 'J', name: 'Grand Jardin', short: 'Grand Jardin', type: '≈ 6 500 m² · 89 arbres conservés', rect: [240, 272, 330, 112], label: [405, 330], pct: 18, prevu: 18, statut: 'ecart', eng: 'nature',
      obs: ['88 arbres conservés visibles sur 89 : l’arbre n°62 est masqué par un échafaudage.', 'Palettes stockées à 3 m de l’arbre n°47 (zone protégée : 5 m).'],
      action: 'Tâche « déplacer les palettes » ajoutée au planning du chef de chantier ce matin. Contrôle de l’arbre n°62 demandé au prochain vol.' },
    { id: 'P', name: 'Place Minérale', short: 'Place Minérale', type: '≈ 2 400 m²', rect: [600, 318, 120, 66], label: [660, 352], pct: 0, prevu: 0, statut: 'attente', eng: 'sante',
      obs: ['Zone utilisée comme base vie et stockage.'],
      action: 'Début prévu en 2030. Génie rappellera les engagements de la place 3 mois avant.' },
    { id: 'L', name: 'Promenade « Plage »', short: 'Promenade « Plage »', type: '≈ 16 000 m² le long de la Meuse', rect: [300, 88, 420, 42], label: [560, 124], pct: 6, prevu: 5, statut: 'conforme', eng: 'eau',
      obs: ['Zones d’infiltration de l’eau de pluie piquetées.'],
      action: 'Preuve ajoutée à l’engagement Eau.' }
  ];

  const zones = {
    meuse: [[0, 0], [1000, 0], [1000, 66], [0, 108]],
    plage: [[0, 108], [1000, 66], [1000, 112], [0, 156]],
    jardin: [[240, 272, 330, 112]],
    minerale: [[600, 318, 120, 66]],
    rail: [[0, 584, 1000, 10]]
  };

  const deviations = [
    { id: 1, b: 'J', eng: 'nature', x: 318, y: 352, label: 'Écart n°1 · Sol et nature', text: 'Palettes à 3 m de l’arbre n°47 (zone protégée : 5 m)' },
    { id: 2, b: 'F', eng: 'eau', x: 770, y: 392, label: 'Écart n°2 · Eau', text: 'Lavage de toupie hors de l’aire étanche, au nord de la rue Villana' },
    { id: 3, b: 'A', eng: 'ressources', x: 520, y: 219, label: 'Écart n°3 · Ressources', text: 'Briques de réemploi insuffisantes : 1 150 m² triés sur 1 600 m² promis' }
  ];

  const site = { pct: 34, pctY: 32, ecarts: 3, verified: 5 };

  const engagements = {
    energie: { n: 1, title: 'Énergie-climat', short: 'Énergie', promise: 'Zéro énergie fossile, PEB A+, impact carbone calculé sur 60 ans.' },
    ressources: { n: 2, title: 'Ressources', short: 'Ressources', promise: 'Bâtiments militaires conservés, 1 600 m² de briques réemployées, traçabilité des déchets.' },
    eau: { n: 3, title: 'Eau', short: 'Eau', promise: '650 m³ d’eau de pluie récupérée, infiltration sur le site.' },
    nature: { n: 4, title: 'Sol et nature', short: 'Sol et nature', promise: 'Pleine terre de 28 % à 47,5 %, 89 arbres conservés, 373 plantés, nids d’hirondelles protégés.' },
    sante: { n: 5, title: 'Santé et bien-être', short: 'Santé', promise: 'Certification WELL Community visée (niveau Bronze).' },
    mobilite: { n: 6, title: 'Mobilité', short: 'Mobilité', promise: '1 067 emplacements vélos, voitures partagées, bornes électriques, 0,85 place de parking par logement.' }
  };

  // Suivi global des engagements (page « Engagements et mémoire »)
  const engTrack = [
    { k: 'energie', promesse: 'Zéro énergie fossile, label PEB A+', pct: 30, preuve: 'note COED validée (J04)', garant: 'cellule INNO', etat: 'Pas encore mesurable', scan: 'Panneaux photovoltaïques prévus en phase 3 : Génie lancera la vérification à leur pose.' },
    { k: 'ressources', promesse: '1 600 m² de briques du site réemployées', pct: 72, preuve: 'scan drone : 1 150 m² triés (11/09)', garant: 'cellule INNO', etat: 'À surveiller', scan: '1 150 m² de briques du site triées sur 1 600 m² promis. Brique « équivalente » en arbitrage.' },
    { k: 'eau', promesse: '650 m³ d’eau de pluie récupérée en citernes', pct: 40, preuve: 'scan drone : 2 citernes sur 5 posées', garant: 'Études (ETD)', etat: 'Écart', scan: '2 citernes sur 5 posées. Lavage de toupie hors aire étanche repéré.' },
    { k: 'nature', promesse: '89 arbres conservés, 373 plantés', pct: 55, preuve: 'scan drone : 88 arbres visibles sur 89', garant: 'Production', etat: 'À surveiller', scan: '88 arbres conservés visibles sur 89. Nids d’hirondelles protégés.' },
    { k: 'sante', promesse: 'Certification WELL Community (niveau Bronze visé)', pct: 25, preuve: 'pré-évaluation WELL', garant: 'cellule INNO', etat: 'Conforme', scan: 'Pas de stockage de solvants hors zone. Mesures WELL à faire à la livraison.' },
    { k: 'mobilite', promesse: '1 067 emplacements vélos, 0,85 parking par logement', pct: 60, preuve: 'plans EXE : 1 055 places, écart signalé', garant: 'Développement (DVP)', etat: 'Conforme', scan: 'Emprises des locaux vélos conformes au plan du scan précédent.' }
  ];

  const jalons = ['J01 Prospection', 'J02 Convention', 'J03 AP1', 'J04 AP INNO', 'J05 Comité commercial', 'J06 Comité stabilité', 'J07 AP2', 'J08 Comité technique', 'J09 Permis', 'J10 APexe', 'J11 Pré-com', 'J12 Production', 'J13 Mise en vente', 'J14 Réception prov.', 'J15 SAV', 'J16 Réception déf.'];
  const jalonNow = 11; // index de J12 Production

  const decisions = [
    { date: 'Juin 2026', jalon: 'J04 · AP INNO', titre: 'Réemployer les briques de la caserne sur les lofts', eng: 'ressources', pourquoi: 'moins de carbone et une façade qui garde la mémoire militaire du site. L’argument est repris dans la brochure de vente.', qui: 'cellule INNO, validé par SDPR', rappel: 'architectes, achats, chefs de chantier des lofts' },
    { date: 'Mars 2026', jalon: 'J03 · AP1', titre: 'Conserver 89 arbres existants du site', eng: 'nature', pourquoi: 'arbres remarquables recensés ; ils structurent le Grand Jardin, sur l’ancien parcours militaire.', qui: 'Développement (DVP)', rappel: 'chefs de chantier, sous-traitants terrassement' },
    { date: 'Sept. 2026', jalon: 'J09 · Permis', titre: 'Aire de lavage étanche obligatoire', eng: 'eau', pourquoi: 'le site est proche d’un captage d’eau potable : condition du permis.', qui: 'Études (ETD) et SQEO', rappel: 'conducteurs, chauffeurs des toupies' },
    { date: 'Nov. 2026', jalon: 'J05 · Comité commercial', titre: '0,85 parking par logement et 1 067 places vélos', eng: 'mobilite', pourquoi: 'quartier peu accessible aux voitures, conforme à l’ambition mobilité vendue aux acquéreurs.', qui: 'comité commercial', rappel: 'gestionnaires, bureau d’études' },
    { date: 'Févr. 2026', jalon: 'J04 · AP INNO', titre: 'Aucune énergie fossile dans le quartier', eng: 'energie', pourquoi: 'aligné sur le plan de réduction CO₂ de Thomas & Piron et l’objectif PEB A+.', qui: 'cellule INNO', rappel: 'techniques spéciales, achats' },
    { date: 'Avr. 2026', jalon: 'J04 · AP INNO', titre: 'Viser la certification WELL Community', eng: 'sante', pourquoi: 'santé des futurs habitants : qualité de l’air, matériaux peu émissifs, espaces de rencontre.', qui: 'cellule INNO', rappel: 'achats (fiches produits), architectes' }
  ];

  const kpis = [
    { k: 'briques', eng: 'ressources', l: 'Briques du site triées pour réemploi', v: 1150, max: 1600, unit: 'm²' },
    { k: 'arbres', eng: 'nature', l: 'Arbres conservés visibles au scan', v: 88, max: 89, unit: '' },
    { k: 'eau', eng: 'eau', l: 'Citernes d’eau de pluie posées', v: 2, max: 5, unit: '' },
    { k: 'velos', eng: 'mobilite', l: 'Emplacements vélos aux plans EXE', v: 1055, max: 1067, unit: '' }
  ];

  // Ce qui a changé pendant le week-end (briefing « Ma journée »)
  const changes = [
    { k: 'meteo', tag: 'Météo', quand: 'Dimanche', titre: 'Coulage de la dalle Villana avancé à mardi 7 h', impact: 'Forte pluie mercredi (25 mm). Créneau réservé à la centrale à béton, à confirmer avant 10 h.', roles: ['chef', 'conducteur', 'gestionnaire', 'soustraitant', 'direction', 'sqeo'] },
    { k: 'nature', tag: 'Sol et nature', quand: 'Samedi · drone', titre: 'Palettes stockées à 3 m de l’arbre n°47', impact: 'La zone de protection des racines (5 m) n’est pas respectée. À déplacer aujourd’hui.', roles: ['chef', 'architecte', 'sqeo', 'direction', 'marketing'] },
    { k: 'eau', tag: 'Eau', quand: 'Samedi · drone', titre: 'Lavage de toupie hors de l’aire étanche', impact: 'Risque pour le captage d’eau potable voisin. Consigne à rappeler aux chauffeurs.', roles: ['chef', 'conducteur', 'sqeo', 'soustraitant', 'direction'] },
    { k: 'ressources', tag: 'Ressources', quand: 'Vendredi', titre: 'Brique neuve « équivalente » proposée pour la façade des lofts', impact: 'Le réemploi promis aux acquéreurs ne serait plus tenu. En attente d’arbitrage : ne pas commander.', roles: ['architecte', 'gestionnaire', 'acheteur', 'conducteur', 'direction', 'marketing', 'be'] },
    { k: 'mobilite', tag: 'Mobilité', quand: 'Vendredi', titre: 'Le local vélos des maisons Villana passe de 92 à 80 places', impact: 'Il manque 12 emplacements par rapport à l’engagement vendu aux clients.', roles: ['gestionnaire', 'be', 'direction'] },
    { k: 'planning', tag: 'Planning', quand: 'Dimanche', titre: 'Le comité technique est déplacé au jeudi 16 septembre', impact: 'Les plans de la Place Minérale y seront présentés.', roles: ['architecte', 'be', 'gestionnaire'] },
    { k: 'energie', tag: 'Énergie', quand: 'Vendredi', titre: 'Note ACV de la variante de châssis bois-alu publiée', impact: '−31 % de carbone sur 60 ans pour le Bât. C. Décision attendue avant la commande du 30/09.', roles: ['be', 'acheteur', 'architecte', 'direction'] },
    { k: 'client2', tag: 'Sol et nature', quand: 'Samedi · drone', titre: 'Les nids d’hirondelles du Bât. B sont toujours protégés', impact: 'Preuve datée ajoutée au passeport durable.', roles: ['marketing'] }
  ];

  // ------------------------------------------------------------------
  // Profils
  // ------------------------------------------------------------------
  const groups = [
    { k: 'interne', l: 'Interne Thomas & Piron' },
    { k: 'externe', l: 'Partenaires externes' }
  ];

  const roles = [
    { k: 'chef', g: 'interne', l: 'Chef de chantier', who: 'Marc Dupuis', hi: 'Marc', focus: 'J', suggest: ['drone', 'coulage', 'arbres', 'eauSemaine'],
      eng: 'nature', rappel: 'Les 89 arbres conservés sont protégés : ni stockage ni passage d’engins à moins de 5 m. Samedi, le drone a vu des palettes à 3 m de l’arbre n°47, dans le Grand Jardin.', source: 'fiche engagement Sol et nature · plan d’installation de chantier v3',
      planning: [['07:30', 'Accueil des équipes et consignes', 'Base vie', 'rappelez la zone des arbres et l’aire de lavage.'], ['09:00', 'Déplacer les palettes de l’arbre n°47', 'Grand Jardin · chariot élévateur', ''], ['11:00', 'Visite avec l’architecte', 'Lofts et Grand Jardin', ''], ['14:00', 'Préparer le coffrage de la dalle Villana', 'Pour le coulage de mardi 7 h', '']],
      notif: { expr: 'alerte', title: 'Scan drone du week-end analysé', body: 'Avancement global : 34 % (+2 pts). 3 écarts détectés, dont des palettes trop proches de l’arbre n°47. Le coulage Villana est avancé à mardi 7 h. 4 tâches pour vous aujourd’hui.', stats: [['34 %', 'Avancement'], ['3', 'Écarts'], ['4', 'Tâches']] } },
    { k: 'conducteur', g: 'interne', l: 'Conducteur de travaux', who: 'Antoine Renard', hi: 'Antoine', focus: 'F', suggest: ['coulage', 'eauSemaine', 'drone', 'briques'],
      eng: 'eau', rappel: 'Le quartier est proche d’un captage d’eau potable. Aucun lavage de toupie ni stockage d’hydrocarbures en dehors de l’aire étanche. Samedi, le drone a repéré un lavage hors zone près de la rue Villana.', source: 'fiche engagement Eau · plan d’installation de chantier v3 · consigne SQEO',
      planning: [['08:00', 'Réunion de chantier hebdo', 'Base vie · tous les lots', ''], ['10:00', 'Confirmer le coulage de mardi', 'Centrale à béton et équipe gros œuvre', 'le créneau de 7 h est déjà réservé, il suffit de le confirmer.'], ['13:30', 'Rappel de la consigne eau', 'Aux 3 sous-traitants concernés', 'le drone a photographié la zone : photo jointe au rappel.'], ['15:00', 'Commander les étais', 'Dalle Villana · 40 unités', '']],
      notif: { expr: 'concentre', title: 'Génie a adapté votre semaine', body: 'Pluie de 25 mm annoncée mercredi : coulage de la dalle Villana avancé à mardi 7 h, à confirmer avant 10 h. Le drone a repéré un lavage de toupie hors aire étanche.', stats: [['Mar. 7 h', 'Coulage'], ['3', 'Écarts'], ['5', 'Tâches']] } },
    { k: 'gestionnaire', g: 'interne', l: 'Gestionnaire de chantier', who: 'Sophie Martin', hi: 'Sophie', focus: 'A', suggest: ['briquesWhy', 'velos', 'engagements', 'coulage'],
      eng: 'mobilite', rappel: 'La brochure de vente promet 1 067 emplacements vélos. Depuis la directive européenne EmpCo, toute promesse durable doit être prouvée. Les plans d’exécution de vendredi n’en comptent plus que 1 055.', source: 'plaquette de pré-commercialisation · plans EXE du 10/09',
      planning: [['09:30', 'Arbitrage sur la brique', 'Avec la cellule INNO et les achats', 'en 2025, un cas similaire avait été refusé pour garder le récit « mémoire du site ».'], ['11:00', 'Valider les factures d’août', '14 factures en attente', ''], ['14:00', 'Solution pour les 12 places vélos', 'Avec le bureau d’études', 'le local du bloc co-living a 15 m² libres dans les plans actuels.'], ['16:30', 'Point hebdo de l’équipe', 'Visio · 30 min', '']],
      notif: { expr: 'alerte', title: '2 promesses clients à protéger', body: 'Une brique « équivalente » menace le réemploi promis sur les lofts, et les plans EXE ne comptent plus que 1 055 places vélos sur 1 067. Arbitrage à 9 h 30.', stats: [['450 m²', 'Briques manquantes'], ['−12', 'Places vélos'], ['3', 'Tâches']] } },
    { k: 'be', g: 'interne', l: 'Bureau d’études', who: 'Lucas Martin', hi: 'Lucas', focus: 'C', suggest: ['chassis', 'velos', 'peb', 'engagements'],
      eng: 'energie', rappel: 'Engagement Énergie-climat : l’impact carbone de chaque variante est calculé sur 60 ans. La variante de châssis bois-alu doit être tranchée avant la commande du 30 septembre.', source: 'note ACV BE-C-027 · cahier des charges lot 05',
      notif: { expr: 'concentre', title: 'Deux arbitrages techniques', body: 'La note ACV de la variante de châssis attend votre validation (−31 % de CO₂), et il faut trouver 12 places vélos pour les maisons Villana.', stats: [['−31 %', 'CO₂ variante'], ['−12', 'Places vélos'], ['2', 'Tâches']] } },
    { k: 'acheteur', g: 'interne', l: 'Acheteur', who: 'Nadia Wouters', hi: 'Nadia', focus: 'A', suggest: ['briques', 'chassis', 'briquesWhy', 'arbres'],
      eng: 'ressources', rappel: 'Ne commandez pas la brique neuve « équivalente » proposée pour les lofts : le réemploi de 1 600 m² de briques du site est une promesse écrite dans la brochure de vente.', source: 'fiche engagement Ressources · décision AP INNO (juin 2026)',
      notif: { expr: 'alerte', title: 'Commande à suspendre', body: 'Brique « équivalente » pour les lofts : en arbitrage ce matin, ne pas commander. Il manque 450 m² de briques de réemploi : 2 filières locales à consulter.', stats: [['1 150 m²', 'Triés'], ['450 m²', 'Manquants'], ['3', 'Tâches']] } },
    { k: 'sqeo', g: 'interne', l: 'Contrôle qualité SQEO', who: 'Inès Dupont', hi: 'Inès', focus: 'F', suggest: ['drone', 'eauSemaine', 'arbres', 'peb'],
      eng: 'eau', rappel: 'L’aire de lavage étanche est une condition du permis (captage d’eau potable voisin). Le lavage repéré samedi doit faire l’objet d’une fiche SQEO.', source: 'permis J09 · consigne SQEO environnement',
      notif: { expr: 'concentre', title: '3 écarts à documenter', body: 'Le scan du week-end a produit 3 écarts (arbre n°47, lavage de toupie, briques). Une fiche SQEO est à ouvrir pour l’écart Eau.', stats: [['3', 'Écarts'], ['1', 'Fiche à ouvrir'], ['4', 'Tâches']] } },
    { k: 'marketing', g: 'interne', l: 'Marketing / commercial', who: 'Camille Lemaire', hi: 'Camille', focus: 'B', suggest: ['argLofts', 'engagements', 'briquesWhy', 'plage'],
      eng: 'ressources', rappel: 'Depuis la directive EmpCo, une promesse durable non prouvée est un risque juridique. La brique de réemploi des lofts est en arbitrage : ne la mettez pas en avant cette semaine.', source: 'charte de communication responsable (fictive) · directive EmpCo',
      notif: { expr: 'neutre', title: 'Preuves à jour, une prudence', body: 'Nouvelle preuve publiable : les nids d’hirondelles du Bât. B sont protégés. Prudence sur la brique de réemploi des lofts, en arbitrage aujourd’hui.', stats: [['1', 'Preuve publiable'], ['1', 'Sujet sensible'], ['2', 'Tâches']] } },
    { k: 'direction', g: 'interne', l: 'Direction', who: 'Direction de projet', hi: 'l’équipe de direction', focus: 'A', suggest: ['engagements', 'drone', 'briquesWhy', 'chassis'],
      eng: 'ressources', rappel: '5 engagements sur 6 vérifiés par le scan. Deux promesses vendues aux clients sont menacées : briques de réemploi (lofts) et places vélos (Villana).', source: 'tableau de suivi des engagements · scan drone du 11/09',
      notif: { expr: 'concentre', title: 'Synthèse de la semaine', body: 'Avancement 34 % (+2 pts). 3 écarts, 5 engagements sur 6 vérifiés. Deux promesses clients à arbitrer : briques des lofts et places vélos.', stats: [['34 %', 'Site'], ['5/6', 'Vérifiés'], ['2', 'Arbitrages']] } },
    { k: 'soustraitant', g: 'externe', l: 'Sous-traitant', who: 'Béton Mosan SRL (fictif)', hi: 'l’équipe Béton Mosan', focus: 'F', suggest: ['coulage', 'eauSemaine', 'acces', 'drone'],
      eng: 'eau', rappel: 'Lavage des toupies uniquement sur l’aire étanche (entrée nord). Samedi, des traces de lavage ont été photographiées hors zone près de la rue Villana.', source: 'plan d’installation de chantier v3 · consigne SQEO',
      notif: { expr: 'alerte', title: 'Coulage avancé + consigne eau', body: 'Le coulage de la dalle Villana passe à mardi 7 h (pluie mercredi). Rappel : lavage des toupies uniquement sur l’aire étanche. Photo du drone jointe.', stats: [['Mar. 7 h', 'Coulage'], ['1', 'Consigne'], ['2', 'Tâches']] } },
    { k: 'architecte', g: 'externe', l: 'Architecte', who: 'Julie Lambert', hi: 'Julie', focus: 'A', suggest: ['briquesWhy', 'briques', 'chassis', 'drone'],
      eng: 'ressources', rappel: 'Vous finalisez aujourd’hui la façade des lofts du bâtiment militaire. Promesse faite aux clients : 1 600 m² de briques du site réemployées sur ce bâtiment. Le scan de samedi compte environ 1 150 m² triés et stockés : il en manque encore.', source: 'fiche engagement Ressources · décision AP INNO · scan drone du 11/09',
      planning: [['09:00', 'Revue de la façade des lofts', 'Avec le bureau d’études · salle 2', 'ne validez pas la brique « équivalente » sans l’accord de la cellule INNO.'], ['11:00', 'Visite du chantier avec Marc', 'Lofts et Grand Jardin', ''], ['14:00', 'Plans de la Place Minérale (v4)', 'Pour le comité de jeudi', ''], ['16:30', 'Point hebdo de l’équipe', 'Visio · 30 min', '']],
      notif: { expr: 'concentre', title: 'Façade des lofts : vigilance', body: 'Une brique neuve « équivalente » est proposée pour la façade des lofts, alors qu’il manque 450 m² de briques de réemploi. Ne validez pas sans la cellule INNO.', stats: [['1 150 m²', 'Triés'], ['450 m²', 'Manquants'], ['3', 'Tâches']] } }
  ];

  // ------------------------------------------------------------------
  // Tâches générées à partir du scan du week-end
  // ------------------------------------------------------------------
  const tasks = [
    { id: 't1', prio: 'haute', status: 'a-faire', eng: 'nature', photo: 'trees', b: 'J',
      title: 'Écart n°1 — déplacer les palettes stockées près de l’arbre n°47',
      detail: 'Le scan de samedi place des palettes à 3 m du tronc de l’arbre n°47 (Grand Jardin). La zone de protection des racines est de 5 m : déplacer les palettes et rebaliser le périmètre.',
      resp: 'Marc Dupuis · chef de chantier', due: 'Aujourd’hui, 09:00',
      roles: ['chef', 'conducteur', 'sqeo'] },
    { id: 't2', prio: 'haute', status: 'a-faire', eng: 'eau', photo: 'waste', b: 'F',
      title: 'Écart n°2 — lavage de toupie hors de l’aire étanche (rue Villana)',
      detail: 'Traces de laitance photographiées au nord de la rue Villana. Le site est proche d’un captage d’eau potable : rappeler la consigne aux 3 sous-traitants concernés, photo du drone jointe.',
      resp: 'Antoine Renard · conducteur de travaux', due: 'Aujourd’hui, 13:30',
      roles: ['chef', 'conducteur', 'sqeo', 'soustraitant'] },
    { id: 't3', prio: 'haute', status: 'en-cours', eng: 'ressources', photo: 'facade', b: 'A',
      title: 'Écart n°3 — arbitrer la brique « équivalente » proposée pour les lofts',
      detail: '1 150 m² de briques du site triés sur 1 600 m² promis. Le fournisseur propose une brique neuve moins chère : le réemploi promis aux acquéreurs ne serait plus tenu. Arbitrage avec la cellule INNO.',
      resp: 'Sophie Martin · gestionnaire de chantier', due: 'Aujourd’hui, 09:30',
      roles: ['gestionnaire', 'architecte', 'acheteur', 'direction', 'conducteur'] },
    { id: 't4', prio: 'haute', status: 'a-faire', eng: 'sante', photo: 'slab', b: 'F',
      title: 'Confirmer le coulage de la dalle Villana mardi à 7 h',
      detail: 'Génie a avancé le coulage à cause des 25 mm de pluie annoncés mercredi. Le créneau de 7 h est réservé à la centrale : il suffit de confirmer avant 10 h.',
      resp: 'Antoine Renard · conducteur de travaux', due: 'Aujourd’hui, 10:00',
      roles: ['conducteur', 'chef', 'soustraitant'] },
    { id: 't5', prio: 'moyenne', status: 'a-faire', eng: 'nature', photo: 'trees', b: 'J',
      title: 'Arbre n°62 masqué par un échafaudage : vérifier son état',
      detail: '88 arbres conservés visibles sur 89. Un contrôle visuel au pied de l’arbre est demandé avant le prochain vol de samedi.',
      resp: 'Marc Dupuis · chef de chantier', due: 'Avant samedi',
      roles: ['chef', 'sqeo'] },
    { id: 't6', prio: 'haute', status: 'a-faire', eng: 'eau', photo: 'tank', b: 'F',
      title: 'Ouvrir la fiche SQEO de l’écart Eau (lavage hors zone)',
      detail: 'La photo du drone, la localisation et l’heure sont déjà jointes. La fiche servira de preuve que l’écart a été traité.',
      resp: 'Inès Dupont · contrôle qualité SQEO', due: 'Aujourd’hui, 16:00',
      roles: ['sqeo'] },
    { id: 't7', prio: 'haute', status: 'a-faire', eng: 'energie', photo: 'window', b: 'C',
      title: 'Valider la variante de châssis bois-alu (note ACV BE-C-027)',
      detail: 'La variante réduit l’impact carbone des menuiseries de 31 % sur 60 ans (−82 t CO₂e pour le Bât. C), pour un surcoût de 6 %. Décision attendue avant la commande du 30 septembre.',
      resp: 'Lucas Martin · bureau d’études', due: 'Vendredi 17/09',
      roles: ['be', 'acheteur', 'architecte', 'direction'] },
    { id: 't8', prio: 'haute', status: 'a-faire', eng: 'mobilite', photo: 'bikes', b: 'F',
      title: 'Retrouver 12 places vélos pour les maisons Villana',
      detail: 'Les plans EXE ne comptent plus que 1 055 places sur 1 067 promises. Piste de Génie : le local du bloc co-living a 15 m² libres dans les plans actuels.',
      resp: 'Sophie Martin · gestionnaire de chantier', due: 'Aujourd’hui, 14:00',
      roles: ['gestionnaire', 'be', 'direction'] },
    { id: 't9', prio: 'moyenne', status: 'a-faire', eng: 'ressources', photo: 'facade', b: 'A',
      title: 'Consulter 2 filières locales pour 450 m² de briques de réemploi',
      detail: 'Alternative à la brique neuve « équivalente » : des briques de réemploi d’autres démolitions de la région, dont la traçabilité est vérifiable.',
      resp: 'Nadia Wouters · acheteuse', due: 'Mercredi 15/09',
      roles: ['acheteur'] },
    { id: 't10', prio: 'moyenne', status: 'a-faire', eng: 'nature', photo: 'nest', b: 'B',
      title: 'Publier la preuve « nids d’hirondelles protégés »',
      detail: 'Photo drone datée du 11/09 et suivi ornithologique : une preuve publiable, conforme à la directive EmpCo.',
      resp: 'Camille Lemaire · marketing', due: 'Cette semaine',
      roles: ['marketing'] },
    { id: 't11', prio: 'haute', status: 'a-faire', eng: 'ressources', photo: 'facade', b: 'A',
      title: 'Retirer la brique de réemploi des supports de vente cette semaine',
      detail: 'Tant que l’arbitrage n’est pas rendu, l’argument « 1 600 m² de briques réemployées » ne doit pas être mis en avant.',
      resp: 'Camille Lemaire · marketing', due: 'Aujourd’hui',
      roles: ['marketing'] },
    { id: 't12', prio: 'moyenne', status: 'a-faire', eng: 'energie', photo: 'roof', b: 'C',
      title: 'Signer le rapport de suivi des engagements (septembre)',
      detail: '5 engagements sur 6 vérifiés, 3 écarts traités ou en cours, 2 arbitrages. Chiffres consolidés et sources jointes.',
      resp: 'Direction de projet', due: 'Vendredi 17/09',
      roles: ['direction'] }
  ];

  // ------------------------------------------------------------------
  // Base de connaissance du chat (réponses sourcées)
  // ------------------------------------------------------------------
  const answers = {
    intro: {
      q: 'C’est quoi ce projet en 3 phrases ?',
      kw: ['projet', '3 phrases', 'résumé', 'resume', 'c’est quoi', "c'est quoi", 'présente'],
      expr: 'content',
      a: 'Le Quartier du Génie transforme l’ancienne caserne du Génie à Jambes (9 ha) en un quartier de <b>445 équivalents-logements</b>, avec une place, un grand jardin et une promenade le long de la Meuse.<br>Thomas & Piron y a pris <b>6 engagements durables</b> : énergie, ressources, eau, sol et nature, santé et mobilité.<br>Mon rôle : que personne ne les oublie, de l’étude jusqu’à la remise des clés.',
      src: ['Fiche projet', 'Passeport durable — cahier des charges']
    },
    drone: {
      q: 'Qu’a vu le drone ce week-end ?',
      kw: ['drone', 'scan', 'week-end', 'weekend', 'écart', 'ecart', 'samedi', 'vu'],
      expr: 'alerte',
      a: 'Avancement global : <b>34 % (+2 points)</b>.<br><br><b>3 écarts</b> :<br>① palettes à 3 m de l’<b>arbre n°47</b> (zone protégée : 5 m) ;<br>② <b>lavage de toupie</b> hors de l’aire étanche, rue Villana ;<br>③ <b>briques de réemploi</b> encore insuffisantes pour les lofts (1 150 m² sur 1 600 m²).<br><br>J’ai prévenu les personnes concernées et ajouté les tâches à leur planning de lundi.',
      src: ['Scan drone du 11/09/2027', 'Rapport d’écarts n°37']
    },
    coulage: {
      q: 'Pourquoi as-tu avancé le coulage à mardi ?',
      kw: ['coulage', 'mardi', 'pluie', 'météo', 'meteo', 'dalle', 'planning', 'avancé'],
      expr: 'concentre',
      a: '<b>Météo</b> : 25 mm de pluie annoncés mercredi. Un béton coulé sous une pluie forte risque des défauts de surface.<br><br><b>Mardi</b> est sec, la centrale à béton a un créneau à 7 h, et l’équipe gros œuvre est disponible (les lofts n’en ont pas besoin mardi).<br>J’ai déplacé les travaux intérieurs des lofts à mercredi : ils ne dépendent pas de la météo. <b>Délai global inchangé.</b>',
      src: ['Prévisions IRM du 12/09/2027', 'Planning EXE v18', 'Disponibilités des équipes']
    },
    briquesWhy: {
      q: 'Pourquoi garde-t-on les briques du site ?',
      kw: ['pourquoi', 'garde', 'brique', 'mémoire', 'memoire'],
      expr: 'neutre',
      a: 'C’est l’engagement 2 « <b>Ressources</b> » : 1 600 m² de briques de la caserne réemployées sur les lofts.<br>Cela a été décidé lors de l’<b>AP INNO (juin 2026)</b> pour réduire le carbone et garder la mémoire militaire du site. C’est écrit dans la brochure : c’est donc une <b>promesse aux clients</b>, qu’on doit pouvoir prouver.<br><br>Aujourd’hui : environ <b>1 150 m² triés</b> selon le scan drone de samedi.',
      src: ['Note AP INNO / COED, juin 2026', 'Fiche engagement Ressources', 'Scan drone du 11/09/2027']
    },
    briques: {
      q: 'Combien de briques du site ont été réemployées sur le bâtiment des lofts ?',
      kw: ['combien', 'brique', 'réemploi', 'reemploi', 'lofts', 'réemployées'],
      expr: 'neutre',
      a: 'Sur le <b>bâtiment A (lofts)</b>, <b>1 150 m²</b> de briques de la caserne sont triés sur 2 aires. <b>380 m²</b> sont déjà reposés sur la façade avant, le reste attend la façade arrière, démontée cette semaine.<br><br>Il manque <b>450 m²</b> pour tenir les 1 600 m² promis. Deux options sont à l’étude : des filières de réemploi locales, ou la brique neuve « équivalente » proposée par le fournisseur, <b>qui romprait la promesse</b>.',
      src: ['Scan drone du 11/09/2027', 'Inventaire réemploi RE-04, 08/09/2027']
    },
    peb: {
      q: 'Mon logement est-il PEB A+ et comment le prouver ?',
      kw: ['peb', 'a+', 'énergie', 'energie', 'prouver', 'performance'],
      expr: 'neutre',
      a: 'Oui, votre appartement <b>C-3.04</b> est conçu pour la classe <b>PEB A+</b> : la déclaration initiale donne <b>38 kWh/m².an</b>, sans aucune énergie fossile (pompe à chaleur et panneaux photovoltaïques).<br><br>La preuve se construit en 3 étapes :<br>① déclaration PEB initiale : <span class="tag tag--ok">faite</span><br>② contrôle de l’isolation et test d’étanchéité à l’air (fin du gros œuvre, 2028) : <span class="tag tag--wip">en cours</span><br>③ certificat PEB définitif, remis avec les clés : <span class="tag tag--todo">à venir</span><br><br>Tout est rangé dans votre <b>passeport durable</b>.',
      src: ['Déclaration PEB initiale DPI-C-0304, 02/09/2026', 'Fiche SQEO n°141 — isolation toiture C1, 06/09/2027']
    },
    plage: {
      q: 'Quand la promenade Plage sera-t-elle accessible ?',
      kw: ['plage', 'promenade', 'meuse', 'accessible', 'ouverture'],
      expr: 'content',
      a: 'La promenade « Plage » (≈ 16 000 m² le long de la Meuse) ouvrira en <b>deux temps</b> :<br>• <b>tronçon nord</b> (base nautique → Place Minérale) : <b>printemps 2029</b>, après les plantations ;<br>• <b>tronçon sud</b> : <b>été 2029</b>.<br><br>Aujourd’hui, les zones d’infiltration de l’eau de pluie sont piquetées (6 %, légèrement en avance).',
      src: ['Planning général rév. 18, 03/09/2027', 'Scan drone du 11/09/2027']
    },
    chassis: {
      q: 'Quel est l’impact carbone de la variante de châssis proposée ?',
      kw: ['châssis', 'chassis', 'carbone', 'variante', 'co2', 'menuiserie'],
      expr: 'concentre',
      a: 'La variante <b>bois-aluminium</b> (à la place du PVC triple vitrage) a été calculée sur <b>60 ans</b>, comme le prévoit l’engagement Énergie-climat :<br><br><table class="mini"><tr><th></th><th>PVC (base)</th><th>Bois-alu</th></tr><tr><td>kg CO₂e / m² de châssis</td><td>142</td><td><b>98</b></td></tr><tr><td>Bât. C (1 860 m²)</td><td>264 t</td><td><b>182 t</b></td></tr><tr><td>Coût</td><td>réf.</td><td>+6 %</td></tr></table><br>Soit <b>−31 % (−82 t CO₂e)</b>. La performance thermique (Uw = 0,8) est identique : le PEB A+ n’est pas affecté.',
      src: ['Note ACV BE-C-027 (méthode TOTEM), 10/09/2027', 'Cahier des charges lot 05 — menuiseries ext., art. 5.3']
    },
    eauSemaine: {
      q: 'Où en est l’engagement Eau cette semaine ?',
      kw: ['eau', 'citerne', 'infiltration', 'toupie', 'lavage', 'captage'],
      expr: 'alerte',
      a: 'L’engagement <b>Eau</b> est en <b>écart</b> cette semaine :<br>• <b>2 citernes sur 5</b> sont posées (650 m³ promis au total) ;<br>• le drone a repéré un <b>lavage de toupie hors de l’aire étanche</b>, rue Villana. Le site est proche d’un captage d’eau potable : c’est une condition du permis.<br><br>Une fiche SQEO est ouverte et la consigne est rappelée aux sous-traitants aujourd’hui.',
      src: ['Scan drone du 11/09/2027', 'Permis J09 — conditions environnementales', 'Plan d’installation de chantier v3']
    },
    engagements: {
      q: 'Où en est-on sur les 6 engagements durables ?',
      kw: ['engagement', 'durable', 'bilan', 'synthèse', 'synthese', 'six', '6'],
      expr: 'concentre',
      a: 'Le scan de samedi a vérifié <b>5 engagements sur 6</b> (l’énergie n’est pas encore mesurable) :<br><span class="tag tag--ok">Conforme</span> Santé, Mobilité (emprises)<br><span class="tag tag--wip">À surveiller</span> Ressources, Sol et nature<br><span class="tag tag--bad">Écart</span> Eau<br><br>Deux promesses vendues aux clients sont à arbitrer : les <b>briques de réemploi</b> des lofts et les <b>places vélos</b> (1 055 aux plans EXE sur 1 067).',
      src: ['Tableau de suivi des engagements, 12/09/2027', 'Scan drone du 11/09/2027']
    },
    argLofts: {
      q: 'Quels arguments durables mettre en avant pour les lofts ?',
      kw: ['argument', 'vente', 'commercial', 'marketing', 'communication'],
      expr: 'neutre',
      a: 'Cette semaine, mettez en avant des preuves <b>déjà acquises</b> :<br>① <b>un bâtiment militaire conservé</b> : la structure est réemployée au lieu d’être démolie ;<br>② <b>les nids d’hirondelles protégés</b> (photo drone datée du 11/09).<br><br><b>Prudence</b> sur « 1 600 m² de briques réemployées » : l’arbitrage est en cours. Depuis la directive EmpCo, une promesse non prouvée est un risque.',
      src: ['Scan drone du 11/09/2027', 'Charte de communication responsable (fictive)']
    },
    visite: {
      q: 'Quand pourrai-je visiter mon logement ?',
      kw: ['visite', 'visiter', 'voir'],
      expr: 'content',
      a: 'Une <b>visite de chantier sécurisée</b> est organisée le <b>samedi 25 septembre</b> (10:00 ou 11:30). Vous verrez votre étage, mais pas encore les cloisons.<br><br>La visite « logement fini » (pré-réception) est prévue au <b>printemps 2029</b>. Je vous ai ajouté une tâche pour réserver votre créneau.',
      src: ['Planning des visites acquéreurs, 06/09/2027']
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
      a: 'La brochure promet <b>1 067 emplacements vélos</b>. Pour être transparent : les plans d’exécution de vendredi n’en comptent que <b>1 055</b>. Le local des maisons Villana est passé de 92 à 80 places, et une solution est étudiée cette semaine.<br><br>Également : voitures partagées, bornes électriques, et <b>0,85 place de parking par logement</b>.',
      src: ['Plaquette de pré-commercialisation', 'Plans EXE du 10/09/2027']
    },
    taxonomie: {
      q: 'Quelles preuves environnementales sont disponibles pour mon investissement ?',
      kw: ['taxonomie', 'investissement', 'rendement', 'valeur', 'esg', 'investisseur'],
      expr: 'neutre',
      a: 'Je ne donne pas d’avis financier, mais voici les <b>preuves vérifiables</b> disponibles aujourd’hui :<br>• PEB A+ visé (déclarations initiales déposées pour 100 % des lots) ;<br>• ACV carbone sur 60 ans, par bâtiment ;<br>• 88 arbres conservés visibles sur 89 (scan du 11/09) ;<br>• 2 citernes d’eau de pluie sur 5 posées.<br><br>Le rapport ESG du T3 les rassemble avec leurs sources.',
      src: ['Rapport ESG T3 2027 (fictif)', 'Tableau de suivi des engagements']
    },
    arbres: {
      q: 'Les arbres du site sont-ils bien protégés ?',
      kw: ['arbre', 'planter', 'plantation', 'jardin', 'nature', 'hirondelle', 'protégé'],
      expr: 'alerte',
      a: 'Presque tous. Le scan de samedi voit <b>88 arbres conservés sur 89</b> : l’arbre <b>n°62</b> est masqué par un échafaudage (contrôle demandé). Des palettes sont stockées à <b>3 m de l’arbre n°47</b>, alors que la zone protégée est de 5 m : elles sont déplacées ce matin.<br><br>Les <b>373 arbres</b> à planter le seront à partir de l’automne 2028.',
      src: ['Scan drone du 11/09/2027', 'Inventaire arboré + PV de protection, 15/03/2026']
    },
    acces: {
      q: 'Quels sont les accès et horaires du chantier aujourd’hui ?',
      kw: ['accès', 'acces', 'horaire', 'livraison', 'grue'],
      expr: 'neutre',
      a: 'Chantier ouvert de <b>7:00 à 17:30</b>. Livraisons par l’<b>entrée nord</b>, créneaux de 30 minutes à réserver. L’<b>aire de lavage étanche</b> des toupies est à l’entrée nord : aucun lavage ailleurs. Mardi, accès réservé aux toupies de 6:45 à 9:00 (coulage Villana).',
      src: ['Plan d’installation de chantier v3', 'Planning EXE v18']
    },
    eauUsage: {
      q: 'Comment sera utilisée l’eau de pluie récupérée ?',
      kw: ['eau', 'pluie', 'citerne', 'usage', 'règlement'],
      expr: 'neutre',
      a: 'Les <b>650 m³</b> de citernes alimenteront les <b>WC des logements</b> et l’<b>arrosage des jardins</b>. Le surplus s’infiltre sur place grâce aux noues. Pour le Bât. A : une citerne de 80 m³ avec un compteur dédié, utile pour le suivi en copropriété.',
      src: ['Cahier des charges lot 12 — eaux pluviales', 'Note technique gestion des eaux, 2026']
    },
    prix: {
      q: 'Quel est le prix d’un logement ou d’un parking ?',
      kw: ['prix', 'tarif', 'coûte', 'coute', 'coût', 'cout', 'loyer'],
      expr: 'neutre',
      a: 'Les prix et conditions de vente ne font pas partie de la base technique du projet sur laquelle je m’appuie : je préfère ne pas vous donner un chiffre approximatif.<br><br>Je transmets votre question à l’équipe commerciale, qui vous répondra sous 48 h avec une offre à jour.',
      src: ['Périmètre de la base Génie : plans, BIM, cahiers des charges, contrôles et rapports de chantier']
    }
  };

  const fallback = {
    expr: 'concentre',
    a: 'Je ne trouve pas de réponse fiable à cette question dans la base du projet. Je préfère ne rien inventer : je l’ai transmise à l’équipe concernée, qui vous répondra sous 48 h.',
    src: ['Aucune source correspondante — question transmise au service concerné']
  };

  // ------------------------------------------------------------------
  // Passeports durables
  // ------------------------------------------------------------------
  const D = (t, d, k) => ({ t, d, k });
  const basePassport = {
    energie: [
      { l: 'Classe PEB', target: 'A+', value: 'Calcul : 38 kWh/m².an', s: 'encours', doc: D('Déclaration PEB initiale', '02/09/2026', 'doc') },
      { l: 'Chauffage sans énergie fossile', target: 'PAC + photovoltaïque', value: 'PAC collective commandée', s: 'encours', doc: D('Bon de commande PAC — lot techniques', '18/06/2027', 'doc') },
      { l: 'Isolation de toiture', target: 'U ≤ 0,15 W/m²K', value: 'U = 0,13 W/m²K mesuré', s: 'prouve', doc: D('Fiche SQEO n°141 — isolation toiture', '06/09/2027', 'cert') },
      { l: 'Impact carbone sur 60 ans', target: '≤ 650 kg CO₂e/m²', value: '612 kg CO₂e/m² (ACV phase PRO)', s: 'encours', doc: D('Note ACV BE-C-019 (TOTEM)', '12/06/2026', 'doc') }
    ],
    ressources: [
      { l: 'Briques de réemploi en façade', target: '38 m²', value: 'Réservées dans le stock RE-04', s: 'encours', doc: D('Photo drone, aires de tri des briques', '11/09/2027', 'photo') },
      { l: 'Déchets de chantier valorisés', target: '≥ 90 %', value: '93 % à fin août', s: 'encours', doc: D('Registre de traçabilité des déchets', '06/09/2027', 'doc') }
    ],
    eau: [
      { l: 'Citerne d’eau de pluie du bâtiment', target: '110 m³', value: 'Commandée — pose prévue au T4 2027', s: 'promis', doc: null },
      { l: 'Infiltration des eaux de toiture', target: '100 % sur site', value: 'Zones d’infiltration piquetées', s: 'encours', doc: D('Photo drone, promenade « Plage »', '11/09/2027', 'photo') }
    ],
    nature: [
      { l: 'Arbres conservés sur le site', target: '89', value: '88 visibles au scan · n°62 masqué', s: 'encours', doc: D('Scan drone — inventaire des arbres', '11/09/2027', 'photo') },
      { l: 'Arbres plantés', target: '373', value: '0 / 373 — plantations dès l’automne 2028', s: 'promis', doc: null },
      { l: 'Pleine terre de l’îlot', target: '≥ 28 %', value: '31 % au plan d’implantation', s: 'prouve', doc: D('Permis d’urbanisme — plan d’implantation', '15/09/2026', 'cert') }
    ],
    sante: [
      { l: 'Certification WELL Community', target: 'Bronze visé', value: 'Pré-évaluation réalisée', s: 'encours', doc: D('Pré-évaluation WELL (fictive)', '11/04/2027', 'doc') },
      { l: 'Matériaux faiblement émissifs', target: 'Classe A+ (COV)', value: 'Fiches produits en cours de collecte', s: 'promis', doc: null }
    ],
    mobilite: [
      { l: 'Emplacements vélos réservés', target: '2 places', value: 'Local vélos niveau 0 — en gros œuvre', s: 'encours', doc: D('Plans EXE du local vélos', '10/09/2027', 'doc') },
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
    { id: 'C-3.04', kind: 'Appartement', label: 'Appartement C-3.04', sub: '3 chambres · 94 m² · aile C1, 3e étage · terrasse sud', b: 'C', keys: 'T2 2029',
      p: variant({
        'energie.0': { doc: D('Déclaration PEB initiale DPI-C-0304', '02/09/2026', 'doc') },
        'energie.2': { doc: D('Fiche SQEO n°141 — isolation toiture C1', '06/09/2027', 'cert') }
      }) },
    { id: 'A-L12', kind: 'Loft', label: 'Loft A-12', sub: '128 m² · ancien bâtiment militaire rénové · double hauteur', b: 'A', keys: 'T4 2028',
      p: variant({
        'energie.2': { value: 'Isolation par l’intérieur en cours', s: 'encours', doc: null },
        'ressources.0': { l: 'Briques de réemploi (façades A)', target: '1 600 m²', value: '1 150 m² triés · 380 m² reposés · arbitrage en cours', s: 'encours', doc: D('Scan drone — aires de tri des briques', '11/09/2027', 'photo') },
        'ressources.1': { l: 'Bâtiment militaire conservé', target: 'Structure d’origine', value: 'Structure et façade avant conservées', s: 'prouve', doc: D('Rapport de stabilité — conservation', '22/02/2026', 'cert') },
        'eau.0': { target: '80 m³', value: 'Posée et raccordée', s: 'prouve', doc: D('PV de pose citerne A', '29/07/2027', 'cert') },
        'mobilite.0': { l: 'Local vélos des lofts', target: '48 places', value: 'Emprise conforme au scan', s: 'encours', doc: D('Scan drone du 11/09', '11/09/2027', 'photo') }
      }) },
    { id: 'B-2.11', kind: 'Co-living', label: 'Unité co-living B-2.11', sub: '24 m² privatifs · 380 m² d’espaces partagés · Bât. B rénové', b: 'B', keys: 'T3 2028',
      p: variant({
        'ressources.0': { l: 'Bâtiment militaire conservé', target: 'Charpente d’origine', value: 'Charpente d’origine conservée', s: 'prouve', doc: D('Photo drone — toiture déposée', '11/09/2027', 'photo') },
        'nature.2': { l: 'Nids d’hirondelles protégés', target: 'Toiture Bât. B', value: 'Toujours en place au scan du 11/09', s: 'prouve', doc: D('Photo drone datée — nids', '11/09/2027', 'photo') },
        'mobilite.0': { l: 'Local vélos partagé', target: '96 places', value: 'Emprise conforme au scan', s: 'encours' }
      }) },
    { id: 'F-07', kind: 'Maison', label: 'Maison F-07', sub: '4 chambres · 156 m² · jardin privatif 120 m² · rue Villana', b: 'F', keys: 'T1 2029',
      p: variant({
        'energie.2': { value: 'Toiture non commencée', s: 'promis', doc: null },
        'eau.0': { l: 'Citerne individuelle', target: '10 m³', value: 'Prévue en phase abords', s: 'promis', doc: null },
        'nature.2': { l: 'Pleine terre de la parcelle', target: '≥ 47,5 %', value: '52 % au permis', s: 'prouve' },
        'mobilite.0': { l: 'Local vélos des maisons Villana', target: '92 places', value: '80 places aux plans EXE · solution à l’étude', s: 'encours', doc: D('Plans EXE du 10/09/2027', '10/09/2027', 'doc') }
      }) },
    { id: 'BAT-E', kind: 'Bâtiment', label: 'Bâtiment E — 88 logements', sub: '88 appartements dont 14 PMR · R+3 à R+6 · ≈ 7 400 m²', b: 'E', keys: 'T4 2029',
      p: variant({
        'energie.0': { value: '88 déclarations PEB initiales déposées', doc: D('Dossier PEB Bât. E (88 lots)', '15/10/2026', 'doc') },
        'energie.2': { value: 'Toiture non commencée', s: 'promis', doc: null },
        'ressources.0': { l: 'Briques de réemploi (socle)', target: '160 m²', value: 'Réservées dans le stock RE-04', s: 'encours' },
        'mobilite.0': { l: 'Emplacements vélos du bâtiment', target: '210 places', value: 'Local en fondations', s: 'encours' }
      }) }
  ];

  return { today, chain, lots, buildings, espaces, zones, deviations, site, engagements, engTrack, jalons, jalonNow, decisions, kpis, changes, groups, roles, tasks, answers, fallback, units };
})();
