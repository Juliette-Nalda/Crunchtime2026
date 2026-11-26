/* =========================================================
   GÉNIE — veille des prix des matériaux (données FICTIVES)
   Objectif : repérer quand une hausse de prix rend l'option
   durable plus chère que prévu et crée une tentation de
   revenir à une alternative moins chère… qui romprait un
   engagement promis aux clients.
   Prix unitaires relevés chaque mois (septembre 2026 → septembre 2027).
   ========================================================= */
(function (D) {
  const months = ['sept. 26', 'oct.', 'nov.', 'déc.', 'janv. 27', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept. 27'];

  const materials = [
    {
      k: 'briques', nom: 'Briques de réemploi', eng: 'ressources', unit: '€/m²', budget: 52, qty: 450, qtyUnit: 'm² restant à acheter',
      durable: { label: 'Brique de réemploi (filière locale)', s: [52, 52, 53, 54, 55, 57, 58, 60, 62, 64, 66, 67, 68] },
      alt: { label: 'Brique neuve « équivalente »', s: [42, 42, 41, 41, 41, 40, 40, 40, 40, 40, 40, 41, 41], why: 'Non conforme : l’engagement 2 promet 1 600 m² de briques du site réemployées.' },
      risk: 'eleve',
      menace: 'L’écart avec la brique neuve atteint 27 €/m². C’est ce qui pousse le fournisseur à proposer la brique « équivalente ». Si on cède, la promesse « 1 600 m² de briques réemployées », écrite dans la brochure de vente, n’est plus tenue.',
      propose: ['Réserver les 450 m² manquants auprès de 2 filières locales, à prix ferme jusqu’en juin 2028.', 'Financer le surcoût (≈ 7 200 €) avec l’économie réalisée sur les PAC et les panneaux photovoltaïques.', 'Rappeler la décision AP INNO de juin 2026 lors de l’arbitrage de ce matin.']
    },
    {
      k: 'chassis', nom: 'Châssis bois-alu', eng: 'energie', unit: '€/m²', budget: 610, qty: 1860, qtyUnit: 'm² pour le Bât. C',
      durable: { label: 'Châssis bois-alu (variante bas carbone)', s: [610, 612, 615, 618, 620, 626, 630, 636, 642, 650, 656, 662, 665] },
      alt: { label: 'Châssis PVC triple vitrage', s: [575, 575, 576, 576, 577, 577, 578, 578, 579, 579, 580, 580, 580], why: 'Conforme au PEB A+, mais +82 t CO₂e sur 60 ans pour le Bât. C (engagement Énergie-climat).' },
      risk: 'moyen',
      menace: 'Le surcoût de la variante bas carbone par rapport au PVC passe de +6 % (note ACV de 2026) à +15 % aujourd’hui. Le risque : revenir au PVC et perdre −31 % de carbone sur les menuiseries.',
      propose: ['Passer commande avant le 30/09 avec un prix ferme, avant la prochaine révision tarifaire.', 'Présenter au comité le coût par tonne de CO₂ évitée (≈ 1 250 €/t) plutôt que le seul surcoût.']
    },
    {
      k: 'arbres', nom: 'Arbres tiges indigènes', eng: 'nature', unit: '€/arbre', budget: 210, qty: 373, qtyUnit: 'arbres à planter',
      durable: { label: 'Arbre tige indigène 16/18 cm', s: [210, 210, 212, 215, 220, 226, 232, 238, 245, 250, 254, 258, 260] },
      alt: { label: 'Arbre plus jeune (10/12 cm) ou non indigène', s: [118, 118, 118, 119, 119, 119, 120, 120, 120, 120, 120, 120, 120], why: 'Moins de biodiversité et d’ombre pendant 10 ans : l’esprit de l’engagement 4 n’est plus respecté.' },
      risk: 'eleve',
      menace: 'Les pépinières manquent d’arbres de grande taille (+24 % en un an). Le risque : planter moins que les 373 arbres promis, ou des arbres plus jeunes et non indigènes.',
      propose: ['Pré-réserver dès maintenant 120 arbres, à prix ferme, pour la plantation de l’automne 2028.', 'Faire cultiver les 253 autres sous contrat (culture à façon) pour sécuriser essences et tailles.']
    },
    {
      k: 'citernes', nom: 'Citernes d’eau de pluie', eng: 'eau', unit: '€/m³', budget: 380, qty: 390, qtyUnit: 'm³ restant (3 citernes)',
      durable: { label: 'Citerne béton (volume prévu)', s: [380, 382, 385, 390, 395, 400, 405, 410, 420, 430, 438, 444, 448] },
      alt: null,
      altNote: 'Pas d’alternative du même type : la tentation serait de réduire le volume des 3 citernes restantes, et donc de passer sous les 650 m³ promis.',
      risk: 'moyen',
      menace: '+18 % en un an. Avec 2 citernes sur 5 posées, la tentation serait de réduire le volume des suivantes, et l’engagement « 650 m³ récupérés » ne serait plus tenu.',
      propose: ['Grouper la commande des 3 citernes restantes (−6 % négocié avec le fournisseur).', 'Bloquer le volume de 650 m³ dans le cahier des charges du lot 12.']
    },
    {
      k: 'isolant', nom: 'Isolant fibre de bois', eng: 'sante', unit: '€/m²', budget: 24, qty: 9800, qtyUnit: 'm² restant',
      durable: { label: 'Fibre de bois (biosourcé)', s: [24, 24, 24.5, 25, 25.5, 26, 26.5, 26.8, 27, 27.2, 27.3, 27.4, 27.4] },
      alt: { label: 'Polystyrène expansé (PSE)', s: [14, 14, 14, 14.2, 14.2, 14.3, 14.3, 14.4, 14.4, 14.5, 14.5, 14.5, 14.5], why: 'Plus émissif et pétrosourcé : affaiblit le dossier WELL Community (engagement Santé).' },
      risk: 'moyen',
      menace: '+14 % en un an : l’écart avec le PSE dépasse 12 €/m². Le passage au PSE fragiliserait la certification WELL visée et l’impact carbone.',
      propose: ['Négocier un accord-cadre sur les 9 800 m² restants.', 'Vérifier la variante « fibre de bois + laine de chanvre », dont le prix est stable.']
    },
    {
      k: 'beton', nom: 'Béton bas carbone', eng: 'energie', unit: '€/m³', budget: 142, qty: 6400, qtyUnit: 'm³ restant',
      durable: { label: 'Béton bas carbone (CEM III)', s: [142, 142, 143, 144, 145, 146, 147, 148, 149, 150, 151, 152, 152] },
      alt: { label: 'Béton classique (CEM I)', s: [128, 128, 128, 129, 129, 129, 130, 130, 130, 131, 131, 131, 131], why: 'Environ +40 % de CO₂ par m³ : dégrade l’impact carbone calculé sur 60 ans.' },
      risk: 'faible',
      menace: '+7 % en un an, sous le seuil d’alerte de 10 %. À surveiller : c’est le premier poste de carbone du chantier.',
      propose: ['Aucune action immédiate. Génie alertera si la hausse dépasse 10 %.']
    },
    {
      k: 'pac', nom: 'Pompes à chaleur', eng: 'energie', unit: '€/kW', budget: 1150, qty: 1400, qtyUnit: 'kW restant',
      durable: { label: 'Pompe à chaleur collective', s: [1150, 1150, 1148, 1145, 1140, 1135, 1130, 1125, 1120, 1115, 1110, 1106, 1104] },
      alt: { label: 'Chaudière gaz', s: [420, 420, 422, 424, 425, 426, 428, 430, 431, 432, 433, 434, 435], why: 'Exclue : l’engagement 1 promet zéro énergie fossile.' },
      risk: 'faible',
      menace: 'Prix en baisse (−4 %) : aucune menace. L’économie peut financer les hausses sur d’autres engagements.',
      propose: ['Réaffecter l’économie (≈ 64 000 €) à une provision « engagements durables ».']
    },
    {
      k: 'pv', nom: 'Panneaux photovoltaïques', eng: 'energie', unit: '€/kWc', budget: 1050, qty: 620, qtyUnit: 'kWc (phase 3)',
      durable: { label: 'Panneaux photovoltaïques', s: [1050, 1045, 1040, 1030, 1020, 1010, 995, 985, 970, 955, 940, 930, 924] },
      alt: null,
      altNote: 'Pas d’alternative : les panneaux sont indispensables au zéro énergie fossile.',
      risk: 'faible',
      menace: 'Prix en baisse (−12 %) : aucune menace.',
      propose: ['Réaffecter l’économie (≈ 78 000 €) à la provision « engagements durables ».']
    }
  ];

  materials.forEach(m => {
    const s = m.durable.s;
    m.now = s[s.length - 1];
    m.var12 = Math.round((m.now - s[0]) / s[0] * 100);
    m.impact = Math.round((m.now - m.budget) * m.qty);
    m.gapAlt = m.alt ? m.now - m.alt.s[m.alt.s.length - 1] : null;
  });

  const hausses = materials.filter(m => m.impact > 0).reduce((a, m) => a + m.impact, 0);
  const baisses = -materials.filter(m => m.impact < 0).reduce((a, m) => a + m.impact, 0);

  D.prices = {
    months, materials,
    threshold: 10,
    hausses, baisses,
    couverture: Math.round(baisses / hausses * 100),
    updated: 'vendredi 10/09/2027',
    source: 'Relevés de prix fournisseurs et indices de la construction (fictifs), mis à jour chaque mois'
  };

  // --- Intégration dans les autres écrans -----------------------------------
  D.changes.push({ k: 'prix', tag: 'Ressources', quand: 'Veille prix · vendredi', titre: 'Briques de réemploi : +31 % en 12 mois', impact: 'L’écart avec la brique neuve atteint 27 €/m². C’est la cause de la proposition « équivalente » : il faut sécuriser le prix, pas changer de brique.', roles: ['acheteur', 'gestionnaire', 'direction', 'architecte'] });
  D.changes.push({ k: 'prix2', tag: 'Sol et nature', quand: 'Veille prix · vendredi', titre: 'Arbres tiges indigènes : +24 % en 12 mois', impact: 'Tension dans les pépinières : pré-réserver maintenant sécurise les 373 arbres promis.', roles: ['acheteur', 'gestionnaire', 'direction'] });

  D.tasks.push({ id: 't22', prio: 'haute', status: 'a-faire', eng: 'ressources', photo: 'facade', b: 'A',
    title: 'Créer une provision « engagements durables » financée par les baisses de prix',
    detail: 'Les PAC et les panneaux photovoltaïques coûtent ≈ 142 000 € de moins que prévu. Génie propose de réserver cette économie pour couvrir les hausses qui menacent les engagements : briques de réemploi, arbres, citernes, isolant.',
    resp: 'Sophie Martin · gestionnaire de chantier', due: 'Comité de jeudi 16/09',
    roles: ['gestionnaire', 'direction', 'acheteur'] });

  // La réponse « prix des matériaux » est placée avant « prix » (prix de vente)
  // pour gagner en cas d'égalité de score.
  const answers = {};
  Object.keys(D.answers).forEach(k => {
    if (k === 'prix') {
      answers.prixMat = {
        q: 'La hausse du prix des matériaux menace-t-elle nos engagements ?',
        kw: ['matériau', 'materiau', 'hausse', 'inflation', 'indice', 'flambée', 'prix des'],
        expr: 'alerte',
        a: 'Oui, pour <b>2 matériaux en particulier</b> :<br>• <b>briques de réemploi</b> : +31 % en 12 mois, 27 €/m² de plus que la brique neuve « équivalente » (engagement Ressources) ;<br>• <b>arbres tiges indigènes</b> : +24 % (engagement Sol et nature).<br><br>Bonne nouvelle : les <b>PAC</b> et les <b>panneaux photovoltaïques</b> ont baissé. Cette économie couvre environ <b>' + D.prices.couverture + ' %</b> des hausses. Je propose de la réserver dans une provision « engagements durables » plutôt que de choisir des alternatives moins chères.',
        src: ['Veille des prix matériaux, ' + D.prices.updated, 'Budget travaux rév. 7']
      };
    }
    answers[k] = D.answers[k];
  });
  D.answers = answers;

  ['acheteur', 'gestionnaire', 'direction', 'be'].forEach(k => {
    const r = D.roles.find(x => x.k === k);
    if (r && !r.suggest.includes('prixMat')) r.suggest.splice(1, 0, 'prixMat');
  });
})(window.GENIE_DATA);
