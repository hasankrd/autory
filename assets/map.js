// Dünya haritası (Leaflet). Şirket verileri assets/companies/*.js dosyalarından gelir.
{
  const companies = window.COMPANIES || [];
  const esc = s => String(s ?? '').replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
  const safeUrl = u => /^https:\/\//.test(u || '') ? esc(u) : '';
  const link = (u, text) => safeUrl(u) ? `<a href="${safeUrl(u)}" target="_blank" rel="noopener">${esc(text)}</a>` : '';

  // ---------- Harita ----------
  const map = L.map('world-map', {
    worldCopyJump: true,
    zoomControl: false,
    maxBounds: [[-85, -540], [85, 540]],   // dikeyde dünyanın dışına kaymasın
    maxBoundsViscosity: 1
  });

  // Ekran yüksekliğine göre en küçük yakınlaştırma: dünya ekranı dikeyde hep doldursun
  const fitMinZoom = () => {
    const z = Math.ceil(Math.log2(window.innerHeight / 256));
    map.setMinZoom(Math.max(z, 1));
    if (map.getZoom() < map.getMinZoom()) map.setZoom(map.getMinZoom());
  };
  fitMinZoom();
  map.setView([30, -40], Math.max(2, map.getMinZoom()));
  window.addEventListener('resize', fitMinZoom);

  // Uydu görüntüsü (Esri World Imagery)
  L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
    attribution: 'Görüntü &copy; <a href="https://www.esri.com">Esri</a>, Maxar, Earthstar Geographics, GIS User Community',
    maxZoom: 18
  }).addTo(map);

  // Ülke sınırları ve şehir/yer adları (Esri World Boundaries and Places)
  L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}', {
    maxZoom: 18
  }).addTo(map);

  L.control.zoom({ position: 'topright' }).addTo(map);

  // ---------- Panel ----------
  const panel = document.getElementById('panel');
  const toggle = document.getElementById('panel-toggle');
  toggle.addEventListener('click', () => {
    const collapsed = panel.classList.toggle('collapsed');
    toggle.setAttribute('aria-expanded', !collapsed);
  });

  const companyList = document.getElementById('company-list');
  const legendEl = document.getElementById('map-legend');
  const listEl = document.getElementById('map-list');
  const infoEl = document.getElementById('map-info');
  const cityTitle = document.getElementById('city-title');

  const group = L.layerGroup().addTo(map);
  let layers = [];

  // Bir şirketi seç: haritadaki noktaları, lejantı, şehir listesini ve kaynakları o şirkete göre çiz
  function selectCompany(c) {
    group.clearLayers();
    layers = [];
    const colorOf = cat => (c.categories || {})[cat] || c.color || '#0ea5e9';
    const popup = it => `<strong>${esc(it.name)}</strong><br>` +
      `<span class="pop-cat" style="color:${colorOf(it.category)}">${esc(it.category)}</span>` +
      `<p>${esc(it.description)}</p>` +
      (safeUrl(it.source) || safeUrl(it.source2) ? `<p class="pop-src">Kaynak: ${[it.source, it.source2].filter(safeUrl).map(u => link(u, u.replace(/^https:\/\//, ''))).join(' · ')}</p>` : '') +
      (it.waymoArea ? `<p><a class="pop-btn" href="https://waymo.com/whereyoucango/?area=${encodeURIComponent(it.waymoArea)}" target="_blank" rel="noopener">${it.category === 'Sıradaki şehirler' ? 'Waymo\'nun resmi haritasında gör ↗' : 'Hizmet alanını Waymo\'nun resmi haritasında gör ↗'}</a></p>` : '');

    (c.locations || []).forEach(p => {
      const layer = L.circleMarker(p.coords, {
        radius: 7, color: '#fff', weight: 2, fillColor: colorOf(p.category), fillOpacity: 1
      }).bindPopup(popup(p)).bindTooltip(esc(p.name), { direction: 'top', offset: [0, -6] }).addTo(group);
      layers.push({ item: p, layer });
    });

    cityTitle.textContent = `${c.name} şehirleri`;
    const count = cat => layers.filter(l => l.item.category === cat).length;
    legendEl.innerHTML = Object.entries(c.categories || {})
      .map(([name, color]) => `<span><i style="background:${color}"></i>${esc(name)} (${count(name)})</span>`).join('');

    listEl.innerHTML = Object.keys(c.categories || {}).map(cat => {
      const rows = layers.map((l, i) => [l, i]).filter(([l]) => l.item.category === cat);
      if (!rows.length) return '';
      return `<li class="group">${esc(cat)}</li>` + rows.map(([l, i]) =>
        `<li><button type="button" data-i="${i}"><i style="background:${colorOf(cat)}"></i><span>${esc(l.item.name)}</span></button></li>`
      ).join('');
    }).join('');

    infoEl.innerHTML =
      (c.note ? `<p>${esc(c.note)}</p>` : '') +
      (c.updated ? `<p>Son güncelleme: ${esc(c.updated)}</p>` : '') +
      ((c.sources || []).length ? `<p class="src-title">Kaynaklar</p><ul>${c.sources.map(s => `<li>${link(s.url, s.label)}</li>`).join('')}</ul>` : '');

    companyList.querySelectorAll('button').forEach(b => b.classList.toggle('active', b.dataset.id === c.id));
  }

  listEl.addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b) return;
    const { layer } = layers[b.dataset.i];
    map.setView(layer.getLatLng(), 9);
    layer.openPopup();
    if (window.innerWidth <= 640) { panel.classList.add('collapsed'); toggle.setAttribute('aria-expanded', false); }
  });

  // ---------- Şirket listesi ----------
  companyList.innerHTML = companies.map(c =>
    `<li><button type="button" class="company-btn" data-id="${esc(c.id)}">` +
    `<span class="company-mark" style="background:${esc(c.color || '#0ea5e9')}">${esc(c.name.charAt(0))}</span>` +
    `<span class="company-name">${esc(c.name)}<small>${(c.locations || []).length} şehir · detaylar için tıklayın</small></span>` +
    `<span class="company-open" aria-hidden="true">⤢</span></button></li>`
  ).join('');

  companyList.addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b) return;
    const c = companies.find(x => x.id === b.dataset.id);
    if (!c) return;
    selectCompany(c);
    openModal(c);
  });

  // ---------- Tam ekran şirket penceresi ----------
  const modal = document.getElementById('company-modal');
  const modalTitle = document.getElementById('modal-title');
  const modalSite = document.getElementById('modal-site');
  const modalClose = document.getElementById('modal-close');
  let lastFocus = null;

  function openModal(c) {
    lastFocus = document.activeElement;
    modalTitle.textContent = c.name;
    if (safeUrl(c.website)) {
      modalSite.href = c.website;
      modalSite.textContent = c.website.replace(/^https:\/\//, '').replace(/\/$/, '') + ' ↗';
      modalSite.hidden = false;
    } else {
      modalSite.hidden = true;
    }
    renderVehicles(c);
    modal.hidden = false;
    modalClose.focus();
  }
  // Araçlar bölümü: her bilginin yanında kaynak bağlantısı
  function renderVehicles(c) {
    const box = document.getElementById('modal-vehicles');
    const list = Array.isArray(c.vehicles) ? c.vehicles : [];
    if (!list.length) { box.innerHTML = '<p class="placeholder">Bu bölüm yakında eklenecek.</p>'; return; }
    const color = v => /^#[0-9a-fA-F]{3,6}$/.test(v || '') ? v : '#94a3b8';
    const srcs = f => (f.sources || []).map(s => link(s.url, s.label)).filter(Boolean).join(' · ');
    box.innerHTML = (c.vehiclesNote ? `<p class="veh-note">${esc(c.vehiclesNote)}</p>` : '') +
      '<div class="veh-grid">' + list.map(v => `
        <article class="veh-card">
          <header>
            <h3>${esc(v.name)}</h3>
            <span class="veh-status" style="--c:${color(v.statusColor)}">${esc(v.status)}</span>
          </header>
          ${v.subtitle ? `<p class="veh-sub">${esc(v.subtitle)}</p>` : ''}
          <ul class="veh-facts">${(v.facts || []).map(f => `
            <li>${esc(f.text)} <span class="veh-src">Kaynak: ${srcs(f)}</span></li>`).join('')}
          </ul>
        </article>`).join('') + '</div>';
  }
  function closeModal() {
    modal.hidden = true;
    if (lastFocus) lastFocus.focus();
  }
  modalClose.addEventListener('click', closeModal);
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !modal.hidden) closeModal(); });

  if (companies.length) selectCompany(companies[0]);
}
