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
  "vehiclesNote": "Görsel kullanılmadı; araç fotoğrafları için kaynak bağlantılarına bakın.",
  "vehicles": [
    {
      "name": "Ojai",
      "subtitle": "Zeekr ile geliştirilen robotaksi",
      "status": "Yolcu taşıyor",
      "statusColor": "#22c55e",
      "facts": [
        {
          "text": "Daha önce Zeekr RT adıyla bilinen araç, Ocak 2026'da \"Ojai\" olarak yeniden adlandırıldı.",
          "sources": [
            {
              "url": "https://techcrunch.com/2026/01/07/waymo-is-rebranding-its-zeekr-robotaxi/",
              "label": "TechCrunch, 7 Oca 2026"
            }
          ]
        },
        {
          "text": "Üreticisi Geely Holding Group'a ait Zeekr; Waymo ile ortaklık 2021'de başladı. Araç Zeekr'in SEA-M mimarisine dayanıyor.",
          "sources": [
            {
              "url": "https://techcrunch.com/2026/01/07/waymo-is-rebranding-its-zeekr-robotaxi/",
              "label": "TechCrunch, 7 Oca 2026"
            }
          ]
        },
        {
          "text": "6. nesil Waymo Driver'ı kullanan ilk araç.",
          "sources": [
            {
              "url": "https://waymo.com/blog/2026/05/welcoming-riders-in-the-ojai/",
              "label": "Waymo blogu, 28 May 2026"
            }
          ]
        },
        {
          "text": "Sensörler: 13 kamera, 4 lidar, 6 radar ve dış ses alıcıları.",
          "sources": [
            {
              "url": "https://techcrunch.com/2026/01/07/waymo-is-rebranding-its-zeekr-robotaxi/",
              "label": "TechCrunch, 7 Oca 2026"
            }
          ]
        },
        {
          "text": "Kabin: alçak basamak, düz zemin, sıcaklık ve ses ayarı için üç LED ekran, Braille ve ekran okuyucu uyumu.",
          "sources": [
            {
              "url": "https://waymo.com/blog/2026/05/welcoming-riders-in-the-ojai/",
              "label": "Waymo blogu, 28 May 2026"
            }
          ]
        },
        {
          "text": "19 Ağustos 2026 itibarıyla Los Angeles, Phoenix ve San Francisco'da tüm yolculara açık; ticari filoda yaklaşık 300 Ojai var.",
          "sources": [
            {
              "url": "https://techcrunch.com/2026/08/19/waymos-cheaper-next-gen-robotaxi-is-now-open-to-all-riders-in-these-three-cities/",
              "label": "TechCrunch, 19 Ağu 2026"
            }
          ]
        }
      ]
    },
    {
      "name": "Jaguar I-PACE",
      "subtitle": "Tamamen elektrikli SUV",
      "status": "Ana yolcu filosu",
      "statusColor": "#38bdf8",
      "facts": [
        {
          "text": "Mart 2020'de 5. nesil Waymo Driver'ın aracı olarak tanıtıldı.",
          "sources": [
            {
              "url": "https://waymo.com/blog/2020/03/introducing-5th-generation-waymo-driver.html",
              "label": "Waymo blogu, 4 Mar 2020"
            }
          ]
        },
        {
          "text": "Lidar 360° görüş ve 300 m'nin üzerinde menzil sunuyor, yakın mesafe için 4 çevre lidarı var. Kameralar 500 m ötedeki yaya ve dur levhalarını tanıyabiliyor. Görüntüleme radarı yağmur, sis ve karda çalışıyor.",
          "sources": [
            {
              "url": "https://waymo.com/blog/2020/03/introducing-5th-generation-waymo-driver.html",
              "label": "Waymo blogu, 4 Mar 2020"
            }
          ]
        },
        {
          "text": "2023'te Chrysler Pacifica'nın yerini aldı ve filo tamamen elektrikli hale geldi.",
          "sources": [
            {
              "url": "https://techcrunch.com/2023/03/30/waymo-retires-its-self-driving-chrysler-pacifica-minivan/",
              "label": "TechCrunch, 30 Mar 2023"
            }
          ]
        },
        {
          "text": "Yolcular ileride I-PACE ile Ojai arasında seçim yapabilecek.",
          "sources": [
            {
              "url": "https://techcrunch.com/2026/08/19/waymos-cheaper-next-gen-robotaxi-is-now-open-to-all-riders-in-these-three-cities/",
              "label": "TechCrunch, 19 Ağu 2026"
            }
          ]
        }
      ]
    },
    {
      "name": "Hyundai IONIQ 5",
      "subtitle": "Elektrikli SUV",
      "status": "Test ediliyor",
      "statusColor": "#facc15",
      "facts": [
        {
          "text": "Ekim 2024'te çok yıllı ortaklık duyuruldu. Araçlar Georgia'daki Hyundai Motor Group Metaplant America fabrikasında üretilip Waymo teknolojisiyle donatılacak.",
          "sources": [
            {
              "url": "https://waymo.com/blog/2024/10/waymo-and-hyundai-enter-partnership/",
              "label": "Waymo blogu, 4 Eki 2024"
            }
          ]
        },
        {
          "text": "6. nesil Waymo Driver ile çalışacak.",
          "sources": [
            {
              "url": "https://waymo.com/blog/2024/10/waymo-and-hyundai-enter-partnership/",
              "label": "Waymo blogu, 4 Eki 2024"
            },
            {
              "url": "https://blog.waymo.com/blog/2026/02/ro-on-6th-gen-waymo-driver",
              "label": "Waymo blogu, Şubat 2026"
            }
          ]
        },
        {
          "text": "Temmuz 2026'da Waymo, büyüyen IONIQ 5 filosunu araçta bir otonom sürüş uzmanı varken otonom sürmeye başladı. Waymo bu notta yolcu hizmeti için tarih vermedi.",
          "sources": [
            {
              "url": "https://waymo.com/blog/shorts/ro-den-lv-sd-tmpa/",
              "label": "Waymo blogu, 8 Tem 2026"
            }
          ]
        }
      ]
    },
    {
      "name": "6. nesil Waymo Driver",
      "subtitle": "Otonom sürüş sistemi (araç değil)",
      "status": "Kullanımda",
      "statusColor": "#22c55e",
      "facts": [
        {
          "text": "Şubat 2026'da tam otonom operasyonlara başladı.",
          "sources": [
            {
              "url": "https://electrek.co/2026/02/12/waymo-begins-fully-autonomous-ops-with-6th-gen-driver-targets-1m-weekly-rides/",
              "label": "Electrek, 12 Şub 2026"
            },
            {
              "url": "https://blog.waymo.com/blog/2026/02/ro-on-6th-gen-waymo-driver",
              "label": "Waymo blogu, Şubat 2026"
            }
          ]
        },
        {
          "text": "Yeni 17 megapiksel kameralar kullanıyor; kamera sayısı 5. nesildekinin yarısından az.",
          "sources": [
            {
              "url": "https://blog.waymo.com/blog/2026/02/ro-on-6th-gen-waymo-driver",
              "label": "Waymo blogu, Şubat 2026"
            }
          ]
        },
        {
          "text": "Görüntüleme radarı, kısa menzilli lidarlar ve siren ile hemzemin geçitleri duyan dış ses alıcıları (EAR) var. Kameralarda entegre temizleme sistemi bulunuyor.",
          "sources": [
            {
              "url": "https://blog.waymo.com/blog/2026/02/ro-on-6th-gen-waymo-driver",
              "label": "Waymo blogu, Şubat 2026"
            }
          ]
        },
        {
          "text": "Karlı şehirlere hizmet vermek için tasarlandı. Araçlar Mesa, Arizona'daki fabrikada donatılıyor; hedef yılda on binlerce araç.",
          "sources": [
            {
              "url": "https://waymo.com/blog/2026/05/welcoming-riders-in-the-ojai/",
              "label": "Waymo blogu, 28 May 2026"
            }
          ]
        }
      ]
    },
    {
      "name": "Chrysler Pacifica Hybrid",
      "subtitle": "Minivan",
      "status": "Emekli (2023)",
      "statusColor": "#94a3b8",
      "facts": [
        {
          "text": "Aralık 2016'da tanıtıldı; Waymo'nun ticarileşen ilk otonom aracıydı ve erken yolcu programında kullanıldı.",
          "sources": [
            {
              "url": "https://techcrunch.com/2023/03/30/waymo-retires-its-self-driving-chrysler-pacifica-minivan/",
              "label": "TechCrunch, 30 Mar 2023"
            }
          ]
        },
        {
          "text": "Erken yolcu programı 600 Pacifica ile başladı.",
          "sources": [
            {
              "url": "https://waymo.com/blog/2017/06/from-post-it-note-to-prototype-journey/",
              "label": "Waymo blogu, 12 Haz 2017"
            }
          ]
        },
        {
          "text": "Mart 2023'te emekliye ayrıldı.",
          "sources": [
            {
              "url": "https://techcrunch.com/2023/03/30/waymo-retires-its-self-driving-chrysler-pacifica-minivan/",
              "label": "TechCrunch, 30 Mar 2023"
            }
          ]
        }
      ]
    },
    {
      "name": "Firefly",
      "subtitle": "İki kişilik prototip",
      "status": "Emekli (2017)",
      "statusColor": "#94a3b8",
      "facts": [
        {
          "text": "Direksiyonu ve pedalı yoktu; hızı 25 mil/saat (yaklaşık 40 km/sa) ile sınırlıydı.",
          "sources": [
            {
              "url": "https://waymo.com/blog/2017/06/from-post-it-note-to-prototype-journey/",
              "label": "Waymo blogu, 12 Haz 2017"
            }
          ]
        },
        {
          "text": "20 Ekim 2015'te Austin'de, Waymo'nun \"dünyanın ilk gerçek sürücüsüz yolculuğu\" dediği yolculuğu yaptı.",
          "sources": [
            {
              "url": "https://waymo.com/blog/2017/06/from-post-it-note-to-prototype-journey/",
              "label": "Waymo blogu, 12 Haz 2017"
            }
          ]
        },
        {
          "text": "Haziran 2017'de emekliye ayrıldı; araçlar müzelerde sergilenmek üzere ayrıldı.",
          "sources": [
            {
              "url": "https://waymo.com/blog/2017/06/from-post-it-note-to-prototype-journey/",
              "label": "Waymo blogu, 12 Haz 2017"
            }
          ]
        }
      ]
    }
  ],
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
