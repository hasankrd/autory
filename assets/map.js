// Dünya haritası (Leaflet). Veriler assets/map-data.js dosyasından gelir.
{
  const data = window.MAP_DATA || { locations: [], regions: [], categories: {}, sources: [] };
  const regions = data.regions || [];
  const colorOf = c => data.categories[c] || '#0ea5e9';
  const esc = s => String(s ?? '').replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
  const safeUrl = u => /^https:\/\//.test(u || '') ? esc(u) : '';
  const link = (u, text) => safeUrl(u) ? `<a href="${safeUrl(u)}" target="_blank" rel="noopener">${esc(text)}</a>` : '';
  const popup = it => `<strong>${esc(it.name)}</strong><br>` +
    `<span class="pop-cat" style="color:${colorOf(it.category)}">${esc(it.category)}</span>` +
    `<p>${esc(it.description)}</p>` +
    (safeUrl(it.source) || safeUrl(it.source2) ? `<p class="pop-src">Kaynak: ${[it.source, it.source2].filter(safeUrl).map(u => link(u, u.replace(/^https:\/\//, ''))).join(' · ')}</p>` : '') +
    (it.waymoArea ? `<p><a class="pop-btn" href="https://waymo.com/whereyoucango/?area=${encodeURIComponent(it.waymoArea)}" target="_blank" rel="noopener">${it.category === 'Sıradaki şehirler' ? 'Waymo\'nun resmi haritasında gör ↗' : 'Hizmet alanını Waymo\'nun resmi haritasında gör ↗'}</a></p>` : '');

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

  // Panel aç/kapa
  const panel = document.getElementById('panel');
  const toggle = document.getElementById('panel-toggle');
  toggle.addEventListener('click', () => {
    const collapsed = panel.classList.toggle('collapsed');
    toggle.setAttribute('aria-expanded', !collapsed);
  });

  const layers = [];

  regions.forEach(r => {
    const layer = L.polygon(r.polygon, {
      color: colorOf(r.category), weight: 2, fillOpacity: 0.18
    }).bindPopup(popup(r)).addTo(map);
    layers.push({ item: r, layer, type: 'Bölge' });
  });

  data.locations.forEach(p => {
    const layer = L.circleMarker(p.coords, {
      radius: 7, color: '#fff', weight: 2, fillColor: colorOf(p.category), fillOpacity: 1
    }).bindPopup(popup(p)).bindTooltip(esc(p.name), { direction: 'top', offset: [0, -6] }).addTo(map);
    layers.push({ item: p, layer, type: 'Konum' });
  });

  // Lejant (her kategoride kaç öğe var)
  const count = c => layers.filter(l => l.item.category === c).length;
  document.getElementById('map-legend').innerHTML = Object.entries(data.categories)
    .map(([name, color]) => `<span><i style="background:${color}"></i>${esc(name)} (${count(name)})</span>`).join('');

  // Kategoriye göre gruplanmış liste: tıklanınca o konuma/bölgeye git
  const list = document.getElementById('map-list');
  list.innerHTML = Object.keys(data.categories).map(cat => {
    const rows = layers.map((l, i) => [l, i]).filter(([l]) => l.item.category === cat);
    if (!rows.length) return '';
    return `<li class="group">${esc(cat)}</li>` + rows.map(([l, i]) =>
      `<li><button type="button" data-i="${i}"><i style="background:${colorOf(cat)}"></i><span>${esc(l.item.name)}</span></button></li>`
    ).join('');
  }).join('');
  list.addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b) return;
    const { layer, item } = layers[b.dataset.i];
    const pad = window.innerWidth > 640 && !panel.classList.contains('collapsed') ? { paddingTopLeft: [320, 30], paddingBottomRight: [30, 30] } : { padding: [30, 30] };
    if (layer.getBounds) map.fitBounds(layer.getBounds(), { maxZoom: 10, ...pad });
    else map.setView(layer.getLatLng(), 9);
    layer.openPopup();
    if (window.innerWidth <= 640) { panel.classList.add('collapsed'); toggle.setAttribute('aria-expanded', false); }
  });

  // Not, güncelleme tarihi ve kaynaklar
  const info = document.getElementById('map-info');
  if (info) {
    info.innerHTML =
      (data.note ? `<p>${esc(data.note)}</p>` : '') +
      (data.updated ? `<p>Son güncelleme: ${esc(data.updated)}</p>` : '') +
      ((data.sources || []).length ? `<p class="src-title">Kaynaklar</p><ul>${data.sources.map(s => `<li>${link(s.url, s.label)}</li>`).join('')}</ul>` : '');
  }
}
