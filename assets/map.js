// Dünya haritası (Leaflet). Veriler assets/map-data.js dosyasından gelir.
{
  const data = window.MAP_DATA || { locations: [], regions: [], categories: {} };
  const colorOf = c => data.categories[c] || '#0ea5e9';
  const esc = s => String(s ?? '').replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
  const popup = it => `<strong>${esc(it.name)}</strong><br><span class="pop-cat" style="color:${colorOf(it.category)}">${esc(it.category)}</span><p>${esc(it.description)}</p>`;

  const map = L.map('world-map', {
    worldCopyJump: true,
    minZoom: 2,
    scrollWheelZoom: false
  }).setView([30, 15], 2);

  L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> katkıcıları &copy; <a href="https://carto.com/attributions">CARTO</a>',
    subdomains: 'abcd',
    maxZoom: 19
  }).addTo(map);

  // Haritaya tıklanınca tekerlekle yakınlaştırma açılsın (sayfa kaydırmayı engellememek için)
  map.on('click', () => map.scrollWheelZoom.enable());
  map.on('mouseout', () => map.scrollWheelZoom.disable());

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
    document.getElementById('world-map').scrollIntoView({ behavior: 'smooth', block: 'center' });
  });
}
