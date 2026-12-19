// ============================================================
//  AgafliX Portal — Veri Dosyası
//  Videoları, yapım aşamalarını, takvimi ve oyunları buradan güncelle
// ============================================================

const AGAFLIX_DATA = {

  // ----- YOUTUBE KANAL LİNKİ -----
  channelUrl: "https://youtube.com/@agaflixofficial?si=Fx8QFT3eelIj5G4z",

  // ----- VİDEOLAR -----
  videos: [
    // --- OYUN ÖZETLERİ ---
    {
      id: "forest-ozet",
      title: "The Forest Oyun Özeti",
      series: "Oyun Özeti",
      thumbnail: "assets/forest-cover.png",
      youtubeUrl: "https://youtu.be/pCzLByxT_z8?si=lXN8CM8Pckbgh2Ti",
      publishDate: "2026-09-18",
      status: "published",
      game: "The Forest",
      duration: "26dk",
      description: "4 kişi oynadığımız The Forest'ın özeti."
    },
    {
      id: "buckshot-ozet",
      title: "Buckshot Roulette Oyun Özeti",
      series: "Oyun Özeti",
      thumbnail: "assets/buckshot-cover.jpg",
      youtubeUrl: "https://youtu.be/SbMDr4HB8M0?si=6ze90j7N-hnopFe8",
      publishDate: "2026-06-28",
      status: "published",
      game: "Buckshot Roulette",
      duration: "12dk",
      description: "Arda efendi ile Buckshot Roulette oynuyoruz."
    },
    {
      id: "mc-ozet",
      title: "Agalar Official MC Sunucusu Oyun Özeti",
      series: "Oyun Özeti",
      thumbnail: "assets/mc-cover.jpg",
      youtubeUrl: "https://youtu.be/OvsoJKojoak?si=OVveheCufYmMeCSs",
      publishDate: "2026-01-29",
      status: "published",
      game: "Minecraft",
      duration: "21dk",
      description: "Agalar Minecraft sunucusunun özeti."
    },

    // --- VİDEO DERLEMESİ ---
{
id: "derleme-8",
      title: "AgafliX Video Derlemesi 8",
      series: "Video Derlemesi",
      thumbnail: "assets/derleme-8.png",
      youtubeUrl: "https://youtu.be/_lN8zal_ui4?si=foR-ns3xnL8Ou2uY",
      publishDate: "2026-11-30",
      status: "published",
      game: null,
      duration: "21dk",
      description: "GTA 6 temasıyla derleme serimizin sekizinci bölümü sizlerle."
    },

    {
      id: "derleme-7",
      title: "Video Derlemesi #7",
      series: "Video Derlemesi",
      thumbnail: "assets/derleme-7.png",
      youtubeUrl: "https://youtu.be/a9jk4CQ6bUQ?si=ln1iSa9n4O4DxfPJ",
      publishDate: "2026-11-07",
      status: "published",
      game: null,
      duration: "20dk",
      description: "John Rambo'nun ve benim yaptığım videolar ve 2 tane özel uzun video editi ile yedinci derleme videosu huzurlarınızda."
    },
    {
      id: "derleme-6",
      title: "Video Derlemesi #6",
      series: "Video Derlemesi",
      thumbnail: "assets/derleme-6.png",
      youtubeUrl: "https://youtu.be/qpuJbpLFLsA?si=DWU6iM1vRzUDtw67",
      publishDate: "2026-10-24",
      status: "published",
      game: null,
      duration: "26dk",
      description: "Meşhur derleme serimizin altıncı videosu."
    },
    {
      id: "derleme-5",
      title: "Video Derlemesi #5",
      series: "Video Derlemesi",
      thumbnail: "assets/derleme-5.png",
      youtubeUrl: "https://youtu.be/vRxhsNEDNzc?si=77tvbayi5xykMFAF",
      publishDate: "2026-08-13",
      status: "published",
      game: null,
      duration: "19dk",
      description: "Meşhur derleme serisinin beşinci videosu. Serinin yenilenmiş hali ile sizlerle."
    },
    {
      id: "derleme-4",
      title: "Video Derlemesi #4",
      series: "Video Derlemesi",
      thumbnail: "assets/derleme-logo.png",
      youtubeUrl: "https://youtu.be/coM3G7LKkBE?si=AcxADfktF_WaE2ai",
      publishDate: null,
      dateLabel: "Tarih Yok",
      status: "published",
      game: null,
      duration: "10dk",
      description: "Bu video yapıldı fakat hiç renderlanamadı. CapCut'ın tozlu raflarında kaldı."
    },
    {
      id: "derleme-3",
      title: "Video Derlemesi #3",
      series: "Video Derlemesi",
      thumbnail: "assets/derleme-3.jpg",
      youtubeUrl: "https://youtu.be/VQRbCgMnshE?si=8jBDZfdOxw1I_XRF",
      publishDate: "2026-01-22",
      status: "published",
      game: null,
      duration: "13dk",
      description: "Çok beklenen AgafliX videosu."
    },
    {
      id: "derleme-2",
      title: "Video Derlemesi #2",
      series: "Video Derlemesi",
      thumbnail: "assets/derleme-2.jpg",
      youtubeUrl: "https://youtu.be/xfT-2cWLexw?si=T4oLJa9XHWDqto_-",
      publishDate: "2025-08-18",
      status: "published",
      game: null,
      duration: "16dk",
      description: "1GBlık video :D (teliften dolayı zortladı iyice)"
    },
    {
      id: "derleme-1",
      title: "Video Derlemesi #1",
      series: "Video Derlemesi",
      thumbnail: "assets/derleme-1.jpg",
      youtubeUrl: "https://youtu.be/AhnT1vp6Gwc?si=DypLJepPTyMSF4nj",
      publishDate: "2025-08-07",
      status: "published",
      game: null,
      duration: "10dk",
      description: "AgafliX'in ilk videosu, bir efsanenin başlangıcı..."
    },

    // --- AGAFLIX SHORTS SERİSİ ---
    {
      id: "shorts-5",
      title: "AgafliX Shorts-5",
      series: "AgafliX Shorts",
      thumbnail: "assets/shorts-5.jpg",
      youtubeUrl: "https://youtu.be/gsbtYUta4rA?si=-b_x9dULiBLEBMGj",
      publishDate: "2025-10-05",
      status: "published",
      game: null,
      duration: "10dk",
      description: "Shorts serisinin beşinci videosu."
    },
    {
      id: "shorts-4",
      title: "AgafliX Shorts-4",
      series: "AgafliX Shorts",
      thumbnail: "assets/shorts-4.jpg",
      youtubeUrl: "https://youtu.be/WSCHYLwiLjQ?si=gw2k3YqCAgrOYJ08",
      publishDate: "2025-09-26",
      status: "published",
      game: null,
      duration: "3dk",
      description: "Shorts serisinin dördüncü videosu."
    },
    {
      id: "shorts-2-3",
      title: "AgafliX Shorts-2,3",
      series: "AgafliX Shorts",
      thumbnail: "assets/shorts-2-3.jpg",
      youtubeUrl: "https://youtu.be/bbaZXKPUfRw?si=bMQwKMOzcaKwUu2K",
      publishDate: "2025-09-17",
      dateLabel: "2. video: 17 Eylül 2025 · 3. video: 20 Eylül 2025",
      status: "published",
      game: null,
      duration: "5dk",
      description: "Shorts serisinin ikinci ve üçüncü videosu."
    },
    {
      id: "shorts-1",
      title: "AgafliX Shorts-1",
      series: "AgafliX Shorts",
      thumbnail: "assets/shorts-1.jpg",
      youtubeUrl: "https://youtu.be/o2XRhGDaIWU?si=UJqAzRsItQj762gq",
      publishDate: "2025-09-05",
      status: "published",
      game: null,
      duration: "8dk",
      description: "Shorts serisinin ilk videosu."
    },

    // --- FİLMLER ---
    {
      id: "film-1",
      title: "Veyra Oteli: Cinayetin Peşinde",
      series: "Film",
      thumbnail: "assets/veyraoteli.jpg",
      youtubeUrl: "https://youtu.be/j45uvxiu-_c",
      publishDate: "2026-12-04",
      status: "published",
      game: null,
      duration: "8dk",
      description: "Rambo tarafından yapılan film yayında."
    },
    {
      id: "film-2",
      title: "Agalar Adada Mahsur",
      series: "Film",
      thumbnail: "assets/adadamahsur.png",
      youtubeUrl: "https://youtu.be/A7pkPjkKKDc?is=D1SYb9hDCKzIJxDV",
      publishDate: "2026-12-19",
      status: "published",
      game: null,
      duration: "5dk",
      description: "Arda tarafından yapılan agalara özel film.",
    }
],

    // --- YAPIM AŞAMASINDA ---
    

  // ----- GELİŞTİRME / YAPIM AŞAMASINDAKİ VİDEOLAR -----
  productions: [
    {
      id: "prod-derleme-8",
      title: "AgafliX Video Derlemesi 8",
      series: "Video Derlemesi",
      game: null,
      thumbnail: "assets/derleme-8.png",
      activeStageLabel: "YAYINLAMA",
      progress: 100,
      clipsCount: "45",
      specialEdits: "17",
      publishDateLabel: "Yayında",
      durationLabel: "21dk",
      description: "Sekizinci derleme bölümü kanalda yayında.",
      notes: "Video %100 seviyesinde tamamlandı.",
      stages: [
        {
          key: "planlama",
          title: "PLANLAMA",
          desc: "Bölüm konsepti ve kurgu planı oluşturuldu.",
          status: "done",
          timeLabel: "Tamamlandı",
          percent: 100
        },
        {
          key: "duyurulma",
          title: "DUYURULMA",
          desc: "Proje topluluğa duyuruldu.",
          status: "done",
          timeLabel: "Tamamlandı",
          percent: 100
        },
        {
          key: "toplama",
          title: "EDİTLERİ TOPLAMA",
          desc: "Klipler ve edit materyalleri toplandı.",
          status: "done",
          timeLabel: "Tamamlandı",
          percent: 100
        },
        {
          key: "derleme",
          title: "EDİTLERİ DERLEME",
          desc: "Editleri derleme ve kurgu süreci tamamlandı.",
          status: "done",
          timeLabel: "Tamamlandı",
          percent: 100
        },
        {
          key: "yayinlama",
          title: "YAYINLAMA",
          desc: "Youtube'a yüklendi.",
          status: "active",
          timeLabel: "Yayında",
          percent: 100
        }
      ]
    },
    {
      id: "prod-veyra-oteli",
      title: "Veyra Oteli: Cinayetin Peşinde",
      series: "Film",
      game: null,
      thumbnail: "assets/veyraoteli.jpg",
      activeStageLabel: "EDITLEME",
      progress: 100,
      clipsCount: "--",
      publishDateLabel: "Yayında",
      durationLabel: "8dk",
      description: "Agaların ilk film projesi.",
      notes: "Rambo tarafından yapılan film yayında.",
      stages: [
        {
          key: "planlama",
          title: "PLANLAMA",
          desc: "Ekip rolleri ve kayıt düzeni tamamlandı.",
          status: "done",
          timeLabel: "Tamamlandı",
          percent: 100
        },
        {
          key: "duyurulma",
          title: "DUYURULMA",
          desc: "Grupta duyuruldu.",
          status: "done",
          timeLabel: "Tamamlandı",
          percent: 100
        },
        {
          key: "editleme",
          title: "EDITLEME",
          desc: "Editleme aşaması tamamlandı.",
          status: "done",
          timeLabel: "Tamamlandı.",
          percent: 100
        },
        {
          key: "yayinlama",
          title: "YAYINLAMA",
          desc: "Video yayınlandı.",
          status: "active",
          timeLabel: "Tamamlandı.",
          percent: 100
        }
      ]
    }
  ],

  // ----- TAKVİM ETKİNLİKLERİ -----
  events: [],

  // ----- OYUNLAR -----
  games: [
    {
      name: "The Forest",
      cover: "assets/forest-cover.png",
      icon: "🌲",
      status: "tamamlandı",
      contentCount: 1,
      series: ["Oyun Özeti"],
      description: "4 kişi oynadığımız The Forest'ın özeti."
    },
    {
      name: "Buckshot Roulette",
      cover: "assets/buckshot-cover.jpg",
      icon: "🔫",
      status: "tamamlandı",
      contentCount: 1,
      series: ["Oyun Özeti"],
      description: "Arda efendi ile Buckshot Roulette oynuyoruz."
    },
    {
      name: "Minecraft (Agalar Official)",
      cover: "assets/mc-cover.jpg",
      icon: "⛏️",
      status: "tamamlandı",
      contentCount: 1,
      series: ["Oyun Özeti"],
      description: "Agalar Minecraft sunucusunun özeti."
    }
  ]
};
