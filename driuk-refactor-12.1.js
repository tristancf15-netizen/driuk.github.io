/* Driuk Gaming Hub 12.1.5 — WINTER ROGUELIKE EXPANSION
 * Non-destructive refactor layer: keeps legacy modules and game payloads intact.
 * Local guards and UI normalization only; Firebase/backend semantics remain in their original services.
 */
(function () {
  'use strict';

  const BUILD = Object.freeze({
    product: 'Driuk Gaming Hub',
    version: '12.1.5',
    codename: 'WINTER ROGUELIKE EXPANSION',
    baseVersion: '12.0',
    displayName: 'Driuk Cuenta Oficial 👍',
    handle: '@driuk',
    avatarUrl: ''
  });
  window.DRIUK_BUILD = BUILD;

  const seen = new Map();
  const now = () => Date.now();
  const text = value => String(value == null ? '' : value);
  const escapeHtml = value => text(value).replace(/[&<>"']/g, ch => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[ch]);

  function allowEvent(key, windowMs) {
    const stamp = now();
    const normalized = text(key).slice(0, 900);
    const last = seen.get(normalized) || 0;
    if (stamp - last < Math.max(0, Number(windowMs) || 0)) return false;
    seen.set(normalized, stamp);
    if (seen.size > 1200) {
      for (const [k, t] of seen) if (stamp - t > 60000) seen.delete(k);
      if (seen.size > 1500) seen.clear();
    }
    return true;
  }

  function canonicalName(value) {
    const raw = text(value).trim();
    const compact = raw.normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .toLowerCase().replace(/[^a-z0-9]/g, '');
    if (compact === 'driukcuentaoficial' || compact === 'driukcuentaoficial👍'.replace(/[^a-z0-9]/g, '')) {
      return BUILD.displayName;
    }
    return raw;
  }

  function feedDescription(value) {
    const valueText = text(value).trim();
    if (!valueText) return '<p class="driuk-feed-description">Sin descripción.</p>';
    const transcriptLike = /(transcripci[oó]n|subt[ií]tulos autom[aá]ticos|doblaje autom[aá]tico|auto.?generated|[\[【](m[uú]sica|aplausos|inaudible)[\]】])/i.test(valueText);
    if (valueText.length <= 520 && !transcriptLike) {
      return `<p class="driuk-feed-description">${escapeHtml(valueText)}</p>`;
    }
    const summary = valueText.slice(0, 260).trimEnd();
    return `<div class="driuk-feed-description"><p>${escapeHtml(summary)}${valueText.length > 260 ? '…' : ''}</p><details class="driuk-long-post"><summary>Mostrar texto completo (${valueText.length.toLocaleString('es-ES')} caracteres)</summary><div class="driuk-long-post-body">${escapeHtml(valueText)}</div></details></div>`;
  }

  window.DRIUK_REFACTOR = Object.freeze({ allowEvent, canonicalName, feedDescription, getProfile: () => window.DRIUK_PROFILE || null, refreshProfile: refreshCanonicalProfile });

  function injectStyles() {
    if (document.getElementById('driuk-refactor-12-1-style')) return;
    const style = document.createElement('style');
    style.id = 'driuk-refactor-12-1-style';
    style.textContent = `
      .driuk-release-chip{display:inline-flex;align-items:center;gap:6px;margin-left:10px;padding:5px 9px;border:1px solid #42627a;border-radius:999px;background:#102433;color:#bcecff;font:800 10px/1.2 system-ui;letter-spacing:.04em;vertical-align:middle;white-space:nowrap}
      .inventory-actions{display:flex;align-items:center;justify-content:flex-end;gap:8px;flex-wrap:wrap}
      .inventory-actions button{margin:0;min-height:36px;padding:8px 11px;touch-action:manipulation}
      .driuk-inv-instance{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;padding:8px 2px;border-top:1px solid #2b3c4b}
      .driuk-inv-instance .inventory-actions{gap:9px}
      .friend-card-actions{gap:9px}
      .friend-card-actions button{min-height:36px;padding:8px 11px;touch-action:manipulation}
      @media(max-width:600px){.inventory-actions{justify-content:flex-start;gap:10px}.inventory-actions button{min-height:40px;padding:9px 12px}.driuk-inv-instance{align-items:flex-start;flex-direction:column}.driuk-inv-instance .inventory-actions{width:100%}.driuk-inv-instance .inventory-actions button{flex:1}.friend-card-actions{gap:10px}}
      .driuk-source-badges{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0 10px}
      .driuk-source-badge{display:inline-flex;align-items:center;gap:4px;padding:4px 8px;border:1px solid #3c5264;border-radius:999px;background:#101b27;color:#c5d5e0;font:700 10px/1.2 system-ui;letter-spacing:.02em}
      .driuk-source-badge.firebase{border-color:#617b42;color:#d4efad}
      .driuk-source-badge.local{border-color:#3b7890;color:#a8e8f7}
      .driuk-source-badge.backend{border-color:#8a693b;color:#f0d39a}
      .driuk-long-post{margin-top:7px;border:1px solid #344757;border-radius:8px;padding:7px 10px;background:#101923;color:#c9d6df;font-size:.82em}
      .driuk-long-post summary{cursor:pointer;color:#a8dcec;font-weight:800}
      .driuk-long-post-body{white-space:pre-wrap;overflow-wrap:anywhere;max-height:360px;overflow:auto;margin-top:8px;color:#d4dfe8}
      .driuk-archive-group{grid-column:1/-1;border:1px solid #40536a;border-radius:11px;padding:8px;background:#0d1925;color:#d8e6f0}
      .driuk-archive-group>summary{cursor:pointer;list-style:none;font-weight:900;padding:5px 7px}
      .driuk-archive-group>summary::-webkit-details-marker{display:none}
      .driuk-archive-group>summary:before{content:'▸ ';color:#8edcf0}
      .driuk-archive-group[open]>summary:before{content:'▾ ';}
      .driuk-archive-items{display:grid;grid-template-columns:repeat(auto-fit,minmax(125px,1fr));gap:7px;padding:8px 2px 2px}
      .driuk-archive-note{font-size:10px;color:#8da7b7;margin:4px 7px 7px}
      .driuk-pager{display:flex;align-items:center;justify-content:center;gap:8px;flex-wrap:wrap;padding:9px;margin:8px 0;border-top:1px solid #2e4050;color:#b8cbd7;font-size:12px}
      .driuk-pager button{border:1px solid #3b586e;background:#142537;color:#d9eef7;border-radius:8px;padding:6px 10px;cursor:pointer}
      .driuk-pager button:disabled{opacity:.4;cursor:not-allowed}
      .driuk-low-power-toggle{border:1px solid #3b5365!important;background:#10202c!important;color:#c9e6f1!important}
      body.driuk-low-power *{scroll-behavior:auto!important;animation:none!important;transition:none!important;backdrop-filter:none!important;filter:none!important;box-shadow:none!important}
      body.driuk-low-power .driuk-game-card,body.driuk-low-power .hubv2-card,body.driuk-low-power .d5-card{content-visibility:auto;contain-intrinsic-size:auto 180px}
      .driuk-feed-description{overflow-wrap:anywhere}
      @media(prefers-reduced-motion:reduce){*,*::before,*::after{scroll-behavior:auto!important;animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important;transition-delay:0ms!important}}
      @media(max-width:600px){.driuk-release-chip{font-size:9px;padding:4px 6px}.driuk-archive-items{grid-template-columns:repeat(2,minmax(0,1fr))}}
    `;
    document.head.appendChild(style);
  }

  function installBuildIdentity() {
    document.documentElement.dataset.driukBuild = BUILD.version;
    document.documentElement.dataset.driukCodename = BUILD.codename;
    document.title = `${BUILD.product} ${BUILD.version} — ${BUILD.codename}`;
    const description = document.querySelector('meta[name="description"]');
    if (description) description.content = 'Driuk Gaming Hub 12.1.5 — WINTER ROGUELIKE EXPANSION. Ecosistema gaming local-first con juegos web, comunidad, herramientas y aplicaciones conectadas.';
    const brand = document.querySelector('.topbar .brand');
    if (brand) {
      brand.textContent = 'DRIUK HUB';
      if (!brand.querySelector('[data-driuk-build-chip]')) {
        const chip = document.createElement('span');
        chip.className = 'driuk-release-chip';
        chip.dataset.driukBuildChip = 'true';
        chip.textContent = `BUILD ${BUILD.version} · ${BUILD.codename}`;
        brand.appendChild(chip);
      }
    }
    const osButton = document.getElementById('driuk5-open-os');
    if (osButton) {
      osButton.title = 'Driuk OS integrado como subsistema de Driuk Gaming Hub 12.1; conserva componentes históricos.';
      osButton.setAttribute('aria-label', 'Abrir Driuk OS, subsistema integrado de Driuk Gaming Hub 12.1');
      osButton.textContent = '🖥 Driuk OS · subsistema';
    }
    document.querySelectorAll('.d5-brand').forEach(el => {
      if (!el.dataset.driukLegacyLabel) {
        el.dataset.driukLegacyLabel = 'true';
        const version = el.querySelector('span');
        if (version) version.textContent = '/ subsistema del Hub 12.1';
      }
    });
  }

  function addBadge(element, label, kind) {
    if (!element || element.querySelector(':scope > .driuk-source-badges')) return;
    const row = document.createElement('div');
    row.className = 'driuk-source-badges';
    const badge = document.createElement('span');
    badge.className = `driuk-source-badge ${kind || ''}`;
    badge.textContent = label;
    row.appendChild(badge);
    element.insertBefore(row, element.firstChild);
  }

  function installSourceBadges() {
    addBadge(document.querySelector('#tab-amigos'), 'Firebase Auth + Realtime Database · solicitudes y amigos', 'firebase');
    addBadge(document.querySelector('#chat-sidebar-right'), 'Firebase Realtime Database · chat global', 'firebase');
    addBadge(document.querySelector('#community-feed-section'), 'Firebase Database / Storage · publicaciones y medios', 'firebase');
    addBadge(document.querySelector('#inventory-modal .modal-content'), 'Firebase · inventario y objetos de cuenta', 'firebase');
    addBadge(document.querySelector('#hubv2-favorites')?.closest('.hubv2-card'), 'Local / Navegador · favoritos y progreso', 'local');
    addBadge(document.querySelector('#progress-history')?.closest('.progress-card') || document.querySelector('#progress-history')?.parentElement, 'Local / Navegador · historial de sesiones', 'local');
    addBadge(document.querySelector('#call-modal .modal-content'), 'Firebase signaling + WebRTC P2P · TURN según red; SFU solo si se amplía a llamadas grupales', 'backend');
    addBadge(document.querySelector('#incoming-call-modal .modal-content'), 'WebRTC 1:1 · requiere señalización Firebase y conectividad STUN/TURN', 'backend');
    addBadge(document.querySelector('#driuk5-os .d5-workspace'), 'Driuk OS: catálogo de aplicaciones instalables en esta interfaz · no equivale al total histórico de módulos', 'local');
  }

  function normalizeOfficialNames(root) {
    if (!root || !root.querySelectorAll) return;
    const targets = root.querySelectorAll('.chat-msg strong, .post-card > strong, .friend-card-main strong, .friend-request-card strong, .friend-chat-line small, [data-driuk-user-name]');
    targets.forEach(node => {
      const current = node.textContent || '';
      const canonical = canonicalName(current.replace(/:\s*$/, ''));
      if (canonical !== current.replace(/:\s*$/, '')) node.textContent = canonical + (/:\s*$/.test(current) ? ': ' : '');
    });
  }

  function installNameNormalization() {
    ['chat-messages', 'community-feed', 'friends-list', 'friend-requests-list', 'friend-chat-messages'].forEach(id => {
      const host = document.getElementById(id);
      if (!host || host.dataset.driukNameObserver) return;
      host.dataset.driukNameObserver = 'true';
      normalizeOfficialNames(host);
      const observer = new MutationObserver(() => normalizeOfficialNames(host));
      observer.observe(host, { childList: true, subtree: true, characterData: true });
    });
  }

  function accountStatusText() {
    let signed = false;
    try { signed = typeof usuarioActual !== 'undefined' && !!usuarioActual; } catch (_) { signed = false; }
    return signed
      ? 'Autenticación: Firebase Auth activa. Amigos y chat: Firebase Realtime Database. Favoritos/progreso: local al navegador. Llamadas 1:1: WebRTC con señalización Firebase; TURN puede ser necesario según la red.'
      : 'Modo invitado: favoritos, progreso y herramientas se guardan localmente. Firebase Auth no está autenticado; chat, amigos y llamadas no están disponibles hasta iniciar sesión.';
  }

  function refreshAccountLayer() {
    const el = document.getElementById('hubv2-account-status');
    if (el) el.textContent = accountStatusText();
  }

  async function refreshCanonicalProfile() {
    let user = null;
    try { user = typeof usuarioActual !== 'undefined' ? usuarioActual : null; } catch (_) {}
    if (!user?.uid) {
      window.DRIUK_PROFILE = Object.freeze({ uid: '', displayName: 'Invitado', handle: '', avatarUrl: '', source: 'Local / Navegador' });
      const greeting = document.getElementById('hubv2-greeting');
      if (greeting) greeting.textContent = 'BIENVENIDO, JUGADOR';
      const avatar = document.getElementById('user-avatar');
      if (avatar) avatar.style.display = 'none';
      return window.DRIUK_PROFILE;
    }
    let profile = { uid: user.uid, displayName: user.displayName || user.email?.split('@')[0] || `Usuario · ${user.uid.slice(0,8)}`, handle: '', avatarUrl: '', source: 'Firebase Auth' };
    try {
      if (typeof db !== 'undefined') {
        const snap = await db.ref('publicProfiles/' + user.uid).once('value');
        const remote = snap.val() || {};
        profile = {
          uid: user.uid,
          displayName: canonicalName(remote.displayName || profile.displayName),
          handle: String(remote.handle || '').replace(/^([^@])/, '@$1'),
          avatarUrl: /^https:\/\//i.test(String(remote.photoURL || '')) ? String(remote.photoURL) : '',
          source: 'Firebase Auth + publicProfiles'
        };
      }
    } catch (_) { /* Keep the authenticated fallback without breaking local UI. */ }
    profile.displayName = canonicalName(profile.displayName) || `Usuario · ${user.uid.slice(0,8)}`;
    if (!profile.handle) profile.handle = '@' + user.uid.slice(0,8);
    window.DRIUK_PROFILE = Object.freeze(profile);
    const greeting = document.getElementById('hubv2-greeting');
    if (greeting) greeting.textContent = 'BIENVENIDO, ' + profile.displayName.toLocaleUpperCase('es-ES');
    const avatar = document.getElementById('user-avatar');
    if (avatar && typeof setAvatarElement === 'function') setAvatarElement(avatar, profile.avatarUrl, profile.displayName);
    return window.DRIUK_PROFILE;
  }

  function installAccountStatus() {
    refreshAccountLayer();
    const platform = document.getElementById('hubv2-platform-status');
    if (platform) platform.textContent = navigator.onLine ? 'Portal cargado · navegador conectado' : 'Portal cargado · modo sin conexión';
    window.addEventListener('online', refreshAccountLayer, { passive: true });
    window.addEventListener('offline', refreshAccountLayer, { passive: true });
    window.addEventListener('driuk:auth-state-changed', () => { refreshAccountLayer(); refreshCanonicalProfile(); });
    window.addEventListener('focus', () => { refreshAccountLayer(); refreshCanonicalProfile(); }, { passive: true });
    refreshCanonicalProfile();
  }

  function isLegacyAppButton(button) {
    const id = button.dataset.d5Open || '';
    const label = text(button.textContent);
    return new Set(['studio4', 'replay3', 'gamezone6', 'studio65', 'replay65', 'arcade65']).has(id)
      || /Game Studio 4\.0|Replay Studio 3\.0|Arcade 6\.0|Game Studio 5\.0|Replay Studio 4\.0|Arcade 6\.5/i.test(label);
  }

  function groupLegacyApps(host) {
    if (!host || host.dataset.driukArchiveGrouping === 'done') return;
    const candidates = Array.from(host.querySelectorAll(':scope > button[data-d5-open]')).filter(isLegacyAppButton);
    if (!candidates.length) return;
    let details = host.querySelector(':scope > details.driuk-archive-group');
    if (!details) {
      details = document.createElement('details');
      details.className = 'driuk-archive-group';
      details.innerHTML = '<summary>Versiones previas · subsistemas conservados</summary><p class="driuk-archive-note">Estas aplicaciones siguen disponibles. Se agrupan aquí para evitar duplicar accesos en primera línea.</p><div class="driuk-archive-items"></div>';
      host.appendChild(details);
    }
    const bin = details.querySelector('.driuk-archive-items');
    candidates.forEach(node => bin.appendChild(node));
    host.dataset.driukArchiveGrouping = 'done';
  }

  function installLegacyAppGrouping() {
    ['d5-desktop-icons', 'd5-startapps'].forEach(id => {
      const host = document.getElementById(id);
      if (!host || host.dataset.driukArchiveObserver) return;
      host.dataset.driukArchiveObserver = 'true';
      groupLegacyApps(host);
      const observer = new MutationObserver(() => {
        host.dataset.driukArchiveGrouping = '';
        groupLegacyApps(host);
      });
      observer.observe(host, { childList: true });
    });
  }

  let bulkSellPending = false;
  async function sellDuplicateItems(itemIds) {
    let uid = '';
    try { uid = typeof usuarioActual !== 'undefined' ? usuarioActual?.uid || '' : ''; } catch (_) {}
    if (!uid || typeof db === 'undefined') return alert('Inicia sesión para vender duplicados.');
    if (bulkSellPending) return;
    const ids = [...new Set((Array.isArray(itemIds) ? itemIds : []).map(String).filter(id => /^[A-Za-z0-9_-]{1,128}$/.test(id)))];
    if (!ids.length) return;
    if (!confirm(`Vender hasta ${ids.length} duplicado(s) por 100 puntos cada uno y conservar una unidad del grupo?`)) return;
    bulkSellPending = true;
    const removed = {};
    let credited = false;
    try {
      // Use the same per-item Firebase path as the existing individual sale action.
      // This remains compatible with installations whose rules grant writes at itemId level.
      for (const id of ids) {
        let removedItem = null;
        const itemRef = db.ref(`inventory/${uid}/${id}`);
        const result = await itemRef.transaction(current => {
          if (!current) return undefined;
          removedItem = current;
          return null;
        });
        if (result.committed && removedItem) removed[id] = removedItem;
      }
      const count = Object.keys(removed).length;
      if (!count) return alert('Los duplicados ya no están disponibles en el inventario.');
      const points = await db.ref(`users/${uid}/points`).transaction(current => (Number(current) || 0) + count * 100);
      if (!points.committed) throw new Error('No se pudo confirmar el abono de puntos.');
      credited = true;
      if (typeof cargarInventario === 'function') cargarInventario();
      alert(`Se han vendido ${count} duplicado(s). +${count * 100} puntos.`);
    } catch (error) {
      if (!credited && Object.keys(removed).length) {
        const restored = await Promise.all(Object.entries(removed).map(([id, item]) =>
          db.ref(`inventory/${uid}/${id}`).transaction(current => current == null ? item : undefined).then(result => !!result?.committed).catch(() => false)
        ));
        const restoredCount = restored.filter(Boolean).length;
        if (restoredCount !== Object.keys(removed).length) {
          alert(`Error al completar la venta. Se intentaron restaurar ${restoredCount}/${Object.keys(removed).length} objetos; revisa el inventario y los registros Firebase.`);
          return;
        }
      }
      alert('No se pudo vender el lote: ' + (error?.message || error));
    } finally {
      bulkSellPending = false;
    }
  }

  function inventoryIdentity(item, rarity) {
    const explicit = text(item.itemId || item.item_id || item.catalogId).trim().toLowerCase();
    if (explicit) return `${explicit}|${rarity}`;
    const normalizedName = text(item.nombre || 'Objeto').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    return `${text(item.tipo || 'item').toLowerCase()}|${text(item.class || '').toLowerCase()}|${normalizedName}|${rarity}`;
  }

  function renderGroupedInventory(snapshot) {
    const container = document.getElementById('inventory-list');
    if (!container) return;
    container.replaceChildren();
    if (!snapshot || !snapshot.exists()) {
      container.innerHTML = '<p style="color:#888;">Inventario vacío.</p>';
      return;
    }
    const groups = new Map();
    snapshot.forEach(child => {
      const item = child.val() || {};
      const itemId = child.key;
      if (!/^[A-Za-z0-9_-]{1,128}$/.test(itemId)) return;
      const rarity = ['Común', 'Raro', 'Épico', 'Legendario'].includes(item.rareza) ? item.rareza : 'Común';
      const key = inventoryIdentity(item, rarity);
      if (!groups.has(key)) groups.set(key, { key, item, rarity, ids: [], instances: [] });
      const group = groups.get(key);
      group.ids.push(itemId);
      group.instances.push({ id: itemId, item });
    });
    const rows = [...groups.values()];
    if (!rows.length) {
      container.innerHTML = '<p style="color:#888;">No hay elementos válidos que mostrar.</p>';
      return;
    }
    const pageSize = 25;
    let page = 0;
    const renderPage = () => {
      container.replaceChildren();
      const slice = rows.slice(page * pageSize, (page + 1) * pageSize);
      slice.forEach(group => {
        const sample = group.item;
        const effectClass = (typeof SAFE_EFFECT_CLASSES !== 'undefined' && SAFE_EFFECT_CLASSES.has(sample.class)) ? sample.class : '';
        const type = sample.tipo || '';
        const isBox = type === 'caja_cerrada';
        const canEquip = type === 'font' || type === 'glow';
        const title = text(sample.nombre || 'Objeto');
        const card = document.createElement('details');
        card.className = `item-card-inv item-rarity-${group.rarity} driuk-inventory-stack`;
        const instances = group.instances.map(instance => {
          const cls = (typeof SAFE_EFFECT_CLASSES !== 'undefined' && SAFE_EFFECT_CLASSES.has(instance.item.class)) ? instance.item.class : '';
          const action = instance.item.tipo === 'caja_cerrada' ? 'open' : ((instance.item.tipo === 'font' || instance.item.tipo === 'glow') ? 'equip' : '');
          return `<div class="driuk-inv-instance"><span>${escapeHtml(instance.item.nombre || 'Objeto')} <small>· ${escapeHtml(instance.id.slice(0, 8))}</small></span><div class="inventory-actions">${action ? `<button type="button" data-inv-action="${action}" data-item-id="${escapeHtml(instance.id)}" data-effect="${escapeHtml(cls)}">${action === 'open' ? 'Abrir caja' : 'Equipar'}</button>` : ''}<button type="button" data-inv-action="sell" data-item-id="${escapeHtml(instance.id)}">Vender unidad</button></div></div>`;
        }).join('');
        const duplicateIds = group.ids.slice(1);
        card.innerHTML = `<summary><div><strong class="${escapeHtml(effectClass)}">${escapeHtml(title)}</strong><div style="font-size:.75em;color:#9eb0bd">Rareza: ${escapeHtml(group.rarity)} · <b>x${group.ids.length}</b> · agrupado por itemId + rareza</div></div><div class="inventory-actions">${canEquip ? `<button type="button" data-inv-action="equip" data-item-id="${escapeHtml(group.ids[0])}" data-effect="${escapeHtml(effectClass)}" onclick="event.stopPropagation()">Equipar</button>` : ''}${duplicateIds.length ? `<button type="button" data-inv-bulk="${escapeHtml(JSON.stringify(duplicateIds))}" onclick="event.preventDefault();event.stopPropagation()">Vender ${duplicateIds.length} duplicado(s)</button>` : ''}</div></summary><div class="driuk-inv-instances">${instances}</div>`;
        container.appendChild(card);
      });
      if (rows.length > pageSize) {
        const controls = document.createElement('div');
        controls.className = 'driuk-pager';
        controls.innerHTML = `<button type="button" data-inventory-page="prev" ${page === 0 ? 'disabled' : ''}>Anterior</button><span>Grupos ${page * pageSize + 1}–${Math.min(rows.length, (page + 1) * pageSize)} de ${rows.length}</span><button type="button" data-inventory-page="next" ${((page + 1) * pageSize >= rows.length) ? 'disabled' : ''}>Siguiente</button>`;
        container.appendChild(controls);
      }
    };
    container._driukInventoryPage = direction => {
      page = Math.max(0, Math.min(Math.ceil(rows.length / pageSize) - 1, page + (direction === 'next' ? 1 : -1)));
      renderPage();
    };
    renderPage();
  }

  function installInventoryRefactor() {
    if (typeof window.cargarInventario === 'function') {
      window.cargarInventario = function () {
        let uid = '';
        try { uid = typeof usuarioActual !== 'undefined' ? usuarioActual?.uid || '' : ''; } catch (_) {}
        if (!uid || typeof db === 'undefined' || typeof listenForUser !== 'function') return;
        listenForUser(db.ref(`inventory/${uid}`), 'value', renderGroupedInventory, error => {
          const el = document.getElementById('inventory-list');
          if (el) el.textContent = 'No se pudo cargar el inventario: ' + (error?.message || error);
        });
      };
    }
    document.addEventListener('click', event => {
      const bulk = event.target.closest('[data-inv-bulk]');
      if (bulk) {
        event.preventDefault(); event.stopPropagation();
        try { sellDuplicateItems(JSON.parse(bulk.dataset.invBulk || '[]')); }
        catch (_) { alert('No se pudo interpretar el lote de objetos.'); }
        return;
      }
      const pageButton = event.target.closest('[data-inventory-page]');
      if (pageButton) {
        const host = pageButton.closest('#inventory-list');
        host?._driukInventoryPage?.(pageButton.dataset.inventoryPage);
      }
    }, true);
  }

  function installAntiSpamGuards() {
    let chatPending = false, lastChatAttempt = 0;
    const sendChat = window.enviarMensajeFirebase;
    if (typeof sendChat === 'function') {
      window.enviarMensajeFirebase = async function (...args) {
        const input = document.getElementById('chat-input');
        const value = text(input?.value).trim();
        if (!value) return;
        if (value.length > 300) return alert('El mensaje no puede superar 300 caracteres.');
        const stamp = now();
        if (chatPending || stamp - lastChatAttempt < 3000) return alert('Espera 3 segundos entre mensajes para evitar duplicados.');
        chatPending = true;
        lastChatAttempt = stamp;
        try { return await sendChat.apply(this, args); }
        finally { chatPending = false; }
      };
    }
    let proposalPending = false, lastProposalAt = 0, lastProposalText = '';
    const sendProposal = window.enviarPropuesta;
    if (typeof sendProposal === 'function') {
      window.enviarPropuesta = async function (...args) {
        const input = document.getElementById('suggestion-input');
        const value = text(input?.value).trim();
        if (!value) { window.driukSuggestionFeedback?.('Escribe tu propuesta.', 'error'); return; }
        if (value.length > 300) { window.driukSuggestionFeedback?.('La propuesta no puede superar 300 caracteres.', 'error'); return; }
        const stamp = now();
        if (proposalPending) { window.driukSuggestionFeedback?.('Ya se está enviando una propuesta. Espera a que termine.', 'info'); return; }
        if (value === lastProposalText && stamp - lastProposalAt < 2500) { window.driukSuggestionFeedback?.('Solicitud repetida ignorada para evitar un envío duplicado.', 'info'); return; }
        proposalPending = true;
        lastProposalAt = stamp;
        lastProposalText = value;
        try { return await sendProposal.apply(this, args); }
        finally { proposalPending = false; }
      };
    }
    document.addEventListener('submit', event => {
      const form = event.target;
      if (!(form instanceof HTMLFormElement)) return;
      if (form.dataset.driukSubmitLock === 'true') { event.preventDefault(); event.stopPropagation(); return; }
      form.dataset.driukSubmitLock = 'true';
      setTimeout(() => { delete form.dataset.driukSubmitLock; }, 1200);
    }, true);
  }

  function paginateRenderedHost(host, stateKey, pageSize) {
    if (!host) return;
    const prior = host._driukPagerState;
    const controls = host.querySelector(':scope > .driuk-pager');
    const children = Array.from(host.children).filter(el => !el.classList.contains('driuk-pager'));
    if (!children.length) return;
    const state = { nodes: children, page: prior?.page || 0, pageSize };
    state.page = Math.min(state.page, Math.ceil(state.nodes.length / pageSize) - 1);
    const render = () => {
      host.replaceChildren(...state.nodes.slice(state.page * pageSize, (state.page + 1) * pageSize));
      if (state.nodes.length > pageSize) {
        const pager = document.createElement('div');
        pager.className = 'driuk-pager';
        pager.innerHTML = `<button type="button" data-driuk-page="prev" ${state.page === 0 ? 'disabled' : ''}>Anterior</button><span>${state.page * pageSize + 1}–${Math.min(state.nodes.length, (state.page + 1) * pageSize)} de ${state.nodes.length}</span><button type="button" data-driuk-page="next" ${((state.page + 1) * pageSize >= state.nodes.length) ? 'disabled' : ''}>Siguiente</button>`;
        host.appendChild(pager);
      }
      host._driukPagerState = state;
    };
    host._driukPagerRender = delta => {
      state.page = Math.max(0, Math.min(Math.ceil(state.nodes.length / pageSize) - 1, state.page + delta));
      render();
    };
    render();
  }

  function wrapPaginator(name, selector, pageSize) {
    const fn = window[name];
    if (typeof fn !== 'function' || fn.__driukWrapped) return;
    const wrapped = function (...args) {
      const result = fn.apply(this, args);
      const run = () => paginateRenderedHost(document.querySelector(selector), name, pageSize);
      if (result && typeof result.then === 'function') return result.finally(run);
      run();
      return result;
    };
    wrapped.__driukWrapped = true;
    window[name] = wrapped;
  }

  function installHistoryAndFeedPaging() {
    wrapPaginator('renderSessions', '#progress-history', 20);
    wrapPaginator('filtrarFeedComunidad', '#community-feed', 10);
    document.addEventListener('click', event => {
      const button = event.target.closest('[data-driuk-page]');
      if (!button) return;
      const host = button.closest('#progress-history, #community-feed');
      if (!host?._driukPagerRender) return;
      host._driukPagerRender(button.dataset.driukPage === 'next' ? 1 : -1);
    });
  }

  function installPerformanceGuards() {
    const key = 'driuk_low_power_12_1';
    let lowPower = false;
    try { lowPower = localStorage.getItem(key) === '1'; } catch (_) {}
    const reducedMotion = !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const saveData = !!navigator.connection?.saveData;
    if (reducedMotion || saveData) lowPower = true;
    if (lowPower) document.body.classList.add('driuk-low-power');
    const topbar = document.querySelector('.topbar');
    if (topbar && !document.getElementById('driuk-low-power-toggle')) {
      const button = document.createElement('button');
      button.id = 'driuk-low-power-toggle';
      button.type = 'button';
      button.className = 'toggle-sidebar-btn driuk-low-power-toggle';
      button.setAttribute('aria-pressed', lowPower ? 'true' : 'false');
      button.textContent = lowPower ? (reducedMotion ? '⚡ Modo ligero: ON · sistema' : '⚡ Modo ligero: ON') : '⚡ Modo ligero';
      button.title = 'Reduce efectos y trabajo visual para dispositivos modestos. Respeta las preferencias de movimiento y ahorro de datos.';
      button.addEventListener('click', () => {
        if (reducedMotion || saveData) {
          document.body.classList.add('driuk-low-power');
          lowPower = true;
          button.setAttribute('aria-pressed', 'true');
          button.textContent = reducedMotion ? '⚡ Modo ligero: ON · sistema' : '⚡ Modo ligero: ON · ahorro de datos';
          return;
        }
        lowPower = document.body.classList.toggle('driuk-low-power');
        button.setAttribute('aria-pressed', lowPower ? 'true' : 'false');
        try { localStorage.setItem(key, lowPower ? '1' : '0'); } catch (_) {}
        button.textContent = lowPower ? '⚡ Modo ligero: ON' : '⚡ Modo ligero';
      });
      topbar.appendChild(button);
    }
    document.querySelectorAll('img:not([loading])').forEach(img => { img.loading = 'lazy'; img.decoding = 'async'; });
    document.querySelectorAll('iframe:not([loading])').forEach(frame => { frame.loading = 'lazy'; });
    document.querySelectorAll('video:not([preload])').forEach(video => { video.preload = 'metadata'; });
    const gameFrame = document.getElementById('embedded-game-frame');
    if (gameFrame) { gameFrame.loading = 'lazy'; gameFrame.setAttribute('title', gameFrame.title || 'Juego integrado Driuk'); }
  }

  function resolveGitHubReleaseBase() {
    if (window.DRIUK_GITHUB_REPO && /^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/.test(window.DRIUK_GITHUB_REPO)) return `https://github.com/${window.DRIUK_GITHUB_REPO}/releases/latest/download/`;
    const host = location.hostname;
    if (!host.endsWith('.github.io')) return '';
    const owner = host.slice(0, -'.github.io'.length);
    const pathParts = location.pathname.split('/').filter(Boolean);
    const repo = pathParts[0] || `${owner}.github.io`;
    if (!/^[A-Za-z0-9_.-]+$/.test(owner) || !/^[A-Za-z0-9_.-]+$/.test(repo)) return '';
    return `https://github.com/${owner}/${repo}/releases/latest/download/`;
  }

  function configureOptimizerDownloads() {
    const base = resolveGitHubReleaseBase();
    const assets = {
      installer: 'Driuk_Optimizer_3.0.4.exe',
      portable: 'Driuk_Optimizer_Portable_3.0.4.exe'
    };
    document.querySelectorAll('[data-optimizer-download]').forEach(anchor => {
      const key = anchor.dataset.optimizerDownload;
      const file = assets[key];
      if (!file || !base) {
        anchor.href = '#optimizer-release-not-configured';
        anchor.setAttribute('aria-disabled', 'true');
        anchor.title = 'Configura el repositorio GitHub y publica los ejecutables como assets de Releases.';
        if (anchor.dataset.driukReleaseGuarded !== 'true') {
          anchor.dataset.driukReleaseGuarded = 'true';
          anchor.addEventListener('click', event => {
            if (!resolveGitHubReleaseBase()) {
              event.preventDefault();
              alert('Las descargas del Optimizer se sirven desde GitHub Releases. Configura window.DRIUK_GITHUB_REPO o publica esta web en GitHub Pages con el mismo repositorio y adjunta los dos ejecutables al Release.');
            }
          });
        }
        return;
      }
      anchor.href = base + file;
      anchor.removeAttribute('aria-disabled');
      anchor.removeAttribute('download');
      anchor.target = '_blank';
      anchor.rel = 'noopener noreferrer';
      anchor.title = 'Descarga oficial desde GitHub Releases.';
    });
  }

  function init() {
    injectStyles();
    installBuildIdentity();
    installSourceBadges();
    installNameNormalization();
    installAccountStatus();
    installLegacyAppGrouping();
    installInventoryRefactor();
    installAntiSpamGuards();
    installHistoryAndFeedPaging();
    installPerformanceGuards();
    configureOptimizerDownloads();
    // Retry only bounded, DOM-only decorations that may be rendered after Firebase callbacks.
    let attempts = 0;
    const retry = setInterval(() => {
      attempts += 1;
      installSourceBadges();
      installNameNormalization();
      installLegacyAppGrouping();
      configureOptimizerDownloads();
      if (attempts === 1) refreshCanonicalProfile();
      if (attempts >= 8) clearInterval(retry);
    }, 700);
    window.addEventListener('driuk:omniverse-event', event => {
      const detail = event?.detail || {};
      allowEvent('window-event:'+text(detail.type)+'|'+JSON.stringify(detail.payload || {}), 0);
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();
