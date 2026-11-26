/* =========================================================
   GÉNIE — logique de la maquette (version commune)
   Fusion de la maquette de Juliette (scan, tâches, chat,
   passeport, notifications) et de celle de Nathan (Ma journée,
   constats du drone, engagements et mémoire, identité).
   ========================================================= */
(function () {
  const D = window.GENIE_DATA;
  const I = Icons.icon;
  const M = Mascot.svg;
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const params = new URLSearchParams(location.search);
  const EMBED = params.has('embed');

  const VIEWS = {
    journee: { t: 'Ma journée', short: 'Journée', ico: 'home' },
    notifications: { t: 'Notifications', short: 'Notifs', ico: 'bell' },
    avancement: { t: 'Scan drone & avancement', short: 'Scan', ico: 'drone' },
    taches: { t: 'Tâches du jour', short: 'Tâches', ico: 'tasks' },
    chat: { t: 'Demander à Génie', short: 'Génie', ico: 'chat', hidden: true },
    passeport: { t: 'Passeport & engagements', short: 'Passeport', ico: 'passport' },
    prix: { t: 'Prix des matériaux', short: 'Prix', ico: 'chart', pro: true }

  };
  const TABS = ['journee', 'taches', 'avancement', 'passeport'];

  const S = {
    role: null,
    pending: 'chef',
    view: 'accueil',
    building: null,
    unit: null,
    filter: 'tous',
    decFilter: 'tous',
    ppTab: 'logement',
    tasks: {},
    plan: {},
    planValide: false,
    chats: {},
    clock: 8 * 60 + 12,
    scan: null
  };
  D.tasks.forEach(t => { S.tasks[t.id] = t.status; });

  const role = () => D.roles.find(r => r.k === S.role);
  const isClient = () => role() && role().g === 'client';
  const hi = r => r.hi || r.who.split(' ')[0];
  const tick = () => { S.clock += 1; const h = Math.floor(S.clock / 60), m = S.clock % 60; return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`; };
  const isMobile = () => window.matchMedia('(max-width: 760px)').matches;
  const zone = id => D.buildings.find(x => x.id === id) || D.espaces.find(x => x.id === id);

  // ------------------------------------------------------------------
  // Helpers d'affichage
  // ------------------------------------------------------------------
  const TAGKEY = { 'Météo': 'meteo', 'Ressources': 'ressources', 'Sol et nature': 'nature', 'Eau': 'eau', 'Mobilité': 'mobilite', 'Énergie': 'energie', 'Santé': 'sante', 'Planning': 'planning' };
  function engChip(k, short) {
    const e = D.engagements[k];
    return `<span class="eng eng--${k}" title="Engagement ${e.n} — ${e.title}"><span class="eng__i">${I(k)}</span>${short ? e.n + '. ' + e.title : e.title}</span>`;
  }
  function tag(label) { return `<span class="tagc tagc--${TAGKEY[label] || 'planning'}">${label}</span>`; }
  function statutPill(st) {
    const m = { ecart: ['Écart', 'bad'], conforme: ['Conforme', 'ok'], attente: ['Pas commencé', 'todo'] }[st];
    return `<span class="spill spill--${m[1]}">${m[0]}</span>`;
  }
  function etatClass(etat) { return { 'Conforme': 'ok', 'À surveiller': 'wip', 'Écart': 'bad', 'Pas encore mesurable': 'todo' }[etat]; }
  function ring(p) {
    const r = 15.9, c = 2 * Math.PI * r;
    return `<div class="ring"><svg viewBox="0 0 36 36"><circle cx="18" cy="18" r="${r}" fill="none" stroke="#ECECE8" stroke-width="3.4"/><circle cx="18" cy="18" r="${r}" fill="none" stroke="#E43017" stroke-width="3.4" stroke-linecap="round" stroke-dasharray="${c * p / 100} ${c}"/></svg><span>${p}%</span></div>`;
  }
  function myTasks() {
    const order = { haute: 0, moyenne: 1, basse: 2 };
    const st = { 'a-faire': 0, 'en-cours': 0, signale: 1, valide: 2 };
    return D.tasks.filter(t => t.roles.includes(S.role))
      .sort((a, b) => (st[S.tasks[a.id]] - st[S.tasks[b.id]]) || (order[a.prio] - order[b.prio]));
  }
  function openCount() { return myTasks().filter(t => ['a-faire', 'en-cours'].includes(S.tasks[t.id])).length; }

  function toast(msg, expr) {
    const el = document.createElement('div');
    el.className = 'toast';
    el.innerHTML = `${M(expr || 'content', { bg: true })}<div>${msg}</div>`;
    $('#toasts').appendChild(el);
    setTimeout(() => { el.classList.add('out'); setTimeout(() => el.remove(), 300); }, 3600);
  }

  // ------------------------------------------------------------------
  // Coquille : navigation, en-têtes
  // ------------------------------------------------------------------
  // la veille des prix est un outil interne : masquée pour les profils clients
  const visibleViews = () => Object.entries(VIEWS).filter(([, v]) => !v.hidden && !(v.pro && isClient()));
  function navLink(k, v, n, short) {
    return `<a href="#/${k}" class="${S.view === k ? 'is-on' : ''}">${I(v.ico)}<span>${short ? v.short : v.t}</span>${k === 'taches' && n ? `<span class="badge">${n}</span>` : ''}</a>`;
  }
  function renderShell() {
    const r = role();
    const n = openCount();
    $('#nav').innerHTML = visibleViews().map(([k, v]) => navLink(k, v, n)).join('');
    $('#tabbar').innerHTML = TABS.map(k => navLink(k, VIEWS[k], n, true)).join('') +
      `<a href="#" id="tab-more" class="${TABS.includes(S.view) ? '' : 'is-on'}">${I('layers')}<span>Plus</span></a>`;
    $('#tab-more').onclick = e => { e.preventDefault(); openMore(); };
    if (r) {
      $('#who').innerHTML = `<small>Connecté·e</small><b>${r.who}</b><span>${r.l}${r.unit ? ' · ' + r.unit : ''}</span><button type="button" id="switch-role">Changer de profil</button>`;
      $('#switch-role').onclick = () => go('accueil');
    }
    const v = VIEWS[S.view];
    if (v) {
      $('#title').textContent = v.t;
      $('#mtitle').textContent = v.t;
      $('#msub').textContent = r ? `${r.who} · ${r.l}` : '';
    }
  }

  function closeSheet() { const m = $('#modal'); m.hidden = true; m.classList.remove('modal--sheet'); }
  function openMore() {
    const m = $('#modal');
    m.innerHTML = `<div class="sheet" role="dialog" aria-label="Plus de pages">
        <div class="sheet__grip"></div>
        ${visibleViews().filter(([k]) => !TABS.includes(k)).map(([k, v]) => `<a href="#/${k}" class="sheet__item">${I(v.ico)}<span>${v.t}</span>${I('arrow')}</a>`).join('')}
        <button class="sheet__item" type="button" id="sheet-role">${I('user')}<span>Changer de profil</span>${I('arrow')}</button>
      </div>`;
    m.hidden = false;
    m.classList.add('modal--sheet');
    m.onclick = e => { if (e.target === m || e.target.closest('a')) closeSheet(); };
    $('#sheet-role').onclick = () => { closeSheet(); go('accueil'); };
  }

  function staticShell() {
    $('#brand-av').innerHTML = M('neutre', { bg: true });
    $('#mtop-av').innerHTML = M('neutre', { bg: true });
    $('#chip-scan').innerHTML = `Scan drone du ${D.today.scanDay} analysé`;
    $('#chip-date').innerHTML = `${I('clock')} ${D.today.date}`;
    $('#bell').innerHTML = `${I('bell')}<span class="badge">1</span>`;
    $('#mbell').innerHTML = `${I('bell')}<span class="badge">1</span>`;
    $('#mprev-open').innerHTML = `${I('phone')} Aperçu mobile`;
    $('#bell').onclick = $('#mbell').onclick = () => openPopin();
    $('#mprev-open').onclick = openMobilePreview;
  }

  // ------------------------------------------------------------------
  // Routage
  // ------------------------------------------------------------------
  function go(view, force) {
    if (view === 'chat' && !force && S.view !== 'chat') { toggleFab(true); return; }
    location.hash = '#/' + view;
  }

  function route() {
    let v = (location.hash.replace('#/', '') || '').split('?')[0];
    if (!S.role) v = 'accueil';
    // anciennes adresses : la mémoire vit dans le passeport, l'identité dans le chat
    if (v === 'memoire') { S.ppTab = 'memoire'; v = 'passeport'; }
    let openId = false;
    if (v === 'identite') { openId = true; v = 'chat'; }
    if (!VIEWS[v] && v !== 'accueil') v = 'journee';
    if (VIEWS[v] && VIEWS[v].pro && isClient()) v = 'journee';
    S.view = v;
    if ($('#modal').classList.contains('modal--sheet')) closeSheet();
    $('#app').classList.toggle('is-login', v === 'accueil');
    $$('#views > .view').forEach(s => { s.hidden = s.dataset.view !== v; });
    if (S.scan && v !== 'avancement') { S.scan.destroy(); S.scan = null; }
    ({ accueil: renderLogin, journee: renderJournee, notifications: renderNotifs, avancement: renderDash, taches: renderTasks, chat: renderChat, passeport: renderPassport, prix: renderPrix })[v]();
    renderShell();
    window.scrollTo(0, 0);
    if (openId) openIdentite();
    else if (v === 'chat') chatIntro();
    renderFab();
  }

  function setRole(k) {
    S.role = k;
    const r = role();
    S.building = r.focus;
    S.unit = r.unit || 'C-3.04';
    S.filter = 'tous';
    S.planValide = false;
  }

  // ------------------------------------------------------------------
  // 1. Connexion & choix du profil
  // ------------------------------------------------------------------
  const roleIntro = {
    interne: 'Chaque lundi, je vous prépare l’analyse du scan drone du week-end, votre planning adapté et les engagements à ne pas perdre de vue.',
    externe: 'Je vous transmets uniquement ce qui concerne vos interventions : écarts détectés, consignes, accès et validations attendues.',
    client: 'Je vous raconte l’avancement de votre futur logement en langage clair, et je construis avec vous votre passeport durable.'
  };

  function renderLogin() {
    const sel = D.roles.find(r => r.k === S.pending);
    const grp = D.groups.find(g => g.k === sel.g);
    $('#v-accueil').innerHTML = `
      <div class="login">
        <div class="login__hero">
          <div class="login__top"><b>Thomas &amp; Piron</b><span>Quartier du Génie · Jambes (Namur)</span></div>
          <div class="login__mascot">${M('neutre', { full: true })}</div>
          <div class="login__bubble">
            <h1>Bonjour, je suis <em>Génie</em>,<br>le gardien du quartier.</h1>
            <p>Je garde la mémoire du Quartier du Génie, je lis le scan drone de chaque week-end et j’adapte vos plannings. Vous n’avez plus à chercher l’information : elle vient à vous.</p>
          </div>
          <div class="login__facts">
            <div><b>9 ha</b><span>ancienne caserne, Jambes</span></div>
            <div><b>445</b><span>équivalents-logements</span></div>
            <div><b>6</b><span>engagements durables suivis</span></div>
          </div>
        </div>
        <div class="login__panel">
          <header>
            <div class="eyebrow">Connexion</div>
            <h2>Qui êtes-vous dans le projet ?</h2>
            <p>Un seul accès pour les quelque 1 000 collaborateurs et partenaires du projet. Chacun voit ce qui le concerne : Génie adapte son ton, ses notifications et vos tâches à votre rôle.</p>
          </header>
          ${D.groups.map(g => `
            <div class="rolegrp">
              <h3>${g.l}</h3>
              <div class="roles">${D.roles.filter(r => r.g === g.k).map(r =>
                `<button type="button" class="role ${r.k === S.pending ? 'is-on' : ''}" data-role="${r.k}" aria-pressed="${r.k === S.pending}">${r.l}</button>`).join('')}</div>
            </div>`).join('')}
          <div class="login__sel">
            <div class="genie-line__av">${M('content', { bg: true })}</div>
            <p><b>${sel.who} — ${sel.l}</b><br>${roleIntro[grp.k]}</p>
            <button type="button" class="btn btn--primary" id="enter">Se connecter ${I('arrow')}</button>
          </div>
          <div class="login__scan">${M('concentre', { bg: true })}<span>Nouveau scan drone disponible (${D.today.scanDay}). 3 écarts détectés, 2 plannings adaptés.</span></div>
          <p class="login__note">${I('lock')} Connexion simulée. Dans le produit réel, le profil serait lié à un compte sécurisé.</p>
        </div>
      </div>`;
    $$('.role', $('#v-accueil')).forEach(b => b.onclick = () => { S.pending = b.dataset.role; renderLogin(); });
    $('#enter').onclick = () => {
      setRole(S.pending);
      if (location.hash === '#/journee') route(); else go('journee');
      setTimeout(openPopin, 650);
    };
  }

  // ------------------------------------------------------------------
  // 2. Ma journée (briefing du lundi — version Nathan)
  // ------------------------------------------------------------------
  function planningFor(r) {
    if (r.planning) return r.planning;
    const slots = ['08:30', '10:00', '11:30', '14:00', '15:30'];
    return myTasks().slice(0, 4).map((t, i) => [isClient() ? '' : slots[i], t.title.replace(/^Écart n°\d — /, ''), `${t.resp} · ${t.due}`, '']);
  }
  const cap = s => s.charAt(0).toUpperCase() + s.slice(1);

  function renderJournee() {
    const r = role();
    const client = isClient();
    const e = D.engagements[r.eng];
    const changes = D.changes.filter(c => c.roles.includes(r.k));
    const meteo = changes.some(c => c.k === 'meteo');
    const plan = planningFor(r);
    const done = plan.filter((p, i) => S.plan[r.k + i]).length;

    $('#v-journee').innerHTML = `
      <div class="jr-head">
        <div>
          <span class="jr-date">${cap(D.today.date)} · scénario de démonstration</span>
          <h2 class="jr-hello">Bonjour ${hi(r)}</h2>
          <span class="jr-sub">${r.who} · ${r.l}${client ? '' : ' · absent·e depuis vendredi'}</span>
        </div>
        <label class="jr-as"><span>Voir en tant que (démo)</span>
          <select id="as-role">${D.groups.map(g => `<optgroup label="${g.l}">${D.roles.filter(x => x.g === g.k).map(x => `<option value="${x.k}" ${x.k === r.k ? 'selected' : ''}>${x.l}</option>`).join('')}</optgroup>`).join('')}</select>
        </label>
      </div>

      <section class="jr-adapt">
        <div class="jr-adapt__av">${M(meteo ? 'concentre' : r.notif.expr, { bg: true })}</div>
        <div class="jr-adapt__txt">
          ${meteo ? `
            <span class="jr-kicker">Génie a adapté votre semaine · météo</span>
            <p>Forte pluie annoncée mercredi (25 mm). Le coulage de la dalle des maisons de la rue Villana est avancé à <strong>mardi 7 h</strong> et les travaux intérieurs des lofts passent à mercredi. La centrale à béton, les 2 sous-traitants concernés et les équipes ont un créneau réservé en attente de validation.</p>
            ${S.planValide
              ? `<span class="jr-ok">✓ Planning validé : tout le monde a été prévenu.</span>`
              : `<div class="jr-adapt__act"><button class="btn btn--primary" id="plan-ok">Valider le nouveau planning</button><button class="btn btn--outline" id="plan-why">Pourquoi ce choix ?</button></div>`}`
          : `
            <span class="jr-kicker">${client ? 'Votre semaine en bref' : 'Le scan du week-end en bref'}</span>
            <p>${r.notif.body}</p>
            <div class="jr-adapt__act"><button class="btn btn--primary" data-go="${client ? 'passeport' : 'taches'}">${client ? 'Voir mon passeport' : 'Voir mes tâches'}</button><button class="btn btn--outline" data-go="chat">Demander à Génie</button></div>`}
        </div>
      </section>

      <div class="jr-row">
        <section class="jr-know">
          <span class="jr-kicker jr-kicker--red">À savoir avant d’agir · Engagement ${e.n} · ${e.title}</span>
          <p>${r.rappel}</p>
          <span class="jr-src">Source : ${r.source}</span>
        </section>
        <a href="#/avancement" class="card jr-scan">
          <span class="eyebrow">Scan drone · ${D.today.scanDay}</span>
          <span class="jr-scan__big">${D.site.pct} % <small>+${D.site.pct - D.site.pctY} pts</small></span>
          <span>d’avancement global · ${D.site.ecarts} écarts détectés · ${D.site.verified} engagements sur 6 vérifiés</span>
          <span class="jr-link">Voir le scan ${I('arrow')}</span>
        </a>
      </div>

      <div class="jr-cols">
        <section class="card card__b jr-list">
          <div class="jr-list__h"><h2>${client ? 'Cette semaine sur le chantier' : 'Pendant votre absence'}</h2><span>${changes.length} changement${changes.length > 1 ? 's' : ''} pour vous</span></div>
          ${changes.map(c => `
            <div class="chg">
              <div class="chg__top">${tag(c.tag)}<span>${c.quand}</span></div>
              <b>${c.titre}</b>
              <span>${c.impact}</span>
            </div>`).join('') || '<p class="muted">Rien de nouveau pour vous ce week-end.</p>'}
        </section>
        <section class="card card__b jr-list">
          <div class="jr-list__h"><h2>${client ? 'Vos prochaines étapes' : 'Votre planning du jour'}</h2><span>${done} / ${plan.length} faites</span></div>
          ${plan.map((p, i) => {
            const ok = !!S.plan[r.k + i];
            return `<div class="slot ${ok ? 'is-done' : ''}">
              ${p[0] ? `<span class="slot__h">${p[0]}</span>` : ''}
              <div class="slot__b"><b>${p[1]}</b><span>${p[2]}</span>${p[3] ? `<span class="slot__tip">${M('neutre', { bg: true })}<span>${cap(p[3])}</span></span>` : ''}</div>
              <button type="button" class="slot__ck" data-i="${i}" aria-label="Marquer comme fait" aria-pressed="${ok}">${ok ? '✓' : ''}</button>
            </div>`;
          }).join('')}
        </section>
      </div>`;

    $('#as-role').onchange = ev => { setRole(ev.target.value); renderJournee(); renderShell(); };
    $$('.slot__ck').forEach(b => b.onclick = () => { const k = r.k + b.dataset.i; S.plan[k] = !S.plan[k]; renderJournee(); });
    $$('[data-go]', $('#v-journee')).forEach(b => b.onclick = () => go(b.dataset.go));
    if ($('#plan-ok')) $('#plan-ok').onclick = () => { S.planValide = true; toast('Nouveau planning validé : centrale à béton, sous-traitants et équipes prévenus.', 'content'); renderJournee(); };
    if ($('#plan-why')) $('#plan-why').onclick = () => { go('chat'); setTimeout(() => ask(D.answers.coulage.q), 150); };
  }

  // ------------------------------------------------------------------
  // 3. Notifications
  // ------------------------------------------------------------------
  function popinHTML(r, closable) {
    const n = r.notif;
    return `
      <div class="popin" role="dialog" aria-label="Notification du jour">
        ${closable ? `<button class="modal__x" data-close aria-label="Fermer">${I('close')}</button>` : ''}
        <div class="popin__top popin__top--${n.expr}">
          <div class="popin__mascot">${M(n.expr, { full: true })}</div>
          <div class="popin__intro">
            <small>Bonjour ${hi(r)} · ${r.l}</small>
            <h3>${n.title}</h3>
            <span>${I('drone')} Scan du ${D.today.scanShort} · analysé ${D.today.analysedAt}</span>
          </div>
        </div>
        <div class="popin__body">
          <p>${n.body}</p>
          <div class="stats">${n.stats.map(([v, l]) => `<div class="stat"><b>${v}</b><span>${l}</span></div>`).join('')}</div>
          <div class="popin__act">
            <button class="btn btn--primary" data-go="journee">${I('home')} Ma journée</button>
            <button class="btn btn--ghost" data-go="chat">${I('chat')} Demander à Génie</button>
          </div>
        </div>
      </div>`;
  }

  function openPopin() {
    const r = role();
    if (!r) return;
    const m = $('#modal');
    m.classList.remove('modal--sheet');
    m.innerHTML = popinHTML(r, true);
    m.hidden = false;
    m.onclick = e => {
      const g = e.target.closest('[data-go]');
      if (g) { m.hidden = true; go(g.dataset.go); return; }
      if (e.target === m || e.target.closest('[data-close]')) m.hidden = true;
    };
  }

  function lockscreen(r, client) {
    const n = r.notif;
    const second = client
      ? { t: 'Passeport durable mis à jour', m: 'Nouvelle preuve ajoutée : fiche de contrôle de l’isolation de toiture (aile C1).' }
      : { t: 'Rappel · 09:00', m: 'Déplacer les palettes de l’arbre n°47 (Grand Jardin) : zone protégée de 5 m.' };
    return `
      <div class="phone"><div class="phone__screen">
        <div class="phone__notch"></div>
        <div class="lock ${client ? 'lock--client' : ''}">
          <div class="lock__date">lundi 13 septembre</div>
          <div class="lock__time">${client ? '08:15' : '07:02'}</div>
          <div class="push">
            <div class="push__h"><span class="push__app">${M(client ? 'content' : n.expr, { bg: true })}</span><b>GÉNIE</b><time>maintenant</time></div>
            <div class="push__t">${client ? 'Votre immeuble a bien avancé' : n.title}</div>
            <div class="push__m">${client ? 'L’immeuble signal a gagné 3 points ce week-end : les voiles du 4e étage sont coulés. Prochaine étape pour votre aile : la toiture.' : n.body}</div>
          </div>
          <div class="push push--sub">
            <div class="push__h"><span class="push__app">${M('neutre', { bg: true })}</span><b>GÉNIE</b><time>${client ? 'il y a 2 min' : 'il y a 3 min'}</time></div>
            <div class="push__t">${second.t}</div>
            <div class="push__m">${second.m}</div>
          </div>
          <div class="lock__foot"><span>${I('sun')}</span><span>${I('camera')}</span></div>
        </div>
      </div></div>`;
  }

  function renderNotifs() {
    const r = role();
    const chef = D.roles.find(x => x.k === 'chef');

    const steps = [
      ['Samedi 7 h', 'drone', 'Le drone scanne', 'photos et modèle 3D de tout le chantier'],
      ['Samedi', 'layers', 'Nuage de points', 'comparé à la maquette BIM'],
      ['Dimanche', 'eye', 'Génie analyse', 'avancement, écarts, engagements, météo'],
      ['Dimanche', 'tasks', 'Plannings adaptés', 'tâches générées par rôle'],
      ['Lundi matin', 'bell', 'Chacun est informé', '~1 000 collaborateurs, chacun selon son rôle']
    ];
    $('#v-notifications').innerHTML = `
      <div class="genie-line">
        <div class="genie-line__av">${M(r.notif.expr, { bg: true })}</div>
        <div class="genie-line__txt">Chaque lundi matin, je transforme le scan du week-end en <b>un message différent pour chaque personne</b>. Voici le vôtre (${r.l.toLowerCase()}), et ceux que reçoivent un chef de chantier et un acquéreur.</div>
      </div>

      <div class="card"><div class="card__h"><h2>Du scan à la notification</h2><span class="sub">chaque week-end, à heure fixe</span></div>
        <div class="card__b"><div class="pipeline">${steps.map(([t, ic, b, s]) => `<div class="pipe"><div class="pipe__ico">${I(ic)}</div><time>${t}</time><b>${b}</b><span>${s}</span></div>`).join('')}</div></div>
      </div>

      <div class="phones">
        <div class="phone-wrap"><span class="eyebrow">Notification push · chef de chantier</span>${lockscreen(chef, false)}</div>
        <div class="phone-wrap"><span class="eyebrow">Notification push · acquéreur</span>${lockscreen(chef, true)}</div>
        <div class="phone-wrap"><span class="eyebrow">Pop-in à l’ouverture · ${r.l.toLowerCase()}</span><div class="popin-preview">${popinHTML(r, false)}</div></div>
      </div>

      <div class="card"><div class="card__h"><h2>Une même analyse, ${D.roles.length} messages</h2><span class="sub">le ton et le contenu changent selon le profil</span></div>
        <div class="card__b"><table class="docs notif-table">
          <thead><tr><th>Profil</th><th>Message de Génie ce lundi</th><th class="hide-m">Humeur</th></tr></thead>
          <tbody>${D.roles.map(x => `<tr><td style="white-space:nowrap"><b>${x.l}</b></td><td>${x.notif.body}</td><td class="hide-m"><span style="display:inline-block;width:38px;height:38px">${M(x.notif.expr, { bg: true })}</span></td></tr>`).join('')}</tbody>
        </table></div>
      </div>`;
    $$('[data-go]', $('#v-notifications')).forEach(b => b.onclick = () => go(b.dataset.go));
  }

  // ------------------------------------------------------------------
  // 4. Scan drone & avancement
  // ------------------------------------------------------------------
  function renderDash() {
    const r = role();
    const b = zone(S.building) || D.buildings[0];
    const client = isClient();
    const w = D.today.weather;
    const lotLabel = l => client ? l.simple : l.ab;

    $('#v-avancement').innerHTML = `
      ${client ? `
      <div class="client-hero">
        <div class="genie-line__av">${M('content', { bg: true })}</div>
        <div>
          <h2>${r.unit ? `Votre logement ${r.unit} : ça avance` : `${zone(r.focus).name.split(' — ')[0]} : ça avance`}</h2>
          <p>${r.notif.body}</p>
        </div>
        <button class="btn" data-go="passeport">${I('passport')} Mon passeport durable</button>
      </div>` : ''}

      <div class="kpis">
        <div class="card kpi">${ring(D.site.pct)}<div><div class="kpi__v">${D.site.pct} %<small>+${D.site.pct - D.site.pctY} pts</small></div><div class="kpi__l">Avancement global du quartier</div></div></div>
        <div class="card kpi"><div class="kpi__ico kpi__ico--brick">${I('alert')}</div><div><div class="kpi__v">${D.site.ecarts}</div><div class="kpi__l">Écarts détectés par le scan du week-end</div></div></div>
        <div class="card kpi"><div class="kpi__ico">${I('check')}</div><div><div class="kpi__v">${D.site.verified}<small style="color:var(--ink-3)">/ 6</small></div><div class="kpi__l">Engagements vérifiés par le drone</div></div></div>
        <div class="card kpi kpi--weather"><div class="weather">
          <div class="weather__big">${I('cloud')}<b>${w.temp}°</b></div>
          <div><b>Jambes · ${w.label}</b><div class="weather__alert">${I('alert')} ${w.alert}</div></div>
          <div class="weather__meta"><span>${I('wind')} ${w.wind} km/h</span><span>${I('drone')} ${w.flight}</span><span>${I('clock')} Dernier scan : ${D.today.scanShort}, ${D.today.scanTime} · prochain : samedi 18/09</span></div>
        </div></div>
      </div>

      <div class="dash-main">
        <div class="card scan-card">
          <div class="card__h"><h2>Scan drone du week-end · vue aérienne</h2><span class="sub">nuage de points comparé à la maquette BIM · cliquez sur une zone</span>
            <div class="right legend">
              <span><i style="background:#F08064"></i>&lt; 25 %</span><span><i style="background:#E8B04E"></i>25–50 %</span><span><i style="background:#96C88C"></i>50–75 %</span><span><i style="background:#4C9A57"></i>&gt; 75 %</span><span><i style="background:#B4B4AF;opacity:.6"></i>BIM à construire</span><span><i style="background:none;border:2px dashed #E43017"></i>Écart</span>
            </div>
          </div>
          <div class="card__b"><div id="scan-root"></div></div>
        </div>
        <div class="card bdetail" id="bdetail"></div>
      </div>

      <div class="card">
        <div class="card__h"><h2>Chaîne du projet</h2><span class="sub">de l’étude à l’usage : où en est chaque bâtiment ?</span></div>
        <div class="card__b" id="chain"></div>
      </div>

      <div class="dash-low">
        <div class="card">
          <div class="card__h"><h2>Avancement par bâtiment et par lot</h2><span class="sub">cliquez sur une ligne pour la voir sur le scan</span></div>
          <div class="card__b matrix-wrap">
            <table class="matrix">
              <thead><tr><th>Bâtiment</th>${D.lots.map(l => `<th title="${l.l}">${lotLabel(l)}</th>`).join('')}<th>Réel</th><th>Prévu</th></tr></thead>
              <tbody>${D.buildings.map(x => `
                <tr data-b="${x.id}" class="${x.id === b.id ? 'is-sel' : ''}">
                  <td><div class="bname"><i style="background:rgb(${Scan.progressColor(x.pct).join(',')})">${x.id}</i>${x.short}${x.statut === 'ecart' ? ' <span class="dot-bad" title="Écart">●</span>' : ''}</div></td>
                  ${D.lots.map(l => { const v = x.today[l.k]; return `<td><div class="cell ${v ? '' : 'cell--zero'}"><span>${v ? v + ' %' : '—'}</span><div class="bar"><i class="t" style="width:${v}%"></i></div></div></td>`; }).join('')}
                  <td class="tot">${x.pct} %<div class="only-m bar"><i class="t" style="width:${x.pct}%"></i></div></td><td class="muted">${x.prevu} %</td>
                </tr>`).join('')}
              </tbody>
            </table>
          </div>
        </div>
        <div class="card">
          <div class="card__h"><h2>Engagements vérifiés par le scan</h2><span class="sub">${D.today.scanDay}</span></div>
          <div class="card__b engscan">
            ${D.engTrack.map(t => `
              <div class="engscan__row">
                ${engChip(t.k)}
                <span class="engscan__etat engscan__etat--${etatClass(t.etat)}">${t.etat}</span>
                <p>${t.scan}</p>
              </div>`).join('')}
            <button class="btn btn--ghost btn--sm" data-go="memoire" style="justify-self:start">${I('layers')} Engagements & mémoire du projet</button>
          </div>
        </div>
      </div>`;

    if (S.scan) S.scan.destroy();
    S.scan = Scan.create($('#scan-root'), D, { selected: b.id, onSelect: selectBuilding });
    renderBuilding();
    renderChain();
    $$('.matrix tbody tr').forEach(tr => tr.onclick = () => selectBuilding(tr.dataset.b));
    $$('[data-go]', $('#v-avancement')).forEach(x => x.onclick = () => go(x.dataset.go));
  }

  function selectBuilding(id) {
    S.building = id;
    if (S.scan) S.scan.select(id);
    $$('.matrix tbody tr').forEach(tr => tr.classList.toggle('is-sel', tr.dataset.b === id));
    renderBuilding();
    renderChain();
  }

  function renderBuilding() {
    const b = zone(S.building);
    const client = isClient();
    const isBat = !!b.today;
    const d = b.pctY != null ? b.pct - b.pctY : 0;
    const gap = b.pct - b.prevu;
    const devs = D.deviations.filter(x => x.b === b.id);
    $('#bdetail').innerHTML = `
      <div class="bdetail__h">
        <span class="eyebrow">${isBat ? 'Bâtiment sélectionné' : 'Espace public sélectionné'}</span>
        <h2>${b.name}</h2>
        <span class="sub">${b.type}${b.levels ? ' · ' + b.levels : ''}</span>
        <div class="bdetail__big"><b>${b.pct} %</b>${d > 0 ? `<span class="delta">+${d} pts</span>` : ''}${statutPill(b.statut)}</div>
        <div class="bdetail__prevu">Prévu au planning : <b>${b.prevu} %</b> ${gap > 0 ? '· en avance' : gap < 0 ? '· <span class="late">en retard</span>' : '· dans les temps'}${isBat ? ` · ${D.chain[b.stage]}` : ''}</div>
        <div class="bar bar--plan"><i class="t" style="width:${b.pct}%;background:${b.statut === 'ecart' ? 'var(--brick-2)' : 'var(--forest)'}"></i><span style="left:${b.prevu}%" title="Prévu"></span></div>
      </div>
      <div class="obs">
        <span class="eyebrow">Ce que le drone a vu</span>
        <ul>${b.obs.map(o => `<li>${o}</li>`).join('')}</ul>
        <div class="obs__action">${M(b.statut === 'ecart' ? 'alerte' : 'content', { bg: true })}<div><b>Ce que Génie a fait</b><span>${b.action}</span></div></div>
      </div>
      ${isBat ? `<div class="lots">
        ${D.lots.map(l => {
          const t = b.today[l.k], y = b.yesterday[l.k], dd = t - y;
          return `<div class="lot"><div class="lot__row"><span>${client ? l.simple : l.l}</span><b>${t} %${dd > 0 ? `<small>+${dd}</small>` : ''}</b></div>
            <div class="bar"><i class="y" style="width:${t}%"></i><i class="t" style="width:${y}%"></i></div></div>`;
        }).join('')}
      </div>` : ''}
      ${devs.length ? `<div class="bdetail__foot">${I('alert')}<span>${devs.map(x => `<b style="color:var(--brick)">${x.label}</b> : ${x.text}`).join('<br>')}</span></div>` : ''}`;
  }

  function renderChain() {
    const b = zone(S.building);
    const stage = b.stage != null ? b.stage : 2;
    const fill = (stage / (D.chain.length - 1)) * 86;
    $('#chain').innerHTML = `<div class="chain"><div class="chain__fill" style="width:${fill}%"></div>${D.chain.map((s, i) => {
      const cls = i < stage ? 'done' : i === stage ? 'now' : 'todo';
      const bs = D.buildings.filter(x => x.stage === i);
      return `<div class="step step--${cls}"><div class="step__dot">${i < stage ? '✓' : i + 1}</div><b>${s}</b>
        <div class="step__bs">${bs.map(x => `<span class="${x.id === b.id ? 'is-sel' : ''}" title="${x.name}">${x.id}</span>`).join('')}</div></div>`;
    }).join('')}</div>`;
  }

  // ------------------------------------------------------------------
  // 5. Tâches du jour
  // ------------------------------------------------------------------
  const STATUS = { 'a-faire': 'À faire', 'en-cours': 'En cours', valide: 'Validée', signale: 'Signalée' };

  function renderTasks() {
    const all = myTasks();
    const counts = { tous: all.length };
    Object.keys(STATUS).forEach(k => counts[k] = all.filter(t => S.tasks[t.id] === k).length);
    const list = S.filter === 'tous' ? all : all.filter(t => S.tasks[t.id] === S.filter);
    const done = counts.valide;
    const high = all.filter(t => t.prio === 'haute' && ['a-faire', 'en-cours'].includes(S.tasks[t.id])).length;

    $('#v-taches').innerHTML = `
      <div class="tasks-head">
        <div class="genie-line">
          <div class="genie-line__av">${M(high ? 'concentre' : 'content', { bg: true })}</div>
          <div class="genie-line__txt">${isClient()
            ? `Voici <b>${all.length} actions</b> qui vous concernent. Rien d’urgent : je vous rappelle les échéances.`
            : `J’ai généré <b>${all.length} tâches</b> à partir du scan de ${D.today.scanDay}, triées par priorité. ${high ? `<b>${high} sont urgentes.</b>` : 'Plus rien d’urgent !'} Chaque validation devient une preuve dans le passeport durable.`}</div>
        </div>
        <div class="card tasks-progress" style="padding:14px 16px">
          <div class="lot__row"><span>Validées aujourd’hui</span><b>${done} / ${all.length}</b></div>
          <div class="bar"><i class="t" style="width:${all.length ? done / all.length * 100 : 0}%;background:var(--ok)"></i></div>
        </div>
      </div>
      <div class="filters">${['tous', 'a-faire', 'en-cours', 'valide', 'signale'].map(k =>
        `<button class="filter ${S.filter === k ? 'is-on' : ''}" data-f="${k}">${k === 'tous' ? 'Toutes' : STATUS[k]}<span>${counts[k]}</span></button>`).join('')}</div>
      <div class="tlist">${list.length ? list.map(taskHTML).join('') : `<div class="card card__b" style="text-align:center;color:var(--ink-3)">Aucune tâche dans ce filtre.</div>`}</div>`;

    $$('.filter', $('#v-taches')).forEach(b => b.onclick = () => { S.filter = b.dataset.f; renderTasks(); });
    $$('.task').forEach(bindTask);
  }

  function taskHTML(t) {
    const st = S.tasks[t.id];
    const b = zone(t.b);
    const closed = st === 'valide' || st === 'signale';
    const visual = t.photo === 'interior' || t.photo === 'window';
    return `
      <article class="card task is-${st}" data-id="${t.id}">
        <div class="task__photo">${DronePhoto.svg(t.photo)}<small>${I(visual ? 'photo' : 'drone')} ${visual ? 'Visuel projet' : `Scan du ${D.today.scanShort}`}</small></div>
        <div class="task__body">
          <div class="task__top"><span class="prio prio--${t.prio}">${t.prio}</span><span class="status status--${st}">${STATUS[st]}</span>${engChip(t.eng, true)}</div>
          <h3 class="task__title">${t.title}</h3>
          <p class="task__detail">${t.detail}</p>
          <div class="task__meta"><span>${I('user')} ${t.resp}</span><span>${I('clock')} ${t.due}</span><span>${I('pin')} ${b.name.split(' — ')[0]}</span></div>
        </div>
        <div class="task__act">${closed
          ? `<div class="task__done ${st === 'signale' ? 'is-sig' : ''}">${M(st === 'valide' ? 'content' : 'alerte', { bg: true })}<span>${st === 'valide' ? 'Validée à ' + (t.doneAt || '08:20') + ' · preuve archivée' : 'Signalée · équipe prévenue'}</span><button class="btn btn--ghost btn--sm" data-a="undo">Annuler</button></div>`
          : `<button class="btn btn--primary" data-a="ok">${I('check')} Valider</button><button class="btn btn--ghost" data-a="flag">${I('flag')} Signaler</button>`}
        </div>
        <div class="report" hidden>
          <p>Que voulez-vous signaler ?</p>
          <div class="reasons">${['Écart confirmé, besoin d’aide', 'Fausse détection du scan', 'Pas le bon responsable', 'Délai impossible'].map(x => `<button type="button">${x}</button>`).join('')}</div>
          <textarea placeholder="Précisez (facultatif) — Génie joindra la photo drone et la référence du plan."></textarea>
          <div class="report__act"><button class="btn btn--ghost btn--sm" data-a="cancel">Annuler</button><button class="btn btn--primary btn--sm" data-a="send">${I('flag')} Envoyer le signalement</button></div>
        </div>
      </article>`;
  }

  function bindTask(el) {
    const id = el.dataset.id;
    const t = D.tasks.find(x => x.id === id);
    const rep = $('.report', el);
    el.onclick = e => {
      const a = e.target.closest('[data-a]');
      const reason = e.target.closest('.reasons button');
      if (reason) { $$('.reasons button', el).forEach(x => x.classList.toggle('is-on', x === reason)); return; }
      if (!a) return;
      switch (a.dataset.a) {
        case 'ok':
          S.tasks[id] = 'valide'; t.doneAt = tick();
          toast(isClient() ? 'C’est noté, merci !' : 'Merci ! Tâche validée. La photo et l’horodatage sont archivés comme preuve.', 'content');
          break;
        case 'flag': rep.hidden = false; $('textarea', rep).focus(); return;
        case 'cancel': rep.hidden = true; return;
        case 'send':
          S.tasks[id] = 'signale';
          toast('Signalement envoyé. J’ai prévenu le conducteur de travaux et joint la photo du scan.', 'alerte');
          break;
        case 'undo': S.tasks[id] = t.status; break;
      }
      renderTasks();
      renderShell();
    };
  }

  // ------------------------------------------------------------------
  // 6. Demander à Génie
  // ------------------------------------------------------------------
  function initChat() {
    const r = role();
    if (S.chats[r.k]) return S.chats[r.k];
    const first = D.answers.intro;
    const greet = isClient()
      ? `Bonjour ${hi(r)} ! Je suis Génie. Je réponds à vos questions sur ${r.unit ? `votre logement <b>${r.unit}</b> et ` : ''}le quartier, uniquement à partir des documents du projet. Je cite toujours ma source et sa date.`
      : `Bonjour ${hi(r)}. Le scan de ${D.today.scanDay} est analysé. Je connais les 16 jalons du projet, les décisions, les plans, les scans drone et la météo. Chaque réponse cite sa source et sa date.`;
    S.chats[r.k] = [
      { from: 'sep', html: `Aujourd’hui · ${D.today.date}` },
      { from: 'genie', expr: 'neutre', html: greet, time: '07:52' },
      { from: 'me', html: first.q, time: '07:58' },
      { from: 'genie', expr: first.expr, html: first.a, src: first.src, time: '07:58' }
    ];
    return S.chats[r.k];
  }

  function msgHTML(m) {
    if (m.from === 'sep') return `<div class="daysep">${m.html}</div>`;
    if (m.from === 'typing') return `<div class="msg"><div class="msg__av">${M('concentre', { bg: true })}</div><div class="msg__b"><span class="typing"><i></i><i></i><i></i></span><span class="typing-note">Génie consulte la base du projet…</span></div></div>`;
    if (m.from === 'me') return `<div class="msg msg--me"><div><div class="msg__b">${m.img ? `<img src="${m.img}" alt="Photo envoyée">` : ''}${m.html}</div><span class="msg__time">${m.time}</span></div></div>`;
    return `<div class="msg"><div class="msg__av">${M(m.expr || 'neutre', { bg: true })}</div><div><div class="msg__b">${m.html}${m.src ? `<div class="msg__src">${m.src.map(s => `<a href="#" data-doc="${encodeURIComponent(s)}">${I('doc')} Source : ${s}</a>`).join('')}</div>` : ''}</div><span class="msg__time">Génie · ${m.time}</span></div></div>`;
  }

  function renderChat() {
    const r = role();
    const msgs = initChat();
    const asked = new Set(msgs.filter(m => m.from === 'me').map(m => m.html));
    const sugg = r.suggest.map(k => D.answers[k]).filter(a => !asked.has(a.q));
    const allSugg = r.suggest.map(k => D.answers[k]);
    const extra = ['drone', 'coulage', 'briquesWhy', 'chassis', 'peb', 'plage'].map(k => D.answers[k]).filter(a => !allSugg.includes(a));

    $('#v-chat').innerHTML = `
      <div class="chat-wrap">
        <div class="card chat">
          <div class="chat__h">
            <button type="button" class="genie-line__av chat__av" data-id-open aria-label="Découvrir l’identité de Génie">${M('neutre', { bg: true })}</button>
            <div><b>Génie</b><span>Connecté à la base du projet · ${r.l.toLowerCase()}</span></div>
            <button type="button" class="who-genie" data-id-open>${I('sparkle')} Qui est Génie ?</button>
          </div>
          <div class="msgs" id="msgs">${msgs.map(msgHTML).join('')}</div>
          <div class="suggest" id="suggest">${sugg.map(a => `<button type="button" data-q="${encodeURIComponent(a.q)}" title="${a.q}">${a.q}</button>`).join('')}</div>
          <form class="composer" id="composer" autocomplete="off">
            <input type="file" accept="image/*" capture="environment" id="photo-in" hidden>
            <button type="button" class="iconbtn" id="photo-btn" aria-label="Joindre une photo" title="Joindre une photo">${I('camera')}</button>
            <button type="button" class="iconbtn" id="mic-btn" aria-label="Dicter un message vocal" title="Dicter un message vocal">${I('mic')}</button>
            <input type="text" id="chat-in" placeholder="Posez votre question sur le projet…" aria-label="Votre question">
            <button type="submit" class="iconbtn send" aria-label="Envoyer">${I('send')}</button>
          </form>
        </div>
        <aside class="chat-side">
          <div class="card card__b genie-id">
            ${M('neutre', { bg: true })}
            <h3>Génie ne répond qu’avec les données du projet</h3>
            <p>Pas d’internet, pas d’invention : si l’information n’existe pas dans la base, Génie le dit et transmet la question.</p>
            <div class="dbstats">
              <div><b>2 418</b><span>documents indexés</span></div>
              <div><b>16</b><span>jalons du projet</span></div>
              <div><b>58</b><span>scans drone</span></div>
              <div><b>141</b><span>fiches SQEO</span></div>
            </div>
            <button type="button" class="btn btn--ghost btn--sm" data-id-open>${I('sparkle')} Découvrir l’identité de Génie</button>
          </div>
          <div class="card">
            <div class="card__h"><h2>Questions suggérées</h2><span class="sub">${r.l}</span></div>
            <div class="card__b qs">${allSugg.concat(extra).map(a => `<button type="button" data-q="${encodeURIComponent(a.q)}">${I('sparkle')}<span>${a.q}</span></button>`).join('')}</div>
          </div>
        </aside>
      </div>`;

    const box = $('#msgs');
    box.scrollTop = box.scrollHeight;
    $$('[data-q]', $('#v-chat')).forEach(b => b.onclick = () => ask(decodeURIComponent(b.dataset.q)));
    $('#composer').onsubmit = e => { e.preventDefault(); const v = $('#chat-in').value.trim(); if (v) ask(v); };
    $('#photo-btn').onclick = () => $('#photo-in').click();
    $('#photo-in').onchange = e => { const f = e.target.files[0]; if (f) sendPhoto(f); };
    $('#mic-btn').onclick = dictate;
    $$('[data-id-open]', $('#v-chat')).forEach(b => b.onclick = openIdentite);
    box.onclick = e => { const a = e.target.closest('[data-doc]'); if (a) { e.preventDefault(); openDoc({ t: decodeURIComponent(a.dataset.doc), d: D.today.dateShort, k: 'doc' }); } };
  }

  function findAnswer(text) {
    const q = text.toLowerCase();
    const exact = Object.values(D.answers).find(a => a.q === text);
    if (exact) return exact;
    let best = null, score = 0;
    Object.values(D.answers).forEach(a => {
      const s = a.kw.reduce((n, k) => n + (q.includes(k) ? 1 : 0), 0) * (a === D.answers.prix ? 2 : 1);
      if (s > score) { score = s; best = a; }
    });
    return best || D.fallback;
  }

  function pushGenie(ans, delay) {
    const msgs = S.chats[S.role];
    msgs.push({ from: 'typing' });
    refreshChats();
    setTimeout(() => {
      const i = msgs.findIndex(m => m.from === 'typing');
      if (i >= 0) msgs.splice(i, 1);
      msgs.push({ from: 'genie', expr: ans.expr, html: ans.a, src: ans.src, time: tick() });
      refreshChats();
    }, delay || 1300);
  }

  // met à jour toutes les vues de la conversation (page chat + bulle flottante)
  function refreshChats() {
    if (S.view === 'chat') renderChat();
    if (S.fabOpen) renderFabPanel();
  }

  // ------------------------------------------------------------------
  // Avertissement : ce que Génie sait faire (une fois par session)
  // ------------------------------------------------------------------
  function chatIntro() {
    let seen = false;
    try { seen = sessionStorage.getItem('genie-chat-intro') === '1'; sessionStorage.setItem('genie-chat-intro', '1'); } catch (e) { seen = S.introSeen; }
    S.introSeen = true;
    if (seen) return;
    const m = $('#modal');
    m.classList.remove('modal--sheet');
    m.innerHTML = `
      <div class="intro" role="dialog" aria-modal="true" aria-labelledby="intro-t">
        <div class="intro__top">${M('neutre', { full: true })}</div>
        <div class="intro__b">
          <span class="eyebrow">Avant de commencer</span>
          <h2 id="intro-t">Je réponds uniquement sur le Quartier du Génie</h2>
          <ul class="intro__list">
            <li>${I('layers')}<span><b>Une seule source : la base du projet.</b> Plans, maquette BIM, cahiers des charges, engagements, contrôles SQEO, rapports de chantier et scans drone.</span></li>
            <li>${I('doc')}<span><b>Chaque réponse cite sa source et sa date</b>, pour que vous puissiez la vérifier.</span></li>
            <li>${I('alert')}<span><b>Pas d’internet, pas d’invention.</b> Si l’information n’existe pas dans la base, je vous le dis et je transmets la question à l’équipe concernée.</span></li>
            <li>${I('lock')}<span><b>Pas d’avis financier ni juridique</b>, et pas de prix de vente. Ne partagez pas d’informations personnelles sensibles.</span></li>
          </ul>
          <button type="button" class="btn btn--primary" data-close>J’ai compris, posons nos questions</button>
          <p class="intro__note">Prototype conceptuel : les réponses sont simulées à partir de données fictives.</p>
        </div>
      </div>`;
    m.hidden = false;
    m.onclick = e => { if (e.target === m || e.target.closest('[data-close]')) { m.hidden = true; const i = $('#fab-in') || $('#chat-in'); if (i && window.innerWidth > 760) i.focus(); } };
    setTimeout(() => { const b = $('.intro [data-close]'); if (b) b.focus(); }, 50);
  }

  // ------------------------------------------------------------------
  // Bulle flottante « Génie » : un mini-chat accessible partout
  // ------------------------------------------------------------------
  function renderFab() {
    const root = $('#fab');
    const show = S.role && S.view !== 'accueil' && S.view !== 'chat';
    if (!show) { root.hidden = true; S.fabOpen = false; root.innerHTML = ''; return; }
    root.hidden = false;
    if (!$('.fab__btn', root)) {
      root.innerHTML = `
        <div class="fab__panel" id="fab-panel" role="dialog" aria-label="Discuter avec Génie" hidden></div>
        <div class="fab__hint">Une question ? <b>Demandez à Génie</b></div>
        <button type="button" class="fab__btn" aria-label="Ouvrir le chat avec Génie" aria-expanded="false">${M('neutre', { bg: true })}<span class="fab__dot"></span></button>`;
      $('.fab__btn', root).onclick = () => toggleFab();
    }
    root.classList.toggle('is-open', !!S.fabOpen);
    $('.fab__btn', root).setAttribute('aria-expanded', !!S.fabOpen);
    $('#fab-panel').hidden = !S.fabOpen;
    if (S.fabOpen) renderFabPanel();
  }

  function toggleFab(open) {
    S.fabOpen = open == null ? !S.fabOpen : open;
    renderFab();
    if (S.fabOpen) chatIntro();
    if (S.fabOpen) setTimeout(() => { const i = $('#fab-in'); if (i && window.innerWidth > 760) i.focus(); }, 50);
  }

  function renderFabPanel() {
    const r = role();
    const p = $('#fab-panel');
    if (!r || !p) return;
    const msgs = initChat();
    const asked = new Set(msgs.filter(m => m.from === 'me').map(m => m.html));
    const sugg = r.suggest.map(k => D.answers[k]).filter(a => !asked.has(a.q)).slice(0, 3);
    const typing = msgs.some(m => m.from === 'typing');
    p.innerHTML = `
      <div class="fab__h">
        <button type="button" class="fab__av" data-id-open aria-label="Découvrir l’identité de Génie">${M(typing ? 'concentre' : 'neutre', { bg: true })}</button>
        <div><b>Génie</b><span>${typing ? 'consulte la base du projet…' : 'en ligne · répond avec ses sources'}</span></div>
        <button type="button" class="fab__icon" data-fab="full" title="Ouvrir en grand" aria-label="Ouvrir le chat en grand">${I('desktop')}</button>
        <button type="button" class="fab__icon" data-fab="close" title="Fermer" aria-label="Fermer le chat">${I('close')}</button>
      </div>
      <div class="fab__msgs msgs">${msgs.slice(-8).map(msgHTML).join('')}</div>
      ${sugg.length ? `<div class="suggest fab__sugg">${sugg.map(a => `<button type="button" data-q="${encodeURIComponent(a.q)}" title="${a.q}">${a.q}</button>`).join('')}</div>` : ''}
      <form class="composer fab__comp" id="fab-form" autocomplete="off">
        <input type="text" id="fab-in" placeholder="Posez votre question…" aria-label="Votre question à Génie">
        <button type="submit" class="iconbtn send" aria-label="Envoyer">${I('send')}</button>
      </form>`;
    const box = $('.fab__msgs', p);
    box.scrollTop = box.scrollHeight;
    $$('[data-q]', p).forEach(b => b.onclick = () => ask(decodeURIComponent(b.dataset.q)));
    $('#fab-form').onsubmit = e => { e.preventDefault(); const v = $('#fab-in').value.trim(); if (v) ask(v); };
    $('[data-fab=close]', p).onclick = () => toggleFab(false);
    $('[data-fab=full]', p).onclick = () => { S.fabOpen = false; go('chat', true); };
    $('[data-id-open]', p).onclick = openIdentite;
    box.onclick = e => { const a = e.target.closest('[data-doc]'); if (a) { e.preventDefault(); openDoc({ t: decodeURIComponent(a.dataset.doc), d: D.today.dateShort, k: 'doc' }); } };
  }

  function ask(text) {
    const msgs = initChat();
    if (msgs.some(m => m.from === 'typing')) return;
    msgs.push({ from: 'me', html: text.replace(/</g, '&lt;'), time: tick() });
    pushGenie(findAnswer(text));
  }

  function sendPhoto(file) {
    const reader = new FileReader();
    reader.onload = () => {
      const msgs = initChat();
      msgs.push({ from: 'me', html: 'Photo envoyée', img: reader.result, time: tick() });
      const ans = isClient()
        ? { expr: 'content', a: 'Merci pour cette photo ! Je l’ai ajoutée à votre espace personnel. Si elle montre un problème dans votre futur logement, je l’ai aussi transmise au service client avec la référence de votre lot.', src: ['Dossier client — pièces jointes, ' + D.today.dateShort] }
        : { expr: 'content', a: 'J’ai localisé la photo (<b>Grand Jardin, près de l’arbre n°47</b>, prise il y a 2 min) et je l’ai comparée au scan de samedi.<br><br>Les palettes sont maintenant à <b>environ 6 m</b> du tronc : la zone protégée de 5 m est respectée. J’ai joint la photo à l’<b>écart n°1</b> : elle prouve qu’il est traité.', src: ['Scan drone du 11/09/2027', 'Plan d’installation de chantier v3'] };
      pushGenie(ans, 1800);
    };
    reader.readAsDataURL(file);
  }

  function dictate() {
    const r = role();
    const comp = $('#composer');
    const msgs = initChat();
    const asked = new Set(msgs.filter(m => m.from === 'me').map(m => m.html));
    const next = r.suggest.map(k => D.answers[k]).find(a => !asked.has(a.q)) || D.answers.drone;
    comp.querySelector('#chat-in').style.display = 'none';
    const bar = document.createElement('div');
    bar.className = 'recbar';
    bar.innerHTML = `● Écoute… <span class="wave">${Array.from({ length: 26 }, (_, i) => `<i style="height:${6 + (i * 7) % 18}px;animation-delay:${(i % 6) * .1}s"></i>`).join('')}</span>`;
    comp.insertBefore(bar, comp.querySelector('.send'));
    $('#mic-btn').classList.add('is-rec');
    setTimeout(() => ask(next.q), 2400);
  }

  // ------------------------------------------------------------------
  // 7. Passeport durable
  // ------------------------------------------------------------------
  const PST = { promis: 'Promis', encours: 'En cours', prouve: 'Prouvé' };
  function engStatus(inds) {
    if (inds.every(i => i.s === 'prouve')) return 'prouve';
    if (inds.every(i => i.s === 'promis')) return 'promis';
    return 'encours';
  }
  const docIco = k => ({ doc: 'doc', cert: 'cert', photo: 'photo' }[k] || 'doc');

  function ppSeg() {
    const tabs = [['logement', 'passport', isClient() ? 'Mon logement' : 'Passeport par logement', 'Par logement'], ['memoire', 'layers', 'Engagements & mémoire du projet', 'Engagements & mémoire']];
    return `<div class="seg" role="tablist">${tabs.map(([k, ic, l, sh]) => `<button type="button" role="tab" class="seg__b ${S.ppTab === k ? 'is-on' : ''}" data-pp="${k}" aria-selected="${S.ppTab === k}">${I(ic)}<span class="l-long">${l}</span><span class="l-short">${sh}</span></button>`).join('')}</div>`;
  }
  function bindSeg() {
    $$('[data-pp]', $('#v-passeport')).forEach(b => b.onclick = () => { S.ppTab = b.dataset.pp; renderPassport(); });
  }

  function renderPassport() {
    if (S.ppTab === 'memoire') { renderMemoire(); bindSeg(); return; }
    const r = role();
    const u = D.units.find(x => x.id === S.unit) || D.units[0];
    const all = Object.values(u.p).flat();
    const c = { prouve: 0, encours: 0, promis: 0 };
    all.forEach(i => c[i.s]++);
    const docs = Object.entries(u.p).flatMap(([k, inds]) => inds.filter(i => i.doc).map(i => ({ ...i.doc, eng: k, ind: i.l })));
    const pct = s => (c[s] / all.length * 100).toFixed(1) + '%';
    const b = zone(u.b);

    $('#v-passeport').innerHTML = `
      ${ppSeg()}
      <div class="units" role="tablist">${D.units.map(x => `<button class="unit ${x.id === u.id ? 'is-on' : ''}" data-u="${x.id}" role="tab" aria-selected="${x.id === u.id}"><b>${x.label}${r.unit === x.id ? ' · le vôtre' : ''}</b><span>${x.kind} · clés ${x.keys}</span></button>`).join('')}</div>

      <div class="card pp-head">
        <div class="pp-head__main">
          <div class="seal"><div>Passeport<b>DURABLE</b>Génie</div></div>
          <div class="pp-head__eyebrow"><span class="eyebrow">Passeport durable · ${u.kind}</span></div>
          <div><h2>${u.label}</h2><p class="sub">${u.sub}</p></div>
          <div class="pp-head__facts">
            <span class="chip">${I('pin')} ${b.name}</span>
            <span class="chip">${I('chart')} ${D.chain[b.stage]} · ${b.pct} %</span>
            <span class="chip">${I('lock')} Remise des clés ${u.keys}</span>
          </div>
          <div class="pp-sum">
            <div class="lot__row"><span><b>${all.length} indicateurs</b> suivis pour 6 engagements</span><b>${c.prouve} prouvés</b></div>
            <div class="stack"><i class="s-prouve" style="width:${pct('prouve')}"></i><i class="s-encours" style="width:${pct('encours')}"></i><i class="s-promis" style="width:${pct('promis')}"></i></div>
            <div class="stack-l"><span><i style="background:var(--ok)"></i>Prouvé · ${c.prouve}</span><span><i style="background:#D6A445"></i>En cours · ${c.encours}</span><span><i style="background:var(--line-2)"></i>Promis · ${c.promis}</span></div>
          </div>
        </div>
        <div class="pp-head__side">
          ${M(c.prouve >= c.promis ? 'content' : 'neutre', { bg: true })}
          <p>Ce passeport vous sera remis <b>avec les clés</b>. Chaque promesse y est reliée à sa preuve, comme l’exige la directive EmpCo.</p>
          <button class="btn btn--primary" id="pp-dl">${I('download')} Télécharger (PDF)</button>
          <button class="btn btn--ghost" id="pp-share">${I('send')} Partager avec le syndic</button>
        </div>
      </div>

      <div class="scale"><span class="eyebrow" style="margin-right:4px">De la promesse à la preuve</span>
        <span class="pill pill--promis">○ Promis</span>${I('arrow')}<span class="pill pill--encours">◐ En cours</span>${I('arrow')}<span class="pill pill--prouve">● Prouvé</span>
      </div>

      <div class="pp-grid">${Object.entries(u.p).map(([k, inds]) => {
        const e = D.engagements[k];
        const s = engStatus(inds);
        return `
          <article class="card ppe">
            <div class="ppe__h">
              <div class="ppe__num eng--${k}" style="padding:0"><span class="eng__i" style="width:40px;height:40px;border-radius:12px">${I(k)}</span><small>${e.n}</small></div>
              <div><span class="eyebrow">Engagement ${e.n}</span><h3>${e.title}</h3></div>
              <span class="pill pill--${s}">${PST[s]}</span>
            </div>
            <div class="ppe__promise"><b>Promesse :</b><span>${e.promise}</span></div>
            <div class="inds">${inds.map(i => `
              <div class="ind">
                <div class="ind__l">${i.l}<span>Objectif : ${i.target}</span></div>
                <div class="track-wrap" title="${PST[i.s]}"><div class="track"><i class="on"></i><i class="${i.s === 'encours' ? 'wip' : i.s === 'prouve' ? 'on' : ''}"></i><i class="${i.s === 'prouve' ? 'on' : ''}"></i></div></div>
                <div class="ind__v"><span>${i.value}</span>${i.doc
                  ? `<a href="#" class="doclink" data-doc='${JSON.stringify(i.doc).replace(/'/g, '&#39;')}'>${I(docIco(i.doc.k))} ${i.doc.t}</a>`
                  : `<span class="doclink doclink--none">${I('clock')} Preuve à venir</span>`}</div>
              </div>`).join('')}
            </div>
          </article>`;
      }).join('')}</div>

      <div class="card">
        <div class="card__h"><h2>Documents justificatifs</h2><span class="sub">${docs.length} pièces horodatées et vérifiées par Génie</span></div>
        <div class="card__b"><table class="docs">
          <thead><tr><th>Document</th><th class="hide-m">Engagement</th><th class="hide-m">Date</th><th></th></tr></thead>
          <tbody>${docs.map(d => `<tr>
            <td><div class="dt"><i>${I(docIco(d.k))}</i><div><b>${d.t}</b><div style="font-size:12px;color:var(--ink-3)">${d.ind}</div></div></div></td>
            <td class="hide-m">${engChip(d.eng)}</td><td class="hide-m">${d.d}</td>
            <td><button data-doc='${JSON.stringify(d).replace(/'/g, '&#39;')}'>${I('eye')} Voir</button></td></tr>`).join('')}</tbody>
        </table></div>
      </div>`;

    bindSeg();
    $$('.unit').forEach(x => x.onclick = () => { S.unit = x.dataset.u; renderPassport(); });
    $$('[data-doc]', $('#v-passeport')).forEach(x => x.onclick = e => { e.preventDefault(); openDoc(JSON.parse(x.dataset.doc)); });
    $('#pp-dl').onclick = () => toast(`Passeport ${u.label} généré (PDF, ${docs.length} annexes). Démo : aucun fichier réel.`, 'content');
    $('#pp-share').onclick = () => toast('Lien de partage sécurisé créé (valable 30 jours). Démo.', 'neutre');
  }

  function openDoc(d) {
    const m = $('#modal');
    m.classList.remove('modal--sheet');
    const label = { doc: 'Document', cert: 'Certificat / procès-verbal', photo: 'Photo de chantier' }[d.k] || 'Document';
    m.innerHTML = `
      <div class="docview" role="dialog" aria-label="${d.t}">
        <button class="modal__x" data-close aria-label="Fermer">${I('close')}</button>
        <div class="docview__h">${I(docIco(d.k))}<div><b>${d.t}</b><small>${label} · ${d.d}</small></div></div>
        <div class="docview__b">
          <span class="docview__fake">Document fictif — illustration du prototype</span>
          ${d.k === 'photo' ? `<div style="height:200px;border-radius:10px;overflow:hidden;position:relative">${DronePhoto.svg('facade')}</div>` : `<div class="lines">${[92, 100, 76, 88, 60, 95, 40].map(w => `<i style="width:${w}%"></i>`).join('')}</div>`}
          <div class="docview__stamp">${M('content', { bg: true })}<div><b>Vérifié et horodaté par Génie</b><br><span style="font-size:12px">Empreinte du document #A3F9-${(d.t.length * 7919 % 9000 + 1000)} · stocké dans la base du projet · lié à l’engagement concerné.</span></div></div>
        </div>
      </div>`;
    m.hidden = false;
    m.onclick = e => { if (e.target === m || e.target.closest('[data-close]')) m.hidden = true; };
  }

  // ------------------------------------------------------------------
  // 7 bis. Veille des prix des matériaux
  // ------------------------------------------------------------------
  const eur = n => (n < 0 ? '−' : '+') + Math.abs(n).toLocaleString('fr-BE') + ' €';
  const num = n => n.toLocaleString('fr-BE');
  const keur = n => (n < 0 ? '−' : '+') + Math.round(Math.abs(n) / 1000).toLocaleString('fr-BE') + ' k€';
  const RISK = { eleve: ['Élevé', 'bad', 'alert'], moyen: ['Moyen', 'wip', 'eye'], faible: ['Faible', 'ok', 'check'] };
  const riskChip = r => `<span class="risk risk--${RISK[r][1]}">${I(RISK[r][2])}${RISK[r][0]}</span>`;

  function sparkline(s) {
    const w = 84, h = 26, min = Math.min(...s), max = Math.max(...s), sp = (max - min) || 1;
    const pts = s.map((v, i) => `${(i / (s.length - 1) * (w - 4) + 2).toFixed(1)},${(h - 3 - (v - min) / sp * (h - 6)).toFixed(1)}`).join(' ');
    const last = pts.split(' ').pop().split(',');
    return `<svg class="spark" viewBox="0 0 ${w} ${h}" aria-hidden="true"><polyline points="${pts}" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/><circle cx="${last[0]}" cy="${last[1]}" r="2.6" fill="currentColor"/></svg>`;
  }

  function priceChart(m) {
    const P = D.prices;
    const sm = isMobile();
    const W = sm ? 360 : 640, H = sm ? 250 : 290, L = sm ? 40 : 52, R = sm ? 92 : 150, T = 16, B = 30;
    const every = sm ? 3 : 2;
    const series = [{ key: 'durable', label: m.durable.label, s: m.durable.s, cls: 's1' }];
    if (m.alt) series.push({ key: 'alt', label: m.alt.label, s: m.alt.s, cls: 's2' });
    const all = series.flatMap(x => x.s).concat([m.budget]);
    let lo = Math.min(...all), hi = Math.max(...all);
    const pad = (hi - lo) * .12 || hi * .1; lo = Math.max(0, lo - pad); hi += pad;
    const step = Math.pow(10, Math.floor(Math.log10((hi - lo) / 4)));
    const tick = [1, 2, 2.5, 5, 10].map(f => f * step).find(t => (hi - lo) / t <= 5);
    lo = Math.floor(lo / tick) * tick; hi = Math.ceil(hi / tick) * tick;
    const x = i => L + i / (P.months.length - 1) * (W - L - R);
    const y = v => T + (hi - v) / (hi - lo) * (H - T - B);
    const ticks = []; for (let t = lo; t <= hi + 1e-9; t += tick) ticks.push(t);
    const path = s => s.map((v, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ');
    // étiquettes directes en fin de courbe, écartées si elles se chevauchent
    const ends = series.map(se => ({ se, yy: y(se.s[se.s.length - 1]) }));
    if (ends.length === 2 && Math.abs(ends[0].yy - ends[1].yy) < 30) {
      const mid = (ends[0].yy + ends[1].yy) / 2, up = ends[0].yy < ends[1].yy ? 0 : 1;
      ends[up].yy = mid - 15; ends[1 - up].yy = mid + 15;
    }
    const by = y(m.budget);
    return `
      <div class="pchart" data-lo="${lo}" data-hi="${hi}" data-l="${L}" data-r="${R}">
        ${series.length > 1 ? `<div class="pchart__legend">${series.map(se => `<span><i class="${se.cls}"></i>${se.label}</span>`).join('')}<span><i class="ref"></i>Prix retenu au budget</span></div>` : `<div class="pchart__legend"><span><i class="ref"></i>Prix retenu au budget</span></div>`}
        <svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Évolution du prix : ${m.nom}, de ${m.durable.s[0]} à ${m.now} ${m.unit} en 12 mois">
          ${ticks.map(t => `<line class="grid" x1="${L}" x2="${W - R}" y1="${y(t)}" y2="${y(t)}"/><text class="ax" x="${L - 8}" y="${y(t) + 4}" text-anchor="end">${num(t)}</text>`).join('')}
          ${P.months.map((mo, i) => i % every === 0 ? `<text class="ax" x="${x(i)}" y="${H - 8}" text-anchor="middle">${mo}</text>` : '').join('')}
          <line class="refline" x1="${L}" x2="${W - R}" y1="${by}" y2="${by}"/>
          <text class="reflabel" x="${W - R - 6}" y="${by - 6}" text-anchor="end">Budget : ${num(m.budget)} ${m.unit}</text>
          ${series.map(se => `<path class="ln ${se.cls}" d="${path(se.s)}"/>`).join('')}
          ${series.map(se => { const i = se.s.length - 1; return `<circle class="end ${se.cls}" cx="${x(i)}" cy="${y(se.s[i])}" r="4.5"/>`; }).join('')}
          ${ends.map(({ se, yy }) => `<text class="dl" x="${x(P.months.length - 1) + 10}" y="${yy + 4}"><tspan class="dl__v">${num(se.s[se.s.length - 1])} ${m.unit}</tspan><tspan class="dl__n" x="${x(P.months.length - 1) + 10}" dy="14">${se.key === 'durable' ? 'option durable' : 'alternative'}</tspan></text>`).join('')}
          <g class="hover" visibility="hidden"><line class="cross" y1="${T}" y2="${H - B}"/>${series.map(se => `<circle class="hdot ${se.cls}" r="5"/>`).join('')}</g>
          <rect class="hit" x="${L}" y="${T}" width="${W - L - R}" height="${H - T - B}" fill="transparent"/>
        </svg>
        <div class="pchart__tip" hidden></div>
      </div>`;
  }

  function bindChart(m) {
    const P = D.prices;
    const root = $('.pchart');
    const svg = $('svg', root), tip = $('.pchart__tip', root), g = $('.hover', svg);
    const vb = svg.viewBox.baseVal;
    const L = +root.dataset.l, R = +root.dataset.r, T = 16, B = 30, W = vb.width, H = vb.height;
    const series = [m.durable.s].concat(m.alt ? [m.alt.s] : []);
    const lo = +root.dataset.lo, hi = +root.dataset.hi;
    const y = v => T + (hi - v) / (hi - lo) * (H - T - B);
    const x = i => L + i / (P.months.length - 1) * (W - L - R);
    const hit = $('.hit', svg);
    const move = e => {
      const pt = svg.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY;
      const p = pt.matrixTransform(svg.getScreenCTM().inverse());
      const i = Math.max(0, Math.min(P.months.length - 1, Math.round((p.x - L) / (W - L - R) * (P.months.length - 1))));
      g.setAttribute('visibility', 'visible');
      $('.cross', g).setAttribute('x1', x(i)); $('.cross', g).setAttribute('x2', x(i));
      $$('.hdot', g).forEach((c, k) => { c.setAttribute('cx', x(i)); c.setAttribute('cy', y(series[k][i])); });
      const d = m.durable.s[i];
      tip.innerHTML = `<b>${P.months[i]}</b>
        <span><i class="s1"></i>Option durable <em>${num(d)} ${m.unit}</em></span>
        ${m.alt ? `<span><i class="s2"></i>Alternative <em>${num(m.alt.s[i])} ${m.unit}</em></span><span class="gap">Écart : ${num(+(d - m.alt.s[i]).toFixed(1))} ${m.unit}</span>` : ''}
        <span class="gap">Vs budget : ${d >= m.budget ? '+' : '−'}${num(Math.abs(+(d - m.budget).toFixed(1)))} ${m.unit}</span>`;
      const rc = root.getBoundingClientRect(), sr = svg.getBoundingClientRect();
      const px = (x(i) / W) * sr.width + (sr.left - rc.left);
      tip.style.left = Math.min(px + 14, rc.width - 210) + 'px';
      tip.style.top = ((y(d) / H) * sr.height + (sr.top - rc.top) - 20) + 'px';
      tip.hidden = false;
    };
    hit.addEventListener('pointermove', move);
    hit.addEventListener('pointerdown', move); // au doigt : un appui affiche la valeur
    hit.addEventListener('pointerleave', () => { g.setAttribute('visibility', 'hidden'); tip.hidden = true; });
  }

  function renderPrix() {
    const P = D.prices;
    const m = P.materials.find(x => x.k === S.mat) || P.materials[0];
    S.mat = m.k;
    const alertes = P.materials.filter(x => x.var12 >= P.threshold).length;
    const exposes = new Set(P.materials.filter(x => x.risk !== 'faible').map(x => x.eng)).size;
    $('#v-prix').innerHTML = `
      <div class="genie-line">
        <div class="genie-line__av">${M('concentre', { bg: true })}</div>
        <div class="genie-line__txt">Je surveille chaque mois le prix des matériaux qui conditionnent nos engagements. Quand l’option durable devient beaucoup plus chère que prévu, la tentation de choisir une alternative moins chère grandit : <b>je vous alerte avant que l’engagement ne soit rompu</b>, et je propose comment le financer.</div>
      </div>

      <div class="kpis">
        <div class="card kpi"><div class="kpi__ico kpi__ico--brick">${I('chart')}</div><div><div class="kpi__v" title="${eur(P.hausses)}">${keur(P.hausses)}</div><div class="kpi__l">Surcoût des matériaux durables restant à acheter</div></div></div>
        <div class="card kpi"><div class="kpi__ico">${I('check')}</div><div><div class="kpi__v" title="${eur(-P.baisses)}">${keur(-P.baisses)}</div><div class="kpi__l">Économies (PAC et photovoltaïque moins chers)</div></div></div>
        <div class="card kpi"><div class="kpi__ico kpi__ico--amber">${I('alert')}</div><div><div class="kpi__v">${alertes}</div><div class="kpi__l">Matériaux au-dessus du seuil d’alerte (+${P.threshold} % en 12 mois)</div></div></div>
        <div class="card kpi"><div class="kpi__ico">${I('layers')}</div><div><div class="kpi__v">${exposes}<small style="color:var(--ink-3)">/ 6</small></div><div class="kpi__l">Engagements exposés à une hausse</div></div></div>
      </div>

      <div class="prix-insight">${I('sparkle')}<p><b>Les baisses couvrent ${P.couverture} % des hausses.</b> Plutôt que de choisir des alternatives moins chères, Génie propose de réserver ces économies dans une provision « engagements durables ». Le reste (${eur(P.hausses - P.baisses)}) est à arbitrer au comité de jeudi.</p><button class="btn btn--primary btn--sm" data-go="taches">Voir la tâche</button></div>

      <div class="card">
        <div class="card__h"><h2>Veille des prix</h2><span class="sub">septembre 2026 → septembre 2027 · mis à jour ${P.updated} · cliquez sur une ligne</span></div>
        <div class="card__b matrix-wrap">
          <table class="matrix prix-table">
            <thead><tr><th>Matériau</th><th>Engagement</th><th>12 mois</th><th>Prix actuel</th><th>Budget</th><th>Variation</th><th>Impact budget</th><th>Risque</th></tr></thead>
            <tbody>${P.materials.map(x => `
              <tr data-mat="${x.k}" class="${x.k === m.k ? 'is-sel' : ''}">
                <td><b>${x.nom}</b><div class="muted" style="font-size:12px">${num(x.qty)} ${x.qtyUnit}</div><div class="only-m prix-m">${num(x.now)} ${x.unit} · <span class="${x.impact > 0 ? 'imp-up' : 'imp-down'}">${eur(x.impact)}</span></div></td>
                <td>${engChip(x.eng)}</td>
                <td class="spark-cell spark-cell--${x.var12 >= P.threshold ? 'up' : x.var12 < 0 ? 'down' : 'flat'}">${sparkline(x.durable.s)}</td>
                <td><b>${num(x.now)}</b> <span class="muted">${x.unit}</span></td>
                <td class="muted">${num(x.budget)}</td>
                <td><span class="var var--${x.var12 >= P.threshold ? 'up' : x.var12 < 0 ? 'down' : 'flat'}">${x.var12 > 0 ? '▲ +' : x.var12 < 0 ? '▼ ' : ''}${x.var12} %</span></td>
                <td class="${x.impact > 0 ? 'imp-up' : 'imp-down'}">${eur(x.impact)}</td>
                <td>${riskChip(x.risk)}</td>
              </tr>`).join('')}
            </tbody>
          </table>
        </div>
      </div>

      <div class="prix-detail">
        <div class="card">
          <div class="card__h"><h2>${m.nom} : option durable ou alternative ?</h2><span class="sub">prix unitaire en ${m.unit}</span></div>
          <div class="card__b">
            ${priceChart(m)}
            <details class="pdata"><summary>Voir les données</summary>
              <table class="docs"><thead><tr><th>Mois</th><th>Option durable</th>${m.alt ? '<th>Alternative</th><th>Écart</th>' : ''}</tr></thead>
              <tbody>${P.months.map((mo, i) => `<tr><td>${mo}</td><td>${num(m.durable.s[i])} ${m.unit}</td>${m.alt ? `<td>${num(m.alt.s[i])} ${m.unit}</td><td>${num(+(m.durable.s[i] - m.alt.s[i]).toFixed(1))} ${m.unit}</td>` : ''}</tr>`).join('')}</tbody></table>
            </details>
          </div>
        </div>
        <div class="card prix-ana">
          <div class="prix-ana__h">${riskChip(m.risk)}${engChip(m.eng, true)}</div>
          <div class="prix-ana__nums">
            <div><b>${m.var12 > 0 ? '+' : ''}${m.var12} %</b><span>en 12 mois</span></div>
            <div><b>${eur(m.impact)}</b><span>vs budget, sur ${num(m.qty)} ${m.qtyUnit.split(' ')[0]}</span></div>
            ${m.alt ? `<div><b>${num(m.gapAlt)} ${m.unit}</b><span>d’écart avec l’alternative</span></div>` : ''}
          </div>
          <section><span class="eyebrow">Ce que ça menace</span><p>${m.menace}</p></section>
          <section class="prix-alt"><span class="eyebrow">Alternative moins chère</span>
            ${m.alt ? `<p><b>${m.alt.label}</b> <span class="spill spill--bad">Non conforme</span></p><p class="muted">${m.alt.why}</p>` : `<p class="muted">${m.altNote}</p>`}
          </section>
          <section class="obs__action prix-prop">${M(m.risk === 'faible' ? 'content' : 'concentre', { bg: true })}<div><b>Ce que Génie propose</b><ul>${m.propose.map(p => `<li>${p}</li>`).join('')}</ul></div></section>
          <div class="prix-ana__act">
            ${m.risk !== 'faible' ? `<button class="btn btn--primary btn--sm" id="prix-task">${I('tasks')} Créer la tâche d’achat</button>` : ''}
            <button class="btn btn--ghost btn--sm" id="prix-ask">${I('chat')} Demander à Génie</button>
          </div>
          <span class="jr-src">Source : ${P.source}</span>
        </div>
      </div>`;

    $$('.prix-table tbody tr').forEach(tr => tr.onclick = () => { S.mat = tr.dataset.mat; renderPrix(); });
    $$('[data-go]', $('#v-prix')).forEach(b => b.onclick = () => go(b.dataset.go));
    if ($('#prix-task')) $('#prix-task').onclick = () => toast(`Tâche créée pour l’acheteuse : sécuriser le prix « ${m.nom} ». Démo.`, 'content');
    $('#prix-ask').onclick = () => { go('chat'); setTimeout(() => ask(D.answers.prixMat.q), 150); };
    bindChart(m);
  }

  // ------------------------------------------------------------------
  // 8. Engagements et mémoire du projet (version Nathan)
  // ------------------------------------------------------------------
  function renderMemoire() {
    const f = S.decFilter;
    const decs = D.decisions.filter(d => f === 'tous' || d.eng === f);
    $('#v-passeport').innerHTML = `
      ${ppSeg()}
      <div class="genie-line">
        <div class="genie-line__av">${M('neutre', { bg: true })}</div>
        <div class="genie-line__txt">Je garde la <b>mémoire de chaque décision</b> : pourquoi elle a été prise, par qui, et à qui la rappeler. Ainsi, aucun engagement ne se perd entre les études et la remise des clés.</div>
      </div>

      <section>
        <div class="sec-h"><h2>Les 6 engagements durables</h2><span>de la promesse à la preuve</span></div>
        <div class="memgrid">${D.engTrack.map(t => {
          const e = D.engagements[t.k];
          return `<article class="card mem">
            <div class="mem__h"><span class="mem__n">${e.n}</span>${engChip(t.k)}<span class="engscan__etat engscan__etat--${etatClass(t.etat)}">${t.etat}</span></div>
            <b class="mem__p">${t.promesse}</b>
            <div class="mem__bar"><div class="bar"><i class="t" style="width:${t.pct}%;background:var(--forest)"></i></div><span>${t.pct} %</span></div>
            <dl><dt>Dernière preuve</dt><dd>${t.preuve}</dd><dt>Garant</dt><dd>${t.garant}</dd></dl>
          </article>`;
        }).join('')}</div>
      </section>

      <section class="card card__b">
        <div class="sec-h"><h2>Les 16 jalons du projet</h2><span>nous sommes en ${D.jalons[D.jalonNow]}</span></div>
        <div class="jalons">${D.jalons.map((j, i) => {
          const sp = j.indexOf(' ');
          return `<div class="jalon jalon--${i < D.jalonNow ? 'done' : i === D.jalonNow ? 'now' : 'todo'}"><b>${j.slice(0, sp)}</b><span>${j.slice(sp + 1)}</span></div>`;
        }).join('')}</div>
      </section>

      <section>
        <div class="sec-h"><h2>Journal des décisions</h2><span>${decs.length} décision${decs.length > 1 ? 's' : ''}</span></div>
        <div class="filters">${['tous', 'energie', 'ressources', 'eau', 'nature', 'sante', 'mobilite'].map(k =>
          `<button class="filter ${f === k ? 'is-on' : ''}" data-df="${k}">${k === 'tous' ? 'Tous' : D.engagements[k].short}</button>`).join('')}</div>
        <div class="decs">${decs.map(d => `
          <article class="card dec">
            <div class="dec__side"><b>${d.date}</b><span>${d.jalon}</span></div>
            <div class="dec__main">
              <div class="dec__top"><h3>${d.titre}</h3>${engChip(d.eng)}</div>
              <p><b>Pourquoi :</b> ${d.pourquoi}</p>
              <div class="dec__meta"><span>${I('user')} Décidé par : ${d.qui}</span><span>${I('bell')} Génie le rappelle à : ${d.rappel}</span></div>
            </div>
          </article>`).join('')}</div>
      </section>`;
    $$('[data-df]').forEach(b => b.onclick = () => { S.decFilter = b.dataset.df; renderPassport(); });
  }

  // ------------------------------------------------------------------
  // 9. Identité de Génie (planche de présentation — version Nathan)
  // ------------------------------------------------------------------
  function openIdentite() {
    const m = $('#modal');
    m.classList.remove('modal--sheet');
    m.innerHTML = `<div class="idmodal" role="dialog" aria-label="Identité de Génie"><button class="modal__x" data-close aria-label="Fermer">${I('close')}</button>${identiteHTML()}</div>`;
    m.hidden = false;
    m.onclick = e => { if (e.target === m || e.target.closest('[data-close]')) m.hidden = true; };
  }

  function identiteHTML() {
    const exprs = [['neutre', 'Neutre', 'accueil, réponses'], ['content', 'Content', 'tâche validée, bonne nouvelle'], ['concentre', 'Concentré', 'analyse du scan'], ['alerte', 'Alerte', 'retard ou écart']];
    const colors = [['#E43017', 'Rouge T&P', 'accents, alertes'], ['#1A1A1A', 'Noir', 'textes, navigation'], ['#FFFFFF', 'Blanc', 'fonds, cartes'], ['#D02A12', 'Rouge boutons', 'lisibilité des actions']];
    return `
      <div class="id">
        <div class="id__hero">
          <div class="id__mascot">${M('neutre', { bg: true })}</div>
          <span class="id__name">Génie</span>
          <span>L’assistant du Quartier du Génie</span>
          <small>Thomas &amp; Piron</small>
        </div>
        <div class="id__body">
          <section><span class="eyebrow">Pourquoi un bélier ?</span>
            <p>Le bélier rappelle le génie militaire qui a occupé la caserne : il avance, il ouvre la voie et il n’oublie rien. Ses cornes en spirale évoquent la mémoire du projet, qui s’enroule au fil des années de chantier. Son casque de chantier rappelle qu’il est sur le terrain chaque semaine, et son nom fait aussi penser au génie qui exauce les vœux.</p></section>
          <section><span class="eyebrow">Quatre expressions</span>
            <div class="id__exprs">${exprs.map(([k, l, w]) => `<div class="card id__expr">${M(k, { bg: true })}<b>${l}</b><span>${w}</span></div>`).join('')}</div></section>
          <section><span class="eyebrow">Couleurs</span>
            <div class="id__colors">${colors.map(([c, l, u]) => `<div><i style="background:${c}"></i><b>${l}</b><span>${c} · ${u}</span></div>`).join('')}</div></section>
          <section><span class="eyebrow">Typographie</span>
            <div class="id__type"><div class="card"><span style="font-family:var(--serif);font-size:30px;font-weight:600">Space Grotesk</span><span>Titres et chiffres clés</span></div><div class="card"><span style="font-family:var(--sans);font-size:24px">Inter</span><span>Textes de l’interface</span></div></div></section>
          <section><span class="eyebrow">Personnalité</span>
            <div class="id__traits">
              <div class="card"><b>Proactif</b><span>Il apporte l’info avant qu’on la cherche.</span></div>
              <div class="card"><b>Fiable</b><span>Chaque réponse cite sa source et sa date.</span></div>
              <div class="card"><b>Bref</b><span>Phrases courtes, vouvoiement, sans jargon inutile.</span></div>
            </div></section>
          <section><span class="eyebrow">Comment ça marche</span>
            <div class="id__how">
              <div class="card"><small>LE WEEK-END</small><b>Le drone scanne</b><span>Photos et modèle 3D de tout le chantier.</span></div>
              <span aria-hidden="true">→</span>
              <div class="card"><small>DIMANCHE</small><b>Génie analyse</b><span>Avancement, écarts, engagements, météo, plannings.</span></div>
              <span aria-hidden="true">→</span>
              <div class="card"><small>LUNDI MATIN</small><b>Chacun est informé</b><span>~1 000 collaborateurs et les clients, chacun selon son rôle.</span></div>
            </div></section>
        </div>
      </div>`;
  }

  // ------------------------------------------------------------------
  // Aperçu mobile (iframe de la même page, en largeur téléphone)
  // ------------------------------------------------------------------
  function openMobilePreview() {
    const p = $('#mprev');
    const views = [['journee', 'Ma journée'], ['notifications', 'Notifications'], ['chat', 'Demander à Génie'], ['taches', 'Usage chantier · tâches'], ['avancement', 'Scan drone'], ['passeport', 'Passeport durable']];
    let cur = views.some(v => v[0] === S.view) ? S.view : 'journee';
    const src = v => `index.html?embed=1&role=${S.role}#/${v}`;
    p.innerHTML = `
      <button class="mprev__x" aria-label="Fermer l’aperçu">${I('close')}</button>
      <div class="mprev__side">
        <span class="eyebrow" style="color:#FF8A70">Aperçu mobile</span>
        <h2>Génie dans la poche</h2>
        <p>Sur chantier comme à la maison : briefing, chat et tâches tiennent dans une main. Profil : <b>${role().l}</b>.</p>
        <div class="mprev__nav">${views.map(([k, l]) => `<button data-v="${k}" class="${k === cur ? 'is-on' : ''}">${I(VIEWS[k].ico)} ${l}</button>`).join('')}</div>
      </div>
      <div class="phone"><div class="phone__screen"><iframe title="Aperçu mobile de Génie" src="${src(cur)}"></iframe></div></div>`;
    p.hidden = false;
    const frame = $('iframe', p);
    $$('.mprev__nav button', p).forEach(b => b.onclick = () => {
      cur = b.dataset.v;
      $$('.mprev__nav button', p).forEach(x => x.classList.toggle('is-on', x === b));
      frame.src = src(cur);
    });
    $('.mprev__x', p).onclick = () => { p.hidden = true; p.innerHTML = ''; };
    p.onclick = e => { if (e.target === p) { p.hidden = true; p.innerHTML = ''; } };
  }

  // ------------------------------------------------------------------
  // Démarrage
  // ------------------------------------------------------------------
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') { if (S.fabOpen && $('#modal').hidden) toggleFab(false); closeSheet(); if (!$('#mprev').hidden) { $('#mprev').hidden = true; $('#mprev').innerHTML = ''; } }
  });
  window.addEventListener('hashchange', route);
  if (EMBED) document.documentElement.classList.add('embed');
  staticShell();

  const qRole = params.get('role');
  if (qRole && D.roles.some(r => r.k === qRole)) {
    setRole(qRole);
    if (!location.hash) location.hash = '#/journee';
  }
  route();
})();
