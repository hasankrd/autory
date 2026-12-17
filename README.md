# Autory

Otonom araç konum ve bölgelerini gösteren tam ekran dünya haritası. Sade HTML, CSS ve JavaScript; derleme adımı yok.

- `index.html`: sayfa iskeleti (harita + sol üstteki liste paneli).
- `assets/companies/waymo.js`: **Waymo verileri** (kaynaklarıyla). Yeni şirket için bu dosyayı kopyalayıp `index.html`e ekleyin.
- `assets/map.js`: haritayı çizen kod.
- `assets/style.css`: stiller.

Harita [Leaflet](https://leafletjs.com) ile çiziliyor. Altlık: Esri World Imagery uydu görüntüsü + Esri World Boundaries and Places (sınırlar ve yer adları).

Dosyalar değişince `index.html` içindeki `?v=N` sayılarını artırın, yoksa tarayıcılar eski dosyayı gösterebilir.

Yayın: GitHub Pages, `main` dalı, kök klasör (`/`).
