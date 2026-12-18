// ============================================================
//  AgafliX Portal — Agalar 2026 Wrapped Verisi
// ============================================================

const AGAFLIX_WRAPPED_2026 = {
  stats: [
    { label: 'Yayınlanan Video', value: 9, accent: '#FFD426', sub: '5 Derleme · 3 Oyun Özeti · 1 Film' },
    { label: 'Yeni Senaryo Serisi', value: 2, accent: '#38bdf8', sub: 'Agalar: Demir Taht & Agalar Vadisi' },
    { label: 'Dağıtılan Ödül', value: 26, accent: '#a855f7', sub: '22 Kişisel · 4 İçerik Ödülü' },
    { label: 'Tek Çatı Topluluk', value: 5, accent: '#22c55e', sub: '4 Ocak’tan beri kesintisiz' }
  ],

  slides: [
    {
      id: 'intro',
      badge: 'AGAFLİX × AGALAR 2026',
      theme: 'theme-gold',
      title: 'Agalar 2026 Wrapped',
      subtitle: 'Bir yıl, tek ekip, sayısız efsane.',
      body: '4 Ocak’ta tek bir çatı altında buluştuğumuz o günden mezuniyet kepine, yurt koridorlarından gece yarısı Minecraft sunucularına kadar 2026’nın her anını senin için derledik. Hazırsan, bu yılın hikayesini baştan sarıyoruz!',
      heroLogos: [
        'assets/wrapped/agalar-2026-wrapped-logo.png'
      ],
      highlights: [
        '9 AgafliX Videosu',
        '2 Yeni Senaryo Evreni',
        '26 Büyük Ödül',
        'Unutulmaz Anılar'
      ]
    },
    {
      id: 'videos',
      badge: 'PRODÜKSİYON RAPORU',
      theme: 'theme-amber',
      title: 'Bu Sene 9 AgafliX Videosu Yayınlandı',
      subtitle: 'Kamerayı açtık, kurgu masasına oturduk, ortaya 9 dev yapım çıktı.',
      body: '2026 boyunca tam 5 Video Derlemesi, 3 Oyun Özeti ve Agalar tarihinin ilk filmi olan Veyra Oteli: Cinayetin Peşinde izleyicilerle buluştu.',
      counters: [
        { num: 5, label: 'Derleme' },
        { num: 3, label: 'Oyun Özeti' },
        { num: 1, label: 'Film' }
      ],
      gallery: [
        { src: 'assets/wrapped/derleme3kapak.png', caption: 'Video Derlemesi 3' },
        { src: 'assets/wrapped/derleme5kapak.png', caption: 'Video Derlemesi 5' },
        { src: 'assets/wrapped/AgafliX Sarı Video Derlemesi 6 Kapak.png', caption: 'Sarı Derleme 6' },
        { src: 'assets/wrapped/videoderlemesi7kapak.png', caption: 'Video Derlemesi 7' },
        { src: 'assets/wrapped/videoderlemesi8kapak.png', caption: 'Video Derlemesi 8' },
        { src: 'assets/wrapped/mcözetkapak.png', caption: 'Minecraft Özeti' },
        { src: 'assets/wrapped/forestvideokapak.png', caption: 'The Forest Özeti' },
        { src: 'assets/wrapped/buckshotoyunözetikapak.png', caption: 'Buckshot Roulette' },
        { src: 'assets/wrapped/VeyraOteliCinayetinPeşinde.jpg', caption: 'Veyra Oteli (Film)' }
      ]
    },
    {
      id: 'scripts',
      badge: 'YAZAR KÖŞESİ',
      theme: 'theme-crimson',
      title: 'Yeni Senaryolar Doğdu',
      subtitle: 'Agalar: Demir Taht & Agalar Vadisi',
      body: 'Bu yıl sadece kamera karşısında değil, kalemlerin ucunda da fırtına esti. Taht kavgalarıyla örülü Agalar: Demir Taht ve yeraltı dünyasının karanlık hikayesi Agalar Vadisi ile Agalar evreni bambaşka bir boyuta taşındı.',
      gallery: [
        { src: 'assets/wrapped/demirtaht.jpg', caption: 'Agalar: Demir Taht' },
        { src: 'assets/wrapped/agalarvadisi.jpg', caption: 'Agalar Vadisi' }
      ]
    },
    {
      id: 'community',
      badge: '4 OCAK 2026',
      theme: 'theme-emerald',
      title: 'Topluluk Kuruldu: Bütün Gruplar Tek Yerde',
      subtitle: 'Dağınıklık bitti, Agalar İmparatorluğu tek çatı altında toplandı.',
      body: '4 Ocak’ta tarihi imza atıldı: Kurallar konuldu, Satranç grubu hamlelere başladı, Tarih & Felsefe grubunda derin tartışmalar döndü, “Dinliyoruz ama yargılamıyoruz” ile içimizi döktük. Eskiden Zurna olan efsane grup ise artık AgafliX Ekip grubuydu!',
      gallery: [
        { src: 'assets/wrapped/agalargruplogo.jpg', caption: 'Agalar Topluluğu' },
        { src: 'assets/wrapped/satrançgrup.jpg', caption: 'Satranç Grubu' },
        { src: 'assets/wrapped/tarihfelsefegrup.jpg', caption: 'Tarih & Felsefe' },
        { src: 'assets/wrapped/dinliyoruzyargılamıyoruzgruppp.jpg', caption: 'Dinliyoruz Ama Yargılamıyoruz' }
      ]
    },
    {
      id: 'rebrand',
      badge: '20 OCAK · YENİ ÇAĞ',
      theme: 'theme-sky',
      title: 'AgafliX Yenilendi & YouTube’a Çıktı',
      subtitle: '20 Ocak’ta bir efsane YouTube’da izleyicisiyle buluştu.',
      body: 'Logomuzdan kurgu dilimize kadar baştan aşağı yenilenmiş tarzımızla sahneye çıktık. 20 Ocak’ta resmi YouTube kanalımızın açılmasıyla birlikte artık her edit, her anı dünyaya açıldı.',
      gallery: [
        { src: 'assets/wrapped/agaflixyenilendi.png', caption: 'Yeni Tarz AgafliX' },
        { src: 'assets/wrapped/yatıkagaflix.png', caption: 'AgafliX Geniş Logo' },
        { src: 'assets/wrapped/agaflixlogoincekenar.png', caption: 'İnce Kenar Amblem' },
        { src: 'assets/wrapped/büyükX.png', caption: 'Büyük X' }
      ]
    },
    {
      id: 'school',
      badge: 'LİSE SON PERDE',
      theme: 'theme-orange',
      title: '12. Sınıfın İkinci Dönemi & Okul Gündemi',
      subtitle: 'Müdüre sallamalar, sınavlara isyanlar ve unutulmaz sınıf anıları...',
      body: 'Son dönemin stresini yine mizahla erittik. Yeni müdür ve okul idaresi gündemden hiç düşmedi; her sınav çıkışında gruba düşen sallamalarla beraber 12. sınıfın en güzel hatıralarını biriktirdik.',
      gallery: [
        { src: 'assets/wrapped/12sınıfyılları (1).jpg', caption: '12. Sınıf Anıları' },
        { src: 'assets/wrapped/12sınıfyılları (2).jpg', caption: 'Sınıf Hatırası' },
        { src: 'assets/wrapped/12sınıfyılları (3).jpg', caption: 'Son Dönem' },
        { src: 'assets/wrapped/12sınıfyılları (4).jpg', caption: 'Ekip Okulda' },
        { src: 'assets/wrapped/yeni okul idaresi sınavlar (1).png', caption: 'İdare & Sınav Gündemi' },
        { src: 'assets/wrapped/yeni okul idaresi sınavlar (2).png', caption: 'Sınavlara Sallamalar' }
      ]
    },
    {
      id: 'ai',
      badge: 'TEKNOLOJİ DEVRİMİ',
      theme: 'theme-violet',
      title: 'AI Hayatımıza Girdi & Meta AI Mahsülleri',
      subtitle: 'Öyle bir girdi ki o gün bugündür yanımızdan ayrılmıyor.',
      body: 'Yapay zeka bir anda grubun baş köşesine oturdu. Özellikle Meta AI ilk çıktığında suyunu çıkardık; gerçekten ama gerçekten fazla kullandık ve ortaya birbirinden absürt mahsüller çıktı.',
      gallery: [
        { src: 'assets/wrapped/aihayatımızagirdi (1).png', caption: 'AI Çağı Başladı' },
        { src: 'assets/wrapped/aihayatımızagirdi (2).png', caption: 'Prompt Mühendisliği' },
        { src: 'assets/wrapped/meta ai mahsülleri (1).jpg', caption: 'Meta AI Mahsülü 1' },
        { src: 'assets/wrapped/meta ai mahsülleri (2).jpg', caption: 'Meta AI Mahsülü 2' },
        { src: 'assets/wrapped/meta ai mahsülleri (3).jpg', caption: 'Meta AI Mahsülü 3' },
        { src: 'assets/wrapped/aihayatımızagirdi (3).png', caption: 'AI Eserleri' }
      ]
    },
    {
      id: 'trips',
      badge: 'YOLLAR & KAMP',
      theme: 'theme-teal',
      title: 'Kumcağız Kampı & Üniversite Gezileri',
      subtitle: 'Kamp ateşinin yanında 60 Seconds, şehir şehir üniversite turları.',
      body: 'Kumcağız kampında çadırların arasında hayatta kalma planları yapıp beraber 60 Seconds oynadık. Ardından yollara düşüp birçok üniversiteyi karış karış gezdik; geleceğin provasını birlikte yaptık.',
      gallery: [
        { src: 'assets/wrapped/kumcağız kampı (1).jpg', caption: 'Kumcağız Kampı' },
        { src: 'assets/wrapped/kumcağız kampı (2).jpg', caption: '60 Seconds Gecesi' },
        { src: 'assets/wrapped/kumcağız kampı (3).jpg', caption: 'Kamp Hatırası' },
        { src: 'assets/wrapped/üniversitegezileri (1).jpg', caption: 'Üniversite Gezisi' },
        { src: 'assets/wrapped/üniversitegezileri (2).jpg', caption: 'Kampüs Turu' },
        { src: 'assets/wrapped/üniversitegezileri (3).jpg', caption: 'Yol Anıları' }
      ]
    },
    {
      id: 'grad-uni',
      badge: 'BİR DEVRİN SONU & YENİ BAŞLANGIÇ',
      theme: 'theme-rose',
      title: 'Mezuniyet ve Üniversite Hayatı',
      subtitle: 'Yıllardır yaşadığımız okulda son gün... ve yurtlara sövmeye başlangıç.',
      body: 'Mezuniyet günü, yıllarca koridorlarını aşındırdığımız okula veda ettiğimiz andı. Sonrasında üniversite hayatı başladı: Kimimiz hemen içine atıldı, kimimiz alışmakta zorlandı; ama yurtlara ve üniye sövmekte hepimiz birleştik!',
      gallery: [
        { src: 'assets/wrapped/mezuniyet (1).jpg', caption: 'Mezuniyet Günü' },
        { src: 'assets/wrapped/mezuniyet (2).jpg', caption: 'Son Gün Hatırası' },
        { src: 'assets/wrapped/mezuniyet (3).jpg', caption: 'Veda Pozu' },
        { src: 'assets/wrapped/üniversitehayatı (1).jpg', caption: 'Üniversite Başladı' },
        { src: 'assets/wrapped/üniversitehayatı (2).jpg', caption: 'Yurt Günlükleri' },
        { src: 'assets/wrapped/üniversitehayatı (3).jpg', caption: 'Yeni Hayat' }
      ]
    },
    {
      id: 'special-videos',
      badge: 'VİTRİN & ANİMASYONLAR',
      theme: 'theme-gold',
      title: 'Doomsday, GTA 6 ve Böcek Videoları',
      subtitle: 'AgafliX videolarını süsleyen ikonik açılışlar ve efsane klipler.',
      body: 'Sadece derlemeler değil; Doomsday logo animasyonundan GTA 6 kapak şovuna, efsaneleşen böcek videosuna kadar her kare edit masasının zirvesiydi. Videolara tıklayıp sesi açabilirsin!',
      videos: [
        { src: 'assets/wrapped/AgalarDoomsdayLogoAnimasyonu.mp4', poster: 'assets/wrapped/doomsday.jpg', title: 'Agalar Doomsday Animasyonu' },
        { src: 'assets/wrapped/gta6kapakanimasyonu.mp4', poster: 'assets/wrapped/gta 6.png', title: 'GTA 6 Kapak Animasyonu' },
        { src: 'assets/wrapped/böcekvideosu.mp4', poster: '', title: 'Efsane Böcek Videosu' }
      ]
    },
    {
      id: 'election-ist',
      badge: 'SİYASET & İSTANBUL',
      theme: 'theme-indigo',
      title: 'Yönetici Seçimi & İstanbul Buluşması',
      subtitle: 'Kıran kırana seçimin galibi Arda; İstanbul’da dev zirve!',
      body: 'Topluluk tarihinin en kapışmalı yönetici seçimi yaşandı, günün sonunda sandıktan Arda zaferle çıktı! İstanbul gezisinde ise Rambo, Mert ve Hıfz bir araya gelip şehrin altını üstüne getirdi.',
      gallery: [
        { src: 'assets/wrapped/seçim.png', caption: 'Büyük Yönetici Seçimi' },
        { src: 'assets/wrapped/seçim2.png', caption: 'Seçim Sonucu: Arda' },
        { src: 'assets/wrapped/istanbulgezisi (1).jpg', caption: 'İstanbul Buluşması' },
        { src: 'assets/wrapped/istanbulgezisi (2).jpg', caption: 'Rambo, Mert & Hıfz' },
        { src: 'assets/wrapped/istanbulgezisi (3).jpg', caption: 'İstanbul Hatırası' }
      ]
    },
    {
      id: 'minecraft',
      badge: 'YILIN OYUNU',
      theme: 'theme-emerald',
      title: 'Bu Yıl En Çok Oynadığımız Oyun: Minecraft',
      subtitle: 'Açıkçası beraber pek oyun oynayamadık ama bloklardan hiç vazgeçmedik.',
      body: 'Yoğunluktan, sınavlardan ve yeni şehirlerden dolayı eskisi kadar sık toplanamasak da konu oyun olduğunda adresimiz yine belliydi: Minecraft sunucuları her zaman evimiz kaldı.',
      gallery: [
        { src: 'assets/wrapped/ençokoynadığımızoyun.jpg', caption: 'Yılın Oyunu: Minecraft' },
        { src: 'assets/wrapped/minecraft.png', caption: 'Blokların Efendileri' },
        { src: 'assets/wrapped/mcözetkapak.png', caption: 'Minecraft Özeti' }
      ]
    },
    {
      id: 'awards-people',
      badge: 'AGALAR 2026 ÖDÜLLERİ',
      theme: 'theme-gold',
      title: '2026’nın Efsaneleri Ödüllerini Alıyor',
      subtitle: 'Yıl boyunca gruba damga vuran isimler ve unutulmaz ünvanları.',
      awards: [
        { title: 'Yılın En Çalışkanı', winner: 'Abdurrahman Sancar (John Rambo)', img: 'assets/wrapped/AbdurrahmanSancar.png', desc: 'YKS’de 1156. oldu, AgafliX’e video yaptı, film üretti; bu ödülü sonuna kadar hak etti.' },
        { title: 'Yılın En İsyankarı', winner: 'Ahmet Musa Ericek (Muse)', img: 'assets/wrapped/AhmetMusaEricek.png', desc: 'Her yasaya karşı çıktı, tepki olarak gruptan ayrıldı, hiçbir zorlamayı kaale almadı.' },
        { title: 'Yılın En Sessizi', winner: 'Mustafa Yaser Öz', img: 'assets/wrapped/MustafaYaserÖz.png', desc: '2-3 ayda bir mesaj yazarak gizemini korudu, bu ödülü tartışmasız kazandı.' },
        { title: 'Yılın En Zorbası', winner: 'Arda Akgüneş', img: 'assets/wrapped/ArdaAkgüneş.png', desc: 'Zorbalamadığı adam kalmadı; bundan en çok Ensar nasiplendi.' },
        { title: 'Yılın En Marjinali', winner: 'Muhammed Ensar Yılmaz (Hıfz)', img: 'assets/wrapped/MuhammedEnsarYılmaz.png', desc: 'Her konuya ters ve marjinal baktı, farklı işlerin aranan ismi oldu.' },
        { title: 'Yılın En Sosyali', winner: 'Rıdvan Yağcı (Duktur)', img: 'assets/wrapped/RıdvanYağcı.png', desc: 'Üniversiteye anında adapte oldu, bir de üstüne 101 taktikleri dağıttı.' },
        { title: 'Yılın En Üşengeci', winner: 'Muhammed Ensar Yılmaz (Hıfz)', img: 'assets/wrapped/MuhammedEnsarYılmaz.png', desc: 'Üşengeçlikten devamsızlığını tüketti. Yattare Zıbaro!' },
        { title: 'Yılın En Gergini', winner: 'Mustafa Mert Boşnak', img: 'assets/wrapped/MustafaMertBoşnak.png', desc: 'Zaten gergindi; damarına basılınca grubu ateşe verirdi.' },
        { title: 'Yılın En Sakini', winner: 'Uğur Aydemir (Uğur Abe)', img: 'assets/wrapped/UğurAydemir.png', desc: 'Az mesaj yazdı, hiçbir kavgaya karışmadı, fırtınanın ortasında huzur kaldı.' },
        { title: 'Yılın En Lideri', winner: 'Mustafa Mert Boşnak', img: 'assets/wrapped/MustafaMertBoşnak.png', desc: 'Etkinlikler, videolar, planlar... Grubu bir arada tutan yegâne güç oldu.' },
        { title: 'Yılın En Azgını', winner: 'Abdurrahman Sancar (John Rambo)', img: 'assets/wrapped/AbdurrahmanSancar.png', desc: 'Zurna lafı duysa koşup gelirdi; yıl boyu zurna dürüm aşkıyla yandı.' },
        { title: 'Yılın En Mutlusu', winner: 'Rıdvan Yağcı (Duktur)', img: 'assets/wrapped/RıdvanYağcı.png', desc: 'Tıp kazandı, sosyalleşti, grupta tek bir hasmı bile yok. Keyfi yerinde!' },
        { title: 'Yılın En Depresyonlusu', winner: 'Abdurrahman Sancar (John Rambo)', img: 'assets/wrapped/AbdurrahmanSancar.png', desc: 'İTÜ’de bile her gün depresyondaydı. Acil psikolog aranıyor!' },
        { title: 'Yılın En İyi Senaristi', winner: 'Abdurrahman Sancar (John Rambo)', img: 'assets/wrapped/AbdurrahmanSancar.png', desc: 'Senaryo bakımından kıt bir yılda en çok senaryoyu kaleme alan isim oldu.' },
        { title: 'Yılın En Üretkeni', winner: 'Mustafa Mert Boşnak', img: 'assets/wrapped/MustafaMertBoşnak.png', desc: 'Videolar, AgafliX sitesi derken Agalar için durmadan üretti.' },
        { title: 'Yılın En Ragebaitçisi', winner: 'Onur Ahmet Soğuksu', img: 'assets/wrapped/OnurAhmetSoğuksu.png', desc: 'AgafliX’lere attığı yorumlar ve herkesi terslemeleriyle tam bir usta.' },
        { title: 'Yılın En İyi AgafliX Editörü', winner: 'Mustafa Mert Boşnak', img: 'assets/wrapped/MustafaMertBoşnak.png', desc: 'Fragmanlardan böcek videolarına kadar kurgu masasının tartışmasız kralı.' },
        { title: 'Yılın En Oyuncusu', winner: 'Arda Akgüneş', img: 'assets/wrapped/ArdaAkgüneş.png', desc: 'En çok oyuna çağıran isimdi; Agalar pek dönmese de azmiyle kazandı.' },
        { title: 'Yılın En Aktifi', winner: 'Mustafa Mert Boşnak', img: 'assets/wrapped/MustafaMertBoşnak.png', desc: 'Tüm zamanların en aktif üyesi bu yıl da istikrarını bozmadı.' },
        { title: 'Yılın En Küfürbazı', winner: 'Arda Akgüneş', img: 'assets/wrapped/ArdaAkgüneş.png', desc: 'Her cümlesi sansürlü; grubun resmî Küfürbaz Haydo’su oldu.' },
        { title: 'Yılın En Satıcısı', winner: 'Muhammed Ensar Yılmaz (Hıfz)', img: 'assets/wrapped/MuhammedEnsarYılmaz.png', desc: 'Forest’ta sattı, MC’de sattı, oyun çağrılarına hiç dönmedi. Biz de ödülü ona sattık!' },
        { title: 'Yılın En Zorbalananı', winner: 'Muhammed Ensar Yılmaz (Hıfz)', img: 'assets/wrapped/MuhammedEnsarYılmaz.png', desc: 'Arda sağ olsun yıl boyunca ona bu kategoride rakip bırakmadı.' }
      ]
    },
    {
      id: 'awards-content',
      badge: 'İÇERİK OSCARLARI',
      theme: 'theme-sky',
      title: '2026’nın En İyi Yapımları',
      subtitle: 'Ekran başında ve satır aralarında zirveye oturan eserler.',
      contentAwards: [
        {
          category: 'YILIN EN İYİ SENARYOSU',
          name: 'Agalar: Demir Taht',
          img: 'assets/wrapped/demirtaht.jpg',
          desc: 'Taht kavgaları, politik entrikaları ve soluksuz 7 bölümüyle 2026’nın en iyi senaryo serisi seçildi.'
        },
        {
          category: 'YILIN EN İYİ İÇERİĞİ',
          name: 'Video Derlemesi 7',
          img: 'assets/wrapped/videoderlemesi7kapak.png',
          desc: 'Sevmeyen tek bir kişi bile çıkmadı; özellikle Rambo’nun videoları derlemeye bambaşka bir renk kattı.'
        },
        {
          category: 'YILIN EN İYİ SENARYO BÖLÜMÜ',
          name: 'Agalar Vadisi — Kalp Değişmezse',
          img: 'assets/wrapped/agalarvadisi.jpg',
          desc: '8.5 / 10 puanla 2026’nın en yüksek skorunu alan senaryo bölümü olarak zirveye yerleşti.'
        },
        {
          category: 'YILIN EN İYİ FİLMİ',
          name: 'Veyra Oteli: Cinayetin Peşinde',
          img: 'assets/wrapped/VeyraOteliCinayetinPeşinde.jpg',
          desc: 'Bu yıl çıkan ilk ve tek uzun metraj AgafliX filmi olarak ödülü göğüsledi.'
        }
      ]
    },
    {
      id: 'finale',
      badge: '2026 WRAPPED ÖZETİ',
      theme: 'theme-gold',
      title: 'Kim Kaç Ödül Aldı? — Büyük Karne',
      subtitle: '2026 yılının toplam ödül tablosu ve Agalar özeti.',
      body: '9 video, 2 yeni senaryo serisi, 1 topluluk devrimi, mezuniyet ve üniversite başlangıcıyla dolu bir yılı geride bıraktık. İşte herkesin 2026 ödül karnesi:',
      leaderboard: [
        {
          name: 'Mustafa Mert Boşnak',
          img: 'assets/wrapped/MustafaMertBoşnak.png',
          count: 5,
          awards: ['En Lider', 'En Üretken', 'En İyi AgafliX Editörü', 'En Aktif', 'En Gergin']
        },
        {
          name: 'Abdurrahman Sancar (John Rambo)',
          img: 'assets/wrapped/AbdurrahmanSancar.png',
          count: 4,
          awards: ['En Çalışkan', 'En İyi Senarist', 'En Depresyonlu', 'En Azgın']
        },
        {
          name: 'Muhammed Ensar Yılmaz (Hıfz)',
          img: 'assets/wrapped/MuhammedEnsarYılmaz.png',
          count: 4,
          awards: ['En Marjinal', 'En Üşengeç', 'En Satıcı', 'En Zorbalanan']
        },
        {
          name: 'Arda Akgüneş',
          img: 'assets/wrapped/ArdaAkgüneş.png',
          count: 3,
          awards: ['En Zorba', 'En Oyuncu', 'En Küfürbaz']
        },
        {
          name: 'Rıdvan Yağcı (Duktur)',
          img: 'assets/wrapped/RıdvanYağcı.png',
          count: 2,
          awards: ['En Sosyal', 'En Mutlu']
        },
        {
          name: 'Ahmet Musa Ericek (Muse)',
          img: 'assets/wrapped/AhmetMusaEricek.png',
          count: 1,
          awards: ['En İsyankar']
        },
        {
          name: 'Mustafa Yaser Öz',
          img: 'assets/wrapped/MustafaYaserÖz.png',
          count: 1,
          awards: ['En Sessiz']
        },
        {
          name: 'Uğur Aydemir (Uğur Abe)',
          img: 'assets/wrapped/UğurAydemir.png',
          count: 1,
          awards: ['En Sakin']
        },
        {
          name: 'Onur Ahmet Soğuksu',
          img: 'assets/wrapped/OnurAhmetSoğuksu.png',
          count: 1,
          awards: ['En Ragebaitçi']
        }
      ]
    }
  ]
};
