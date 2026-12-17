// ŞİRKET VERİSİ: Waymo
// Yeni şirket eklemek için bu dosyayı kopyalayın (ör. assets/companies/zoox.js),
// "id", "name" ve listeleri değiştirin, sonra index.html'e <script> satırını ekleyin.
//
// locations: haritadaki noktalar. Her biri: name, coords [enlem, boylam], category, description,
//   source (kaynak linki), waymoArea (Waymo haritasında şehri seçen kısa ad, yalnızca Waymo için).
// categories: lejanttaki kategori adları ve renkleri.
// sources: panelin altındaki kaynak listesi.

window.COMPANIES = window.COMPANIES || [];
window.COMPANIES.push({
  "id": "waymo",
  "name": "Waymo",
  "website": "https://waymo.com/",
  "color": "#22c55e",
  "updated": "17 Aralık 2026",
  "note": "Waymo kesin hizmet alanı sınırlarını yalnızca kendi haritasında gösteriyor. Bir şehre tıklayıp \"Waymo'nun resmi haritasında gör\" butonuyla o şehri Waymo'nun haritasında açabilirsiniz.",
  "sources": [
    {
      "label": "Waymo – Where you can go",
      "url": "https://waymo.com/whereyoucango"
    },
    {
      "label": "Waymo – Rides (Serving Riders In / Up Next)",
      "url": "https://waymo.com/rides/"
    },
    {
      "label": "Waymo – FAQ",
      "url": "https://waymo.com/faq/"
    },
    {
      "label": "Waymo Blog, 8 Ara 2026 – Tatil öncesi genişleme",
      "url": "https://waymo.com/blog/shorts/holidays-expansion-26/"
    },
    {
      "label": "Waymo Blog, 27 Eki 2026 – Yeni bölgeler",
      "url": "https://waymo.com/blog/shorts/more-places/"
    },
    {
      "label": "Waymo Blog, Şub 2026 – Dallas, Houston, San Antonio, Orlando",
      "url": "https://waymo.com/blog/2026/02/dallas-houston-san-antonio-orlando/"
    },
    {
      "label": "Waymo Blog, Eyl 2026 – Las Vegas",
      "url": "https://waymo.com/blog/2026/09/ride-in-las-vegas/"
    }
  ],
  "locations": [
    {
      "name": "Dallas, TX",
      "coords": [
        32.7767,
        -96.797
      ],
      "category": "Herkese açık",
      "description": "Herkes 7/24 binebilir; University Park'tan South Dallas'a kadar. Aralık 2026'da kuzeye genişledi.",
      "source": "https://waymo.com/whereyoucango",
      "source2": "https://waymo.com/blog/2026/02/dallas-houston-san-antonio-orlando/",
      "waymoArea": "dallas"
    },
    {
      "name": "Los Angeles, CA",
      "coords": [
        34.0522,
        -118.2437
      ],
      "category": "Herkese açık",
      "description": "7/24 hizmet, 120 mil²'den (~310 km²) büyük alan; Santa Monica'dan Echo Park'a kadar.",
      "source": "https://waymo.com/whereyoucango",
      "source2": "https://waymo.com/blog/shorts/more-places/",
      "waymoArea": "los-angeles"
    },
    {
      "name": "Miami, FL",
      "coords": [
        25.7617,
        -80.1918
      ],
      "category": "Herkese açık",
      "description": "7/24 hizmet; Miami Beach'ten West Miami'ye kadar. Aralık 2026'da batıya ve Doral'a genişledi.",
      "source": "https://waymo.com/whereyoucango",
      "source2": "https://waymo.com/blog/shorts/holidays-expansion-26/",
      "waymoArea": "miami"
    },
    {
      "name": "Nashville, TN",
      "coords": [
        36.1627,
        -86.7816
      ],
      "category": "Herkese açık",
      "description": "Herkese açık; Maplewood Heights'tan South Nashville'e kadar.",
      "source": "https://waymo.com/whereyoucango",
      "source2": "https://waymo.com/blog/shorts/more-places/",
      "waymoArea": "nashville"
    },
    {
      "name": "Orlando, FL",
      "coords": [
        28.5383,
        -81.3792
      ],
      "category": "Herkese açık",
      "description": "7/24 hizmet; Callahan'dan Southchase'e kadar. Aralık 2026'da batı ve güneye genişledi.",
      "source": "https://waymo.com/whereyoucango",
      "source2": "https://waymo.com/whereyoucango",
      "waymoArea": "orlando"
    },
    {
      "name": "Phoenix, AZ",
      "coords": [
        33.4484,
        -112.074
      ],
      "category": "Herkese açık",
      "description": "7/24 hizmet; Phoenix metropol alanında 315 mil² (~816 km²).",
      "source": "https://waymo.com/whereyoucango",
      "waymoArea": "phoenix"
    },
    {
      "name": "San Antonio, TX",
      "coords": [
        29.4241,
        -98.4936
      ],
      "category": "Herkese açık",
      "description": "Herkes 7/24 binebilir.",
      "source": "https://waymo.com/whereyoucango",
      "waymoArea": "san-antonio"
    },
    {
      "name": "San Diego, CA",
      "coords": [
        32.7157,
        -117.1611
      ],
      "category": "Herkese açık",
      "description": "Herkes 7/24 binebilir.",
      "source": "https://waymo.com/whereyoucango",
      "source2": "https://waymo.com/blog/shorts/more-places/",
      "waymoArea": "san-diego"
    },
    {
      "name": "San Francisco Körfez Bölgesi, CA",
      "coords": [
        37.5585,
        -122.2711
      ],
      "category": "Herkese açık",
      "description": "7/24 hizmet; San Francisco'dan San Jose'ye kadar yarımada boyunca.",
      "source": "https://waymo.com/whereyoucango",
      "source2": "https://waymo.com/blog/shorts/more-places/",
      "waymoArea": "san-francisco"
    },
    {
      "name": "Tampa, FL",
      "coords": [
        27.9506,
        -82.4572
      ],
      "category": "Herkese açık",
      "description": "Herkes 7/24 binebilir. Aralık 2026'da alan neredeyse iki katına çıktı (Ballast Point'ten Uptown'a).",
      "source": "https://waymo.com/whereyoucango",
      "source2": "https://waymo.com/blog/shorts/holidays-expansion-26/",
      "waymoArea": "tampa"
    },
    {
      "name": "Denver, CO",
      "coords": [
        39.7392,
        -104.9903
      ],
      "category": "Kademeli açılıyor",
      "description": "Yolcular kademeli olarak ekleniyor.",
      "source": "https://waymo.com/whereyoucango",
      "waymoArea": "denver"
    },
    {
      "name": "Houston, TX",
      "coords": [
        29.7604,
        -95.3698
      ],
      "category": "Kademeli açılıyor",
      "description": "Yolcular kademeli olarak ekleniyor. Aralık 2026'da şehir merkezinin doğusuna ve The Heights'a genişledi.",
      "source": "https://waymo.com/whereyoucango",
      "source2": "https://waymo.com/blog/2026/02/dallas-houston-san-antonio-orlando/",
      "waymoArea": "houston"
    },
    {
      "name": "Las Vegas, NV",
      "coords": [
        36.1699,
        -115.1398
      ],
      "category": "Kademeli açılıyor",
      "description": "Yolcular kademeli olarak ekleniyor. Kasım 2026'da kuzeye (Downtown, Fremont Street, Arts District) genişledi.",
      "source": "https://waymo.com/whereyoucango",
      "source2": "https://waymo.com/blog/2026/09/ride-in-las-vegas/",
      "waymoArea": "las-vegas"
    },
    {
      "name": "Atlanta, GA",
      "coords": [
        33.749,
        -84.388
      ],
      "category": "Uber üzerinden",
      "description": "Yalnızca Uber uygulamasıyla; South Atlanta'dan Downtown ve Buckhead'e kadar.",
      "source": "https://waymo.com/whereyoucango",
      "waymoArea": "atlanta"
    },
    {
      "name": "Austin, TX",
      "coords": [
        30.2672,
        -97.7431
      ],
      "category": "Uber üzerinden",
      "description": "Yalnızca Uber uygulamasıyla; Kuzey Austin'den Güney Austin'e kadar.",
      "source": "https://waymo.com/whereyoucango",
      "waymoArea": "austin"
    },
    {
      "name": "Baltimore, MD",
      "coords": [
        39.2904,
        -76.6122
      ],
      "category": "Sıradaki şehirler",
      "description": "Waymo'nun \"Up Next\" (sıradaki) listesinde. Henüz yolcu hizmeti yok.",
      "source": "https://waymo.com/rides/",
      "waymoArea": "baltimore"
    },
    {
      "name": "Boston, MA",
      "coords": [
        42.3601,
        -71.0589
      ],
      "category": "Sıradaki şehirler",
      "description": "Waymo'nun \"Up Next\" (sıradaki) listesinde. Henüz yolcu hizmeti yok.",
      "source": "https://waymo.com/rides/",
      "waymoArea": "boston"
    },
    {
      "name": "Charlotte, NC",
      "coords": [
        35.2271,
        -80.8431
      ],
      "category": "Sıradaki şehirler",
      "description": "Waymo'nun \"Up Next\" (sıradaki) listesinde. Henüz yolcu hizmeti yok.",
      "source": "https://waymo.com/rides/",
      "waymoArea": "charlotte"
    },
    {
      "name": "Chicago, IL",
      "coords": [
        41.8781,
        -87.6298
      ],
      "category": "Sıradaki şehirler",
      "description": "Waymo'nun \"Up Next\" (sıradaki) listesinde. Henüz yolcu hizmeti yok.",
      "source": "https://waymo.com/rides/",
      "waymoArea": "chicago"
    },
    {
      "name": "Detroit, MI",
      "coords": [
        42.3314,
        -83.0458
      ],
      "category": "Sıradaki şehirler",
      "description": "Waymo'nun \"Up Next\" (sıradaki) listesinde. Henüz yolcu hizmeti yok.",
      "source": "https://waymo.com/rides/",
      "waymoArea": "detroit"
    },
    {
      "name": "Londra, Birleşik Krallık",
      "coords": [
        51.5074,
        -0.1278
      ],
      "category": "Sıradaki şehirler",
      "description": "Waymo'nun \"Up Next\" (sıradaki) listesinde. Henüz yolcu hizmeti yok.",
      "source": "https://waymo.com/rides/",
      "waymoArea": "london"
    },
    {
      "name": "Minneapolis, MN",
      "coords": [
        44.9778,
        -93.265
      ],
      "category": "Sıradaki şehirler",
      "description": "Waymo'nun \"Up Next\" (sıradaki) listesinde. Henüz yolcu hizmeti yok.",
      "source": "https://waymo.com/rides/",
      "waymoArea": "minneapolis"
    },
    {
      "name": "New Orleans, LA",
      "coords": [
        29.9511,
        -90.0715
      ],
      "category": "Sıradaki şehirler",
      "description": "Waymo'nun \"Up Next\" (sıradaki) listesinde. Henüz yolcu hizmeti yok.",
      "source": "https://waymo.com/rides/",
      "waymoArea": "new-orleans"
    },
    {
      "name": "New York, NY",
      "coords": [
        40.7128,
        -74.006
      ],
      "category": "Sıradaki şehirler",
      "description": "Waymo'nun \"Up Next\" (sıradaki) listesinde. Henüz yolcu hizmeti yok.",
      "source": "https://waymo.com/rides/",
      "waymoArea": "new-york"
    },
    {
      "name": "Philadelphia, PA",
      "coords": [
        39.9526,
        -75.1652
      ],
      "category": "Sıradaki şehirler",
      "description": "Waymo'nun \"Up Next\" (sıradaki) listesinde. Henüz yolcu hizmeti yok.",
      "source": "https://waymo.com/rides/",
      "waymoArea": "philadelphia"
    },
    {
      "name": "Pittsburgh, PA",
      "coords": [
        40.4406,
        -79.9959
      ],
      "category": "Sıradaki şehirler",
      "description": "Waymo'nun \"Up Next\" (sıradaki) listesinde. Henüz yolcu hizmeti yok.",
      "source": "https://waymo.com/rides/",
      "waymoArea": "pittsburgh"
    },
    {
      "name": "Portland, OR",
      "coords": [
        45.5152,
        -122.6784
      ],
      "category": "Sıradaki şehirler",
      "description": "Waymo'nun \"Up Next\" (sıradaki) listesinde. Henüz yolcu hizmeti yok.",
      "source": "https://waymo.com/rides/",
      "waymoArea": "portland"
    },
    {
      "name": "Sacramento, CA",
      "coords": [
        38.5816,
        -121.4944
      ],
      "category": "Sıradaki şehirler",
      "description": "Waymo'nun \"Up Next\" (sıradaki) listesinde. Henüz yolcu hizmeti yok.",
      "source": "https://waymo.com/rides/",
      "waymoArea": "sacramento"
    },
    {
      "name": "Seattle, WA",
      "coords": [
        47.6062,
        -122.3321
      ],
      "category": "Sıradaki şehirler",
      "description": "Waymo'nun \"Up Next\" (sıradaki) listesinde. Henüz yolcu hizmeti yok.",
      "source": "https://waymo.com/rides/",
      "waymoArea": "seattle"
    },
    {
      "name": "St. Louis, MO",
      "coords": [
        38.627,
        -90.1994
      ],
      "category": "Sıradaki şehirler",
      "description": "Waymo'nun \"Up Next\" (sıradaki) listesinde. Henüz yolcu hizmeti yok.",
      "source": "https://waymo.com/rides/",
      "waymoArea": "st-louis"
    },
    {
      "name": "Tokyo, Japonya",
      "coords": [
        35.6762,
        139.6503
      ],
      "category": "Sıradaki şehirler",
      "description": "Waymo'nun \"Up Next\" (sıradaki) listesinde. Henüz yolcu hizmeti yok.",
      "source": "https://waymo.com/rides/",
      "waymoArea": "tokyo"
    },
    {
      "name": "Washington, DC",
      "coords": [
        38.9072,
        -77.0369
      ],
      "category": "Sıradaki şehirler",
      "description": "Waymo'nun \"Up Next\" (sıradaki) listesinde. Henüz yolcu hizmeti yok.",
      "source": "https://waymo.com/rides/",
      "waymoArea": "washington-dc"
    }
  ],
  "regions": [],
  "categories": {
    "Herkese açık": "#22c55e",
    "Kademeli açılıyor": "#facc15",
    "Uber üzerinden": "#38bdf8",
    "Sıradaki şehirler": "#a78bfa"
  }
});
