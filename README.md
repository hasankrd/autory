# Autory

Otonom araçlar web sitesi (şablon). Sade HTML, CSS ve JavaScript; derleme adımı yok.

- `index.html`: sayfa içeriği. Köşeli parantez içindeki `[...]` yerleri doldurulacak.
- `assets/style.css`: renkler ve stiller (renkler en üstteki `:root` değişkenlerinde).
- `assets/main.js`: mobil menü ve hero animasyonu.

Yayın: GitHub Pages, `main` dalı, kök klasör (`/`).

## Harita

Konum ve bölgeler `assets/map-data.js` dosyasında. Yeni bir nokta için `locations` listesine,
yeni bir bölge için `regions` listesine öğe ekleyin. Koordinatlar `[enlem, boylam]` biçimindedir.
Harita [Leaflet](https://leafletjs.com) ile çiziliyor, altlık: Esri World Imagery uydu görüntüsü + Esri World Boundaries and Places (sınırlar ve yer adları).
