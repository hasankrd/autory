// Dünya haritası (Leaflet). Veriler assets/map-data.js dosyasından gelir.
{
  const data = window.MAP_DATA || { locations: [], regions: [], categories: {} };
  const colorOf = c => data.categories[c] || '#0ea5e9';
  const esc = s => String(s ?? '').replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
  const popup = it => `<strong>${esc(it.name)}</strong><br><span class="pop-cat" style="color:${colorOf(it.category)}">${esc(it.category)}</span><p>${esc(it.description)}</p>`;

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
  map.setView([25, 10], Math.max(2, map.getMinZoom()));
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

  data.regions.forEach(r => {
    const layer = L.polygon(r.polygon, {
      color: colorOf(r.category), weight: 2, fillOpacity: 0.18
    }).bindPopup(popup(r)).addTo(map);
    layers.push({ item: r, layer, type: 'Bölge' });
  });

  data.locations.forEach(p => {
    const layer = L.circleMarker(p.coords, {
      radius: 8, color: '#fff', weight: 2, fillColor: colorOf(p.category), fillOpacity: 1
    }).bindPopup(popup(p)).addTo(map);
    layers.push({ item: p, layer, type: 'Konum' });
  });

  // Lejant
  document.getElementById('map-legend').innerHTML = Object.entries(data.categories)
    .map(([name, color]) => `<span><i style="background:${color}"></i>${esc(name)}</span>`).join('');

  // Yan liste: tıklanınca o konuma/bölgeye git
  const list = document.getElementById('map-list');
  list.innerHTML = layers.map((l, i) =>
    `<li><button type="button" data-i="${i}"><i style="background:${colorOf(l.item.category)}"></i><span>${esc(l.item.name)}<small>${l.type} · ${esc(l.item.category)}</small></span></button></li>`
  ).join('');
  list.addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b) return;
    const { layer } = layers[b.dataset.i];
    if (layer.getBounds) map.fitBounds(layer.getBounds(), { maxZoom: 7, padding: [30, 30] });
    else map.setView(layer.getLatLng(), 8);
    layer.openPopup();
    if (window.innerWidth <= 640) { panel.classList.add('collapsed'); toggle.setAttribute('aria-expanded', false); }
  });
}
