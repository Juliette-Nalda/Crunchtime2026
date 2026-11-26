/* =========================================================
   GÉNIE — logique de la maquette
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
    notifications: { t: 'Notification du jour', short: 'Notifs', ico: 'bell' },
    avancement: { t: 'Avancement du chantier', short: 'Avancement', ico: 'chart' },
    taches: { t: 'Tâches du jour', short: 'Tâches', ico: 'tasks' },
    chat: { t: 'Chat avec Génie', short: 'Génie', ico: 'chat' },
    passeport: { t: 'Passeport durable', short: 'Passeport', ico: 'passport' }
  };

  const S = {
    role: null,
    pending: 'chef',
    view: 'accueil',
    building: null,
    unit: null,
    filter: 'tous',
    tasks: {},
    chats: {},
    clock: 8 * 60 + 12,
    scan: null
  };
  D.tasks.forEach(t => { S.tasks[t.id] = t.status; });

  const role = () => D.roles.find(r => r.k === S.role);
  const isClient = () => role() && role().g === 'client';
  const firstName = r => r.hi || r.who.split(' ')[0];
  const tick = () => { S.clock += 1; const h = Math.floor(S.clock / 60), m = S.clock % 60; return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`; };
  const fmtN = n => n.toLocaleString('fr-BE');

  // ------------------------------------------------------------------
  // Helpers d'affichage
  // ------------------------------------------------------------------
  function engChip(k, short) {
    const e = D.engagements[k];
    return `<span class="eng eng--${k}" title="Engagement ${e.n} — ${e.title}"><span class="eng__i">${I(k)}</span>${short ? e.n + '. ' + e.title : e.title}</span>`;
  }
  function ring(p, size) {
    const r = 15.9, c = 2 * Math.PI * r;
    return `<div class="ring" style="${size ? `width:${size}px;height:${size}px` : ''}"><svg viewBox="0 0 36 36"><circle cx="18" cy="18" r="${r}" fill="none" stroke="#EEE6D6" stroke-width="3.4"/><circle cx="18" cy="18" r="${r}" fill="none" stroke="#1F3A2B" stroke-width="3.4" stroke-linecap="round" stroke-dasharray="${c * p / 100} ${c}"/></svg><span>${p}%</span></div>`;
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
    el.innerHTML = `${M(expr || 'content')}<div>${msg}</div>`;
    $('#toasts').appendChild(el);
    setTimeout(() => { el.classList.add('out'); setTimeout(() => el.remove(), 300); }, 3600);
  }

  // ------------------------------------------------------------------
  // Coquille : navigation, en-têtes
  // ------------------------------------------------------------------
  function renderShell() {
    const r = role();
    const n = openCount();
    $('#nav').innerHTML = Object.entries(VIEWS).map(([k, v]) =>
      `<a href="#/${k}" class="${S.view === k ? 'is-on' : ''}">${I(v.ico)}<span>${v.t}</span>${k === 'taches' && n ? `<span class="badge">${n}</span>` : ''}</a>`).join('');
    $('#tabbar').innerHTML = Object.entries(VIEWS).map(([k, v]) =>
      `<a href="#/${k}" class="${S.view === k ? 'is-on' : ''}">${I(v.ico)}<span>${v.short}</span>${k === 'taches' && n ? `<span class="badge">${n}</span>` : ''}</a>`).join('');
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

  function staticShell() {
    $('#brand-av').innerHTML = M('neutre');
    $('#mtop-av').innerHTML = M('neutre');
    $('#chip-scan').innerHTML = `Scan drone ${D.today.scanTime} analysé`;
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
  function go(view) { location.hash = '#/' + view; }

  function route() {
    let v = (location.hash.replace('#/', '') || '').split('?')[0];
    if (!S.role) v = 'accueil';
    if (!VIEWS[v] && v !== 'accueil') v = 'avancement';
    S.view = v;
    $('#app').classList.toggle('is-login', v === 'accueil');
    $$('#views > .view').forEach(s => { s.hidden = s.dataset.view !== v; });
    if (S.scan && v !== 'avancement') { S.scan.destroy(); S.scan = null; }
    ({ accueil: renderLogin, notifications: renderNotifs, avancement: renderDash, taches: renderTasks, chat: renderChat, passeport: renderPassport })[v]();
    renderShell();
    window.scrollTo(0, 0);
  }

  // ------------------------------------------------------------------
  // 1. Connexion & choix du profil
  // ------------------------------------------------------------------
  const roleIntro = {
    interne: 'Je vous prépare chaque matin l’analyse du scan drone, vos tâches priorisées et les engagements durables à ne pas perdre de vue.',
    externe: 'Je vous transmets uniquement ce qui concerne vos interventions : écarts détectés, accès, documents et validations attendues.',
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
            <h1>Bonjour, je suis Génie,<br>le gardien du quartier.</h1>
            <p>Je connais chaque plan, chaque contrôle et chaque engagement de ce projet. Posez-moi vos questions, je vous réponds avec mes sources.</p>
          </div>
          <div class="login__facts">
            <div><b>9 ha</b><span>ancienne caserne</span></div>
            <div><b>445</b><span>équivalents-logements</span></div>
            <div><b>6</b><span>engagements durables</span></div>
          </div>
        </div>
        <div class="login__panel">
          <header>
            <div class="eyebrow">Connexion</div>
            <h2>Qui êtes-vous dans le projet ?</h2>
            <p>Génie adapte son ton, ses notifications et vos tâches à votre rôle. Choisissez un profil pour découvrir le prototype.</p>
          </header>
          ${D.groups.map(g => `
            <div class="rolegrp">
              <h3>${g.l}</h3>
              <div class="roles">${D.roles.filter(r => r.g === g.k).map(r =>
                `<button type="button" class="role ${r.k === S.pending ? 'is-on' : ''}" data-role="${r.k}" aria-pressed="${r.k === S.pending}">${r.l}</button>`).join('')}</div>
            </div>`).join('')}
          <div class="login__sel">
            <div class="genie-line__av">${M('content')}</div>
            <p><b>${sel.who} — ${sel.l}</b><br>${roleIntro[grp.k]}</p>
            <button type="button" class="btn btn--primary" id="enter">Entrer dans le quartier ${I('arrow')}</button>
          </div>
          <p class="login__note">${I('lock')} Connexion simulée. Dans le produit réel, le profil serait lié à un compte sécurisé.</p>
        </div>
      </div>`;
    $$('.role', $('#v-accueil')).forEach(b => b.onclick = () => { S.pending = b.dataset.role; renderLogin(); });
    $('#enter').onclick = () => enter(S.pending, true);
  }

  function enter(k, withPopin) {
    S.role = k;
    const r = role();
    S.building = r.focus;
    S.unit = r.unit || 'C-3.04';
    S.filter = 'tous';
    if (location.hash === '#/avancement') route(); else go('avancement');
    if (withPopin) setTimeout(openPopin, 650);
  }

  // ------------------------------------------------------------------
  // 2. Notification du jour
  // ------------------------------------------------------------------
  function popinHTML(r, closable) {
    const n = r.notif;
    return `
      <div class="popin" role="dialog" aria-label="Notification du jour">
        ${closable ? `<button class="modal__x" data-close aria-label="Fermer">${I('close')}</button>` : ''}
        <div class="popin__top popin__top--${n.expr}">
          <div class="popin__mascot">${M(n.expr, { full: true })}</div>
          <div class="popin__intro">
            <small>Bonjour ${firstName(r)} · ${r.l}</small>
            <h3>${n.title}</h3>
            <span>${I('drone')} Scan du ${D.today.dateShort} à ${D.today.scanTime} · analysé à ${D.today.analysedAt}</span>
          </div>
        </div>
        <div class="popin__body">
          <p>${n.body}</p>
          <div class="stats">${n.stats.map(([v, l]) => `<div class="stat"><b>${v}</b><span>${l}</span></div>`).join('')}</div>
          <div class="popin__act">
            <button class="btn btn--primary" data-go="taches">${I('tasks')} Voir mes tâches</button>
            <button class="btn btn--ghost" data-go="chat">${I('chat')} Demander à Génie</button>
          </div>
        </div>
      </div>`;
  }

  function openPopin() {
    const r = role();
    if (!r) return;
    const m = $('#modal');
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
      ? { t: 'Passeport durable mis à jour', m: 'Nouvelle preuve ajoutée : fiche de contrôle de l’isolation de toiture.' }
      : { t: 'Rappel · 10:00', m: 'Nids d’hirondelles : clôture de protection à remettre en place (pignon est, Bât. A).' };
    return `
      <div class="phone"><div class="phone__screen">
        <div class="phone__notch"></div>
        <div class="lock ${client ? 'lock--client' : ''}">
          <div class="lock__date">${D.today.date}</div>
          <div class="lock__time">${client ? '08:05' : '07:21'}</div>
          <div class="push">
            <div class="push__h"><span class="push__app">${M(n.expr)}</span><b>GÉNIE</b><time>maintenant</time></div>
            <div class="push__t">${client ? 'Votre appartement C-3.04 🎉' : n.title}</div>
            <div class="push__m">${client ? 'La toiture est fermée ! Prochaine étape : les menuiseries extérieures.' : n.body}</div>
          </div>
          <div class="push push--sub">
            <div class="push__h"><span class="push__app">${M('neutre')}</span><b>GÉNIE</b><time>${client ? 'il y a 2 min' : 'il y a 3 min'}</time></div>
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
    const client = D.roles.find(x => x.k === 'acquereur');
    const steps = [
      ['07:00', 'drone', 'Vol du drone', 'trajet fixe, 18 min'],
      ['07:06', 'layers', 'Nuage de points', '42 millions de points'],
      ['07:12', 'eye', 'Comparaison', 'planning rév. 14 + BIM rév. 22'],
      ['07:18', 'tasks', 'Tâches générées', 'par rôle et par priorité'],
      ['à la connexion', 'bell', 'Notification', 'personnalisée pour chacun']
    ];
    $('#v-notifications').innerHTML = `
      <div class="genie-line">
        <div class="genie-line__av">${M(r.notif.expr)}</div>
        <div class="genie-line__txt">Chaque matin, je transforme le scan du chantier en <b>un message différent pour chaque personne</b>. Voici le vôtre (${r.l.toLowerCase()}), et ceux que reçoivent un chef de chantier et un acquéreur.</div>
      </div>

      <div class="card"><div class="card__h"><h2>Du scan à la notification</h2><span class="sub">chaque jour, à heure fixe</span></div>
        <div class="card__b"><div class="pipeline">${steps.map(([t, ic, b, s]) => `<div class="pipe"><div class="pipe__ico">${I(ic)}</div><time>${t}</time><b>${b}</b><span>${s}</span></div>`).join('')}</div></div>
      </div>

      <div class="phones">
        <div class="phone-wrap"><span class="eyebrow">Notification push · chef de chantier</span>${lockscreen(chef, false)}</div>
        <div class="phone-wrap"><span class="eyebrow">Notification push · acquéreur</span>${lockscreen(client, true)}</div>
        <div class="phone-wrap"><span class="eyebrow">Pop-in à l’ouverture · ${r.l.toLowerCase()}</span><div class="popin-preview">${popinHTML(r, false)}</div></div>
      </div>

      <div class="card"><div class="card__h"><h2>Une même analyse, ${D.roles.length} messages</h2><span class="sub">le ton et le contenu changent selon le profil</span></div>
        <div class="card__b"><table class="docs">
          <thead><tr><th>Profil</th><th>Message de Génie ce matin</th><th class="hide-m">Humeur</th></tr></thead>
          <tbody>${D.roles.map(x => `<tr><td style="white-space:nowrap"><b>${x.l}</b></td><td>${x.notif.body}</td><td class="hide-m"><span style="display:inline-block;width:38px;height:38px">${M(x.notif.expr)}</span></td></tr>`).join('')}</tbody>
        </table></div>
      </div>`;
    $$('[data-go]', $('#v-notifications')).forEach(b => b.onclick = () => go(b.dataset.go));
  }

  // ------------------------------------------------------------------
  // 3. Tableau de bord d'avancement
  // ------------------------------------------------------------------
  function renderDash() {
    const r = role();
    const b = D.buildings.find(x => x.id === S.building) || D.buildings[2];
    const client = isClient();
    const devs = D.deviations.length;
    const tasksN = myTasks().length;
    const w = D.today.weather;
    const lotLabel = l => client ? l.simple : l.l;

    $('#v-avancement').innerHTML = `
      ${client ? `
      <div class="client-hero">
        <div class="genie-line__av">${M('content')}</div>
        <div>
          <h2>${r.unit ? `Votre logement ${r.unit} avance bien` : `Le ${D.buildings.find(x => x.id === r.focus).name.split(' — ')[0]} avance bien`}</h2>
          <p>${r.notif.body}</p>
        </div>
        <button class="btn" data-go="passeport">${I('passport')} Mon passeport durable</button>
      </div>` : ''}

      <div class="kpis">
        <div class="card kpi">${ring(D.site.pct)}<div><div class="kpi__v">${D.site.pct} %<small>+${D.site.pct - D.site.pctY} pt</small></div><div class="kpi__l">Avancement global du quartier</div></div></div>
        <div class="card kpi"><div class="kpi__ico kpi__ico--brick">${I('alert')}</div><div><div class="kpi__v">${devs}</div><div class="kpi__l">Écarts BIM détectés ce matin (Bât. C)</div></div></div>
        <div class="card kpi"><div class="kpi__ico kpi__ico--amber">${I('tasks')}</div><div><div class="kpi__v">${tasksN}</div><div class="kpi__l">${client ? 'Actions pour vous' : 'Tâches générées pour vous'}</div></div></div>
        <div class="card kpi kpi--weather"><div class="weather">
          <div class="weather__big">${I('cloud')}<b>${w.temp}°</b></div>
          <div><b>Jambes · ${w.label}</b></div>
          <div class="weather__meta"><span>${I('wind')} ${w.wind} km/h</span><span>${I('drone')} ${w.flight}</span><span>${I('clock')} Dernier scan : ${D.today.dateShort}, ${D.today.scanTime}</span></div>
        </div></div>
      </div>

      <div class="dash-main">
        <div class="card scan-card">
          <div class="card__h"><h2>Scan drone · vue aérienne</h2><span class="sub">nuage de points comparé à la maquette BIM</span>
            <div class="right legend">
              <span><i style="background:#E07A5F"></i>&lt; 25 %</span><span><i style="background:#E8B04E"></i>25–50 %</span><span><i style="background:#B8D08F"></i>50–75 %</span><span><i style="background:#5FB37D"></i>&gt; 75 %</span><span><i style="background:#9DB59A;opacity:.5"></i>BIM à construire</span>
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
              <thead><tr><th>Bâtiment</th>${D.lots.map(l => `<th title="${l.l}">${client ? l.simple : l.ab}</th>`).join('')}<th>Total</th></tr></thead>
              <tbody>${D.buildings.map(x => `
                <tr data-b="${x.id}" class="${x.id === b.id ? 'is-sel' : ''}">
                  <td><div class="bname"><i style="background:rgb(${Scan.progressColor(x.pct).join(',')})">${x.id}</i>${x.short}</div></td>
                  ${D.lots.map(l => { const v = x.today[l.k]; return `<td><div class="cell ${v ? '' : 'cell--zero'}"><span>${v ? v + ' %' : '—'}</span><div class="bar"><i class="t" style="width:${v}%"></i></div></div></td>`; }).join('')}
                  <td class="tot">${x.pct} %</td>
                </tr>`).join('')}
              </tbody>
            </table>
          </div>
        </div>
        <div class="card">
          <div class="card__h"><h2>Engagements suivis sur le chantier</h2></div>
          <div class="card__b engkpis">
            ${D.kpis.map(k => `
              <div class="engkpi">
                <div class="engkpi__ico eng--${k.eng}" style="background:none">${engChipIcon(k.eng)}</div>
                <div class="engkpi__row"><span>${k.l}</span><b>${fmtN(k.v)}${k.unit ? ' ' + k.unit : ''} <small>/ ${fmtN(k.max)}${k.unit ? ' ' + k.unit : ''}</small></b></div>
                <div class="bar"><i class="t" style="width:${k.v / k.max * 100}%;background:${k.v >= k.max ? 'var(--ok)' : 'var(--forest)'}"></i></div>
              </div>`).join('')}
            <button class="btn btn--ghost btn--sm" data-go="passeport" style="justify-self:start">${I('passport')} Voir les preuves dans le passeport</button>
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
  function engChipIcon(k) { return `<span class="eng__i" style="width:36px;height:36px;border-radius:10px">${I(k)}</span>`; }

  function selectBuilding(id) {
    S.building = id;
    if (S.scan) S.scan.select(id);
    $$('.matrix tbody tr').forEach(tr => tr.classList.toggle('is-sel', tr.dataset.b === id));
    renderBuilding();
    renderChain();
  }

  function renderBuilding() {
    const b = D.buildings.find(x => x.id === S.building);
    const client = isClient();
    const d = b.pct - b.pctY;
    const plan = b.planning < 0 ? `<span class="delta delta--late">${b.planning} j sur planning</span>` : `<span class="delta">Planning tenu</span>`;
    const devs = D.deviations.filter(x => x.b === b.id);
    $('#bdetail').innerHTML = `
      <div class="bdetail__h">
        <span class="eyebrow">Bâtiment sélectionné</span>
        <h2>${b.name}</h2>
        <span class="sub">${b.type} · ${b.levels}</span>
        <div class="bdetail__big"><b>${b.pct} %</b>${d > 0 ? `<span class="delta">+${d} pt depuis hier</span>` : `<span class="delta delta--flat">stable depuis hier</span>`}</div>
        <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:4px">${plan}<span class="chip">${D.chain[b.stage]}</span></div>
      </div>
      <div class="lots">
        ${D.lots.map(l => {
          const t = b.today[l.k], y = b.yesterday[l.k], dd = t - y;
          return `<div class="lot"><div class="lot__row"><span>${client ? l.simple : l.l}</span><b>${t} %${dd > 0 ? `<small>+${dd}</small>` : ''}</b></div>
            <div class="bar"><i class="y" style="width:${t}%"></i><i class="t" style="width:${y}%"></i></div></div>`;
        }).join('')}
      </div>
      <div class="bdetail__foot">${devs.length
        ? `${I('alert')}<span><b style="color:var(--brick)">${devs.length} écart${devs.length > 1 ? 's' : ''} BIM</b> : ${devs.map(x => x.text.toLowerCase()).join(' ; ')}</span>`
        : `${I('check')}<span>Aucun écart avec la maquette BIM ce matin.</span>`}</div>`;
  }

  function renderChain() {
    const b = D.buildings.find(x => x.id === S.building);
    const fill = (b.stage / (D.chain.length - 1)) * 86;
    $('#chain').innerHTML = `<div class="chain"><div class="chain__fill" style="width:${fill}%"></div>${D.chain.map((s, i) => {
      const cls = i < b.stage ? 'done' : i === b.stage ? 'now' : 'todo';
      const bs = D.buildings.filter(x => x.stage === i);
      return `<div class="step step--${cls}"><div class="step__dot">${i < b.stage ? '✓' : i + 1}</div><b>${s}</b>
        <div class="step__bs">${bs.map(x => `<span class="${x.id === b.id ? 'is-sel' : ''}" title="${x.name}">${x.id}</span>`).join('')}</div></div>`;
    }).join('')}</div>`;
  }

  // ------------------------------------------------------------------
  // 4. Tâches du jour
  // ------------------------------------------------------------------
  const STATUS = { 'a-faire': 'À faire', 'en-cours': 'En cours', valide: 'Validée', signale: 'Signalée' };

  function renderTasks() {
    const r = role();
    const all = myTasks();
    const counts = { tous: all.length };
    Object.keys(STATUS).forEach(k => counts[k] = all.filter(t => S.tasks[t.id] === k).length);
    const list = S.filter === 'tous' ? all : all.filter(t => S.tasks[t.id] === S.filter);
    const done = counts.valide;
    const high = all.filter(t => t.prio === 'haute' && ['a-faire', 'en-cours'].includes(S.tasks[t.id])).length;

    $('#v-taches').innerHTML = `
      <div class="tasks-head">
        <div class="genie-line">
          <div class="genie-line__av">${M(high ? 'concentre' : 'content')}</div>
          <div class="genie-line__txt">${isClient()
            ? `Voici <b>${all.length} actions</b> qui vous concernent. Rien d’urgent : je vous rappelle les échéances.`
            : `J’ai généré <b>${all.length} tâches</b> à partir du scan de 7h00, triées par priorité. ${high ? `<b>${high} sont urgentes.</b>` : 'Plus rien d’urgent !'} Chaque validation devient une preuve dans le passeport durable.`}</div>
        </div>
        <div class="card tasks-progress" style="padding:14px 16px">
          <div class="lot__row"><span>Validées aujourd’hui</span><b>${done} / ${all.length}</b></div>
          <div class="bar"><i class="t" style="width:${all.length ? done / all.length * 100 : 0}%;background:var(--ok)"></i></div>
        </div>
      </div>
      <div class="filters">${['tous', 'a-faire', 'en-cours', 'valide', 'signale'].map(k =>
        `<button class="filter ${S.filter === k ? 'is-on' : ''}" data-f="${k}">${k === 'tous' ? 'Toutes' : STATUS[k]}<span>${counts[k]}</span></button>`).join('')}</div>
      <div class="tlist">${list.length ? list.map(taskHTML).join('') : `<div class="card card__b" style="text-align:center;color:var(--ink-3)">Aucune tâche dans ce filtre.</div>`}</div>`;

    $$('.filter').forEach(b => b.onclick = () => { S.filter = b.dataset.f; renderTasks(); });
    $$('.task').forEach(bindTask);
  }

  function taskHTML(t) {
    const st = S.tasks[t.id];
    const b = D.buildings.find(x => x.id === t.b);
    const closed = st === 'valide' || st === 'signale';
    return `
      <article class="card task is-${st}" data-id="${t.id}">
        <div class="task__photo">${DronePhoto.svg(t.photo)}<small>${I('drone')} ${t.b === 'G' || t.photo === 'interior' || t.photo === 'window' ? 'Visuel projet' : `Scan ${D.today.dateShort} · 07:0${t.id.length % 9}`}</small></div>
        <div class="task__body">
          <div class="task__top"><span class="prio prio--${t.prio}">${t.prio}</span><span class="status status--${st}">${STATUS[st]}</span>${engChip(t.eng, true)}</div>
          <h3 class="task__title">${t.title}</h3>
          <p class="task__detail">${t.detail}</p>
          <div class="task__meta"><span>${I('user')} ${t.resp}</span><span>${I('clock')} ${t.due}</span><span>${I('pin')} ${b.name.split(' — ')[0]}</span></div>
        </div>
        <div class="task__act">${closed
          ? `<div class="task__done ${st === 'signale' ? 'is-sig' : ''}">${M(st === 'valide' ? 'content' : 'alerte')}<span>${st === 'valide' ? 'Validée à ' + (t.doneAt || '08:20') + ' · preuve archivée' : 'Signalée · équipe prévenue'}</span><button class="btn btn--ghost btn--sm" data-a="undo">Annuler</button></div>`
          : `<button class="btn btn--primary" data-a="ok">${I('check')} Valider</button><button class="btn btn--ghost" data-a="flag">${I('flag')} Signaler</button>`}
        </div>
        <div class="report" hidden>
          <p>Que voulez-vous signaler ?</p>
          <div class="reasons">${['Écart confirmé, besoin d’aide', 'Fausse détection du scan', 'Pas le bon responsable', 'Délai impossible'].map(x => `<button type="button">${x}</button>`).join('')}</div>
          <textarea placeholder="Précisez (facultatif) — Génie joindra la photo drone et la référence BIM."></textarea>
          <div class="report__act"><button class="btn btn--ghost btn--sm" data-a="cancel">Annuler</button><button class="btn btn--brick btn--sm" data-a="send">${I('flag')} Envoyer le signalement</button></div>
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
          toast(`Merci ! Tâche validée. ${t.roles.some(x => ['chef', 'conducteur', 'sqeo', 'soustraitant'].includes(x)) ? 'La photo et l’horodatage sont archivés comme preuve.' : 'C’est noté.'}`, 'content');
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
  // 5. Chat avec Génie
  // ------------------------------------------------------------------
  function initChat() {
    const r = role();
    if (S.chats[r.k]) return S.chats[r.k];
    const first = D.answers[r.suggest[0]];
    const greet = isClient()
      ? `Bonjour ${firstName(r)} ! Je suis Génie. Je réponds à vos questions sur ${r.unit ? `votre logement <b>${r.unit}</b> et ` : ''}le quartier, uniquement à partir des documents officiels du projet. Je cite toujours mes sources.`
      : `Bonjour ${firstName(r)}. Le scan de 7h00 est analysé. Je peux répondre à toute question sur les plans, le BIM, les cahiers des charges, les contrôles SQEO et les engagements durables. Chaque réponse est sourcée.`;
    S.chats[r.k] = [
      { from: 'sep', html: `Aujourd’hui · ${D.today.date.replace('jeudi ', '')}` },
      { from: 'genie', expr: 'neutre', html: greet, time: '07:52' },
      { from: 'me', html: first.q, time: '07:58' },
      { from: 'genie', expr: first.expr, html: first.a, src: first.src, time: '07:58' }
    ];
    return S.chats[r.k];
  }

  function msgHTML(m) {
    if (m.from === 'sep') return `<div class="daysep">${m.html}</div>`;
    if (m.from === 'typing') return `<div class="msg"><div class="msg__av">${M('concentre')}</div><div class="msg__b"><span class="typing"><i></i><i></i><i></i></span><span class="typing-note">Génie consulte la base du projet…</span></div></div>`;
    if (m.from === 'me') return `<div class="msg msg--me"><div><div class="msg__b">${m.img ? `<img src="${m.img}" alt="Photo envoyée">` : ''}${m.html}</div><span class="msg__time">${m.time}</span></div></div>`;
    return `<div class="msg"><div class="msg__av">${M(m.expr || 'neutre')}</div><div><div class="msg__b">${m.html}${m.src ? `<div class="msg__src">${m.src.map(s => `<a href="#" data-doc="${encodeURIComponent(s)}">${I('doc')} Source : ${s}</a>`).join('')}</div>` : ''}</div><span class="msg__time">Génie · ${m.time}</span></div></div>`;
  }

  function renderChat() {
    const r = role();
    const msgs = initChat();
    const asked = new Set(msgs.filter(m => m.from === 'me').map(m => m.html));
    const sugg = r.suggest.map(k => D.answers[k]).filter(a => !asked.has(a.q));
    const allSugg = r.suggest.map(k => D.answers[k]);
    const extra = ['briques', 'peb', 'plage', 'chassis'].map(k => D.answers[k]).filter(a => !allSugg.includes(a));

    $('#v-chat').innerHTML = `
      <div class="chat-wrap">
        <div class="card chat">
          <div class="chat__h">
            <div class="genie-line__av">${M('neutre')}</div>
            <div><b>Génie</b><span>Connecté à la base du projet · ${r.l.toLowerCase()}</span></div>
          </div>
          <div class="msgs" id="msgs">${msgs.map(msgHTML).join('')}</div>
          <div class="suggest" id="suggest">${sugg.map(a => `<button type="button" data-q="${encodeURIComponent(a.q)}" title="${a.q}">${a.q}</button>`).join('')}</div>
          <form class="composer" id="composer" autocomplete="off">
            <input type="file" accept="image/*" capture="environment" id="photo-in" hidden>
            <button type="button" class="iconbtn" id="photo-btn" aria-label="Joindre une photo" title="Joindre une photo">${I('camera')}</button>
            <button type="button" class="iconbtn" id="mic-btn" aria-label="Dicter un message vocal" title="Dicter un message vocal">${I('mic')}</button>
            <input type="text" id="chat-in" placeholder="Posez votre question à Génie…" aria-label="Votre question">
            <button type="submit" class="iconbtn send" aria-label="Envoyer">${I('send')}</button>
          </form>
        </div>
        <aside class="chat-side">
          <div class="card card__b genie-id">
            ${M('neutre')}
            <h3>Génie ne répond qu’avec les données du projet</h3>
            <p>Pas d’internet, pas d’invention : si l’information n’existe pas dans la base, Génie le dit et transmet la question.</p>
            <div class="dbstats">
              <div><b>2 418</b><span>documents indexés</span></div>
              <div><b>rév. 22</b><span>maquette BIM</span></div>
              <div><b>331</b><span>scans drone</span></div>
              <div><b>112</b><span>fiches SQEO</span></div>
            </div>
          </div>
          <div class="card">
            <div class="card__h"><h2>Questions fréquentes</h2><span class="sub">${r.l}</span></div>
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
    renderChat();
    setTimeout(() => {
      msgs.splice(msgs.findIndex(m => m.from === 'typing'), 1);
      msgs.push({ from: 'genie', expr: ans.expr, html: ans.a, src: ans.src, time: tick() });
      if (S.view === 'chat') renderChat();
    }, delay || 1300);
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
        : { expr: 'concentre', a: 'J’ai localisé la photo (<b>façade nord, aile C1</b>, prise il y a 2 min) et je l’ai comparée au scan de 7h00 et au BIM.<br><br>Elle <b>confirme l’écart n°2</b> : appareillage en panneresse sur environ 4 m². Je l’ai jointe à la tâche correspondante : elle servira de preuve une fois la reprise faite.', src: ['Rapport d’analyse du scan drone #0331, 26/11/2026 07:18', 'Maquette BIM rév. 22 — façade nord C1'] };
      pushGenie(ans, 1800);
    };
    reader.readAsDataURL(file);
  }

  function dictate() {
    const r = role();
    const comp = $('#composer');
    const msgs = initChat();
    const asked = new Set(msgs.filter(m => m.from === 'me').map(m => m.html));
    const next = r.suggest.map(k => D.answers[k]).find(a => !asked.has(a.q)) || D.answers.plage;
    comp.querySelector('#chat-in').style.display = 'none';
    const bar = document.createElement('div');
    bar.className = 'recbar';
    bar.innerHTML = `● Écoute… <span class="wave">${Array.from({ length: 26 }, (_, i) => `<i style="height:${6 + (i * 7) % 18}px;animation-delay:${(i % 6) * .1}s"></i>`).join('')}</span>`;
    comp.insertBefore(bar, comp.querySelector('.send'));
    $('#mic-btn').classList.add('is-rec');
    setTimeout(() => ask(next.q), 2400);
  }

  // ------------------------------------------------------------------
  // 6. Passeport durable
  // ------------------------------------------------------------------
  const PST = { promis: 'Promis', encours: 'En cours', prouve: 'Prouvé' };
  function engStatus(inds) {
    if (inds.every(i => i.s === 'prouve')) return 'prouve';
    if (inds.every(i => i.s === 'promis')) return 'promis';
    return 'encours';
  }
  const docIco = k => ({ doc: 'doc', cert: 'cert', photo: 'photo' }[k] || 'doc');

  function renderPassport() {
    const r = role();
    const u = D.units.find(x => x.id === S.unit) || D.units[0];
    const all = Object.values(u.p).flat();
    const c = { prouve: 0, encours: 0, promis: 0 };
    all.forEach(i => c[i.s]++);
    const docs = Object.entries(u.p).flatMap(([k, inds]) => inds.filter(i => i.doc).map(i => ({ ...i.doc, eng: k, ind: i.l })));
    const pct = s => (c[s] / all.length * 100).toFixed(1) + '%';
    const b = D.buildings.find(x => x.id === u.b);

    $('#v-passeport').innerHTML = `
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
          ${M(c.prouve >= c.promis ? 'content' : 'neutre')}
          <p>Ce passeport vous sera remis <b>avec les clés</b>. Chaque promesse y est reliée à sa preuve.</p>
          <button class="btn" style="background:var(--cream);color:var(--forest)" id="pp-dl">${I('download')} Télécharger (PDF)</button>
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

    $$('.unit').forEach(x => x.onclick = () => { S.unit = x.dataset.u; renderPassport(); });
    $$('[data-doc]', $('#v-passeport')).forEach(x => x.onclick = e => { e.preventDefault(); openDoc(JSON.parse(x.dataset.doc)); });
    $('#pp-dl').onclick = () => toast(`Passeport ${u.label} généré (PDF, ${docs.length} annexes). Démo : aucun fichier réel.`, 'content');
    $('#pp-share').onclick = () => toast('Lien de partage sécurisé créé (valable 30 jours). Démo.', 'neutre');
  }

  function openDoc(d) {
    const m = $('#modal');
    const label = { doc: 'Document', cert: 'Certificat / procès-verbal', photo: 'Photo de chantier' }[d.k] || 'Document';
    m.innerHTML = `
      <div class="docview" role="dialog" aria-label="${d.t}">
        <button class="modal__x" data-close aria-label="Fermer">${I('close')}</button>
        <div class="docview__h">${I(docIco(d.k))}<div><b>${d.t}</b><small>${label} · ${d.d}</small></div></div>
        <div class="docview__b">
          <span class="docview__fake">Document fictif — illustration du prototype</span>
          ${d.k === 'photo' ? `<div style="height:200px;border-radius:10px;overflow:hidden;position:relative">${DronePhoto.svg('facade')}</div>` : `<div class="lines">${[92, 100, 76, 88, 60, 95, 40].map(w => `<i style="width:${w}%"></i>`).join('')}</div>`}
          <div class="docview__stamp">${M('content')}<div><b>Vérifié et horodaté par Génie</b><br><span style="font-size:12px">Empreinte du document #A3F9-${(d.t.length * 7919 % 9000 + 1000)} · stocké dans la base du projet · lié à l’engagement concerné.</span></div></div>
        </div>
      </div>`;
    m.hidden = false;
    m.onclick = e => { if (e.target === m || e.target.closest('[data-close]')) m.hidden = true; };
  }

  // ------------------------------------------------------------------
  // Aperçu mobile (iframe de la même page, en largeur téléphone)
  // ------------------------------------------------------------------
  function openMobilePreview() {
    const p = $('#mprev');
    const views = [['notifications', 'Notifications'], ['chat', 'Chat avec Génie'], ['taches', 'Usage chantier · tâches'], ['avancement', 'Avancement'], ['passeport', 'Passeport durable']];
    let cur = ['notifications', 'chat', 'taches'].includes(S.view) ? S.view : 'notifications';
    const src = v => `index.html?embed=1&role=${S.role}#/${v}`;
    p.innerHTML = `
      <button class="mprev__x" aria-label="Fermer l’aperçu">${I('close')}</button>
      <div class="mprev__side">
        <span class="eyebrow" style="color:var(--sage)">Aperçu mobile</span>
        <h2>Génie dans la poche</h2>
        <p>Sur chantier comme à la maison : notifications, chat et tâches tiennent dans une main. Profil : <b>${role().l}</b>.</p>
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
    if (e.key === 'Escape') { $('#modal').hidden = true; if (!$('#mprev').hidden) { $('#mprev').hidden = true; $('#mprev').innerHTML = ''; } }
  });
  window.addEventListener('hashchange', route);
  if (EMBED) document.documentElement.classList.add('embed');
  staticShell();

  const qRole = params.get('role');
  if (qRole && D.roles.some(r => r.k === qRole)) {
    S.role = qRole;
    const r = role();
    S.building = r.focus;
    S.unit = r.unit || 'C-3.04';
    if (!location.hash) location.hash = '#/avancement';
  }
  route();
})();
