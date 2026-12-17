// HARİTA VERİLERİ
// Yeni konum veya bölge eklemek için aşağıdaki listelere öğe ekleyin.
// Koordinatlar [enlem, boylam] biçimindedir (Google Haritalar'da bir noktaya
// sağ tıklayınca görünen ilk iki sayı).
//
// Şu an listedekiler ÖRNEKTİR; gerçek veriler gelince değiştirilecek.

window.MAP_DATA = {
  // Noktasal konumlar
  locations: [
    {
      name: "Örnek konum: İstanbul",
      coords: [41.0082, 28.9784],
      category: "Test alanı",
      description: "Bu bir örnek işarettir. Açıklamayı buraya yazın."
    },
    {
      name: "Örnek konum: San Francisco",
      coords: [37.7749, -122.4194],
      category: "Operasyon",
      description: "Bu bir örnek işarettir."
    },
    {
      name: "Örnek konum: Tokyo",
      coords: [35.6762, 139.6503],
      category: "Ar-Ge",
      description: "Bu bir örnek işarettir."
    }
  ],

  // Bölgeler: köşe noktalarıyla çizilen çokgenler
  regions: [
    {
      name: "Örnek bölge: Marmara",
      category: "Operasyon",
      description: "Bu bir örnek bölgedir. Köşe noktalarını değiştirerek şeklini ayarlayın.",
      polygon: [
        [41.6, 26.6], [41.6, 30.4], [40.1, 30.4], [40.1, 26.6]
      ]
    },
    {
      name: "Örnek bölge: Batı Avrupa",
      category: "Test alanı",
      description: "Bu bir örnek bölgedir.",
      polygon: [
        [53.5, -4.5], [54.5, 9.5], [47.5, 13.0], [43.5, 7.5], [43.5, -1.5]
      ]
    }
  ],

  // Kategori renkleri (lejant ve işaretler bunu kullanır)
  categories: {
    "Test alanı": "#22d3ee",
    "Operasyon": "#0ea5e9",
    "Ar-Ge": "#a3e635"
  }
};
