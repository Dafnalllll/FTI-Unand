import type { Locale } from "@/data/languages";

export type TranslationMap = Record<string, Record<Exclude<Locale, "id">, string>>;

export const translationsPart1: TranslationMap = {
  Beranda: { en: "Home", ja: "ホーム" },
  Profil: { en: "Profile", ja: "プロフィール" },
  "Visi & Misi": { en: "Vision & Mission", ja: "ビジョン・ミッション" },
  Tujuan: { en: "Goals", ja: "目標" },
  Sejarah: { en: "History", ja: "沿革" },
  Struktur: { en: "Organization", ja: "組織構成" },
  SDM: { en: "People", ja: "教職員" },
  Pimpinan: { en: "Leadership", ja: "大学運営陣" },
  Dosen: { en: "Lecturers", ja: "教員" },
  "Tenaga Kependidikan": { en: "Administrative Staff", ja: "事務職員" },
  Prodi: { en: "Study Programs", ja: "学科" },
  "Teknik Komputer": { en: "Computer Engineering", ja: "コンピュータ工学" },
  "Sistem Informasi": { en: "Information Systems", ja: "情報システム" },
  Informatika: { en: "Informatics", ja: "情報学" },
  Akademik: { en: "Academics", ja: "学業" },
  Kalender: { en: "Calendar", ja: "カレンダー" },
  Program: { en: "Programs", ja: "プログラム" },
  Beasiswa: { en: "Scholarships", ja: "奨学金" },
  Magang: { en: "Internships", ja: "インターンシップ" },
  Layanan: { en: "Services", ja: "サービス" },
  Kemahasiswaan: { en: "Student Affairs", ja: "学生支援" },
  Umum: { en: "General", ja: "一般" },
  Download: { en: "Downloads", ja: "ダウンロード" },
  "Belajar Di FTI": { en: "Study at FTI", ja: "FTIで学ぶ" },
  Lainnya: { en: "More", ja: "その他" },
  Galeri: { en: "Gallery", ja: "ギャラリー" },
  Berita: { en: "News", ja: "ニュース" },
  "Pilih Bahasa / Language Selector": {
    en: "Select language",
    ja: "言語を選択",
  },
  "Pilih Bahasa / Language": { en: "Select language", ja: "言語を選択" },
  "Menu navigasi": { en: "Navigation menu", ja: "ナビゲーションメニュー" },
  "Tutup menu": { en: "Close menu", ja: "メニューを閉じる" },
  "Buka menu": { en: "Open menu", ja: "メニューを開く" },
  "Hubungi Kami": { en: "Contact Us", ja: "お問い合わせ" },
  Kontak: { en: "Contact", ja: "連絡先" },
  "Kontak Kami": { en: "Contact Us", ja: "お問い合わせ" },
  Navigasi: { en: "Navigation", ja: "ナビゲーション" },
  "Lokasi Kami": { en: "Our Location", ja: "所在地" },
  "Made by": { en: "Made by", ja: "制作" },
  "Fakultas Teknologi Informasi": {
    en: "Faculty of Information Technology",
    ja: "情報技術学部",
  },
  "Universitas Andalas": { en: "Andalas University", ja: "アンダラス大学" },
  "Membentuk Generasi Unggul": {
    en: "Shaping an Outstanding Generation",
    ja: "優れた次世代を育成",
  },
  "di Era Digital.": { en: "for the Digital Era.", ja: "デジタル時代へ。" },
  "Fakultas Teknologi Informasi hadir untuk menjawab tantangan masa depan melalui inovasi, riset teknologi mutakhir, dan ekosistem pendidikan berstandar global.":
    {
      en: "The Faculty of Information Technology addresses future challenges through innovation, cutting-edge technology research, and a globally competitive education ecosystem.",
      ja: "情報技術学部は、イノベーション、最先端技術の研究、そして世界水準の教育環境を通じて、未来の課題に取り組みます。",
    },
  "Telusuri FTI": { en: "Explore FTI", ja: "FTIを知る" },
  "Video Profil": { en: "Profile Video", ja: "紹介動画" },
  Scroll: { en: "Scroll", ja: "スクロール" },
  "Apa yang Menantimu?": { en: "What Awaits You?", ja: "あなたを待つものは？" },
  "Dari mata kuliah, karya mahasiswa, hingga peluang magang — temukan semua yang kamu butuhkan untuk sukses selama belajar di FTI.":
    {
      en: "From courses and student projects to internship opportunities—find everything you need to succeed while studying at FTI.",
      ja: "授業や学生の作品からインターンシップまで、FTIで学び成功するために必要な情報をご紹介します。",
    },
  "Belajar di FTI": { en: "Study at FTI", ja: "FTIで学ぶ" },
  "Apa yang Dipelajari": { en: "What You Will Learn", ja: "学べること" },
  "Karya Mahasiswa": { en: "Student Projects", ja: "学生の作品" },
  "Biaya Hidup & Akomodasi": {
    en: "Living Costs & Accommodation",
    ja: "生活費・住居",
  },
  "Magang & Pertukaran": {
    en: "Internships & Exchange",
    ja: "インターンシップ・交換留学",
  },
  "Apa yang dipelajari": { en: "What You Will Learn", ja: "学べること" },
  "Temukan fokus yang paling sesuai untukmu.": {
    en: "Find the focus that suits you best.",
    ja: "自分に最適な専門分野を見つけましょう。",
  },
  "Dari konsep ke penerapan": {
    en: "From Concepts to Practice",
    ja: "概念から実践へ",
  },
  "Dari kebutuhan ke solusi": {
    en: "From Needs to Solutions",
    ja: "ニーズから解決策へ",
  },
  "Dari ide menjadi teknologi": {
    en: "From Ideas to Technology",
    ja: "アイデアからテクノロジーへ",
  },
  "Kompetensi FTI": {
    en: "FTI Competencies",
    ja: "FTIで身につく能力",
  },
  "Pilih Bahasa": { en: "Select Language", ja: "言語を選択" },
  "Cari lowongan, perusahaan, atau lokasi...": {
    en: "Search jobs, companies, or locations...",
    ja: "求人、企業、勤務地を検索...",
  },
  "Cari beasiswa berdasarkan nama atau pemberi...": {
    en: "Search scholarships by name or provider...",
    ja: "奨学金名または提供元で検索...",
  },
  "Cari program magang berdasarkan nama atau mitra...": {
    en: "Search internships by name or partner...",
    ja: "インターンシップ名または提携先で検索...",
  },
  Cari: { en: "Search", ja: "検索" },
  "Halaman sebelumnya": { en: "Previous page", ja: "前のページ" },
  "Halaman berikutnya": { en: "Next page", ja: "次のページ" },
  "Memuat konten": { en: "Loading content", ja: "読み込み中" },
  "Magang dan Pertukaran Mahasiswa": {
    en: "Internships and Student Exchange",
    ja: "インターンシップ・交換留学",
  },
  "Temukan berbagai peluang pengembangan diri melalui program magang industri, pertukaran mahasiswa, dan kerja sama internasional.":
    {
      en: "Discover opportunities for personal growth through industry internships, student exchanges, and international partnerships.",
      ja: "企業インターンシップ、学生交換、国際連携を通じた成長の機会をご紹介します。",
    },
  "Pameran Tugas Akhir": { en: "Final Project Exhibition", ja: "卒業制作展" },
  "Kompetisi & Prestasi": {
    en: "Competitions & Achievements",
    ja: "コンテスト・実績",
  },
  "Program Kreativitas Mahasiswa": {
    en: "Student Creativity Program",
    ja: "学生創造性プログラム",
  },
  Prestasi: { en: "Achievements", ja: "実績" },
  "Berbagai proyek tugas akhir dan capstone project mahasiswa yang dipamerkan kepada publik.":
    {
      en: "Student final projects and capstone projects showcased to the public.",
      ja: "学生の卒業制作やキャップストーンプロジェクトを一般公開します。",
    },
  "Prestasi mahasiswa dalam kompetisi teknologi, GEMASTIK, hackathon, dan berbagai ajang nasional maupun internasional.":
    {
      en: "Student achievements in technology competitions, GEMASTIK, hackathons, and national and international events.",
      ja: "テクノロジーコンテスト、GEMASTIK、ハッカソン、国内外の大会における学生の実績です。",
    },
  "Inovasi dan penelitian mahasiswa melalui Program Kreativitas Mahasiswa yang berdampak bagi masyarakat.":
    {
      en: "Student innovation and research through the Student Creativity Program, creating a positive impact on society.",
      ja: "学生創造性プログラムを通じて、社会に貢献する学生の革新と研究を紹介します。",
    },
  "Pengembangan Startup": {
    en: "Startup Development",
    ja: "スタートアップ開発",
  },
  "Riset Komputasi Terapan": {
    en: "Applied Computing Research",
    ja: "応用コンピューティング研究",
  },
  "Klik untuk melihat detail": {
    en: "Click to view details",
    ja: "クリックして詳細を見る",
  },
  "Tidak ada data": { en: "No data available", ja: "データがありません" },
  "Kembali ke Beranda": { en: "Back to Home", ja: "ホームに戻る" },
  "Halaman tidak ditemukan": {
    en: "Page not found",
    ja: "ページが見つかりません",
  },
  "Sepertinya halaman yang Anda cari telah dipindahkan, dihapus, atau tidak pernah ada.":
    {
      en: "The page you are looking for may have been moved, deleted, or never existed.",
      ja: "お探しのページは移動または削除されたか、存在しない可能性があります。",
    },
  "Tujuan strategis Fakultas Teknologi Informasi Universitas Andalas dalam mendukung pendidikan, penelitian, pengabdian, dan kerja sama.":
    {
      en: "The strategic goals of the Faculty of Information Technology, Andalas University, in supporting education, research, community service, and collaboration.",
      ja: "アンダラス大学情報技術学部の、教育・研究・地域貢献・連携を支える戦略目標です。",
    },
  "Landasan dan arah pengembangan Fakultas Teknologi Informasi Universitas Andalas.":
    {
      en: "The foundation and direction for the development of the Faculty of Information Technology, Andalas University.",
      ja: "アンダラス大学情報技術学部の発展の基盤と方向性です。",
    },
  "Perjalanan Fakultas Teknologi Informasi dari awal berdirinya hingga menjadi pusat pendidikan teknologi informasi yang terus berkembang.":
    {
      en: "The journey of the Faculty of Information Technology from its founding to its growth as a center for information technology education.",
      ja: "情報技術学部の創設から、発展を続ける情報技術教育の拠点となるまでの歩みです。",
    },
  "Dekan dan Wakil Dekan Fakultas Teknologi Informasi Universitas Andalas yang memimpin pengembangan pendidikan, penelitian, pengabdian kepada masyarakat, serta tata kelola fakultas.":
    {
      en: "The Dean and Vice Deans of the Faculty of Information Technology, Andalas University, lead the development of education, research, community service, and faculty governance.",
      ja: "アンダラス大学情報技術学部の学部長・副学部長は、教育、研究、地域貢献、学部運営を推進しています。",
    },
  "Pusat informasi lengkap mengenai program Merdeka Belajar Kampus Merdeka (MBKM), magang bersertifikat, dan penempatan karier profesional mahasiswa.":
    {
      en: "Comprehensive information on the Merdeka Belajar Kampus Merdeka (MBKM) program, certified internships, and professional career placements for students.",
      ja: "Merdeka Belajar Kampus Merdeka（MBKM）、認定インターンシップ、学生の専門職紹介に関する総合情報です。",
    },
  "Program Magang & Karier Industri FTI": {
    en: "FTI Internship & Industry Careers",
    ja: "FTIインターンシップ・産業キャリア",
  },
  "Program & Layanan Pendidikan": {
    en: "Academic Programs & Services",
    ja: "教育プログラム・サービス",
  },
  "Pelajari program": { en: "Explore program", ja: "プログラムを見る" },
  "Karier & Pengalaman Industri": {
    en: "Careers & Industry Experience",
    ja: "キャリア・産業経験",
  },
  "Konversi hingga 20 SKS": {
    en: "Earn up to 20 course credits",
    ja: "最大20単位を認定",
  },
  "Mentorship Langsung Pakar IT": {
    en: "Mentoring from IT experts",
    ja: "IT専門家によるメンタリング",
  },
  "Peluang Penempatan Kerja": {
    en: "Job placement opportunities",
    ja: "就職紹介の機会",
  },
  "Dukungan Karir & Alumni": {
    en: "Career & alumni support",
    ja: "キャリア・卒業生支援",
  },
  "Konversi Mata Kuliah": {
    en: "Course credit conversion",
    ja: "科目単位認定",
  },
  "Tingkat Penyerapan Kerja": {
    en: "Employment rate",
    ja: "就職率",
  },
  "Mitra Industri & MSIB": {
    en: "Industry & MSIB partners",
    ja: "産業界・MSIB提携先",
  },
  Tinggi: { en: "High", ja: "高い" },
  Deadline: { en: "Deadline", ja: "締切" },
  Jadwal: { en: "Schedule", ja: "日程" },
  "Cari lowongan": { en: "Search jobs", ja: "求人を検索" },
  "Dukungan Pemerintah & BUMN": {
    en: "Government & state-owned enterprise support",
    ja: "政府・国有企業の支援",
  },
  "Solidaritas Jaringan Alumni": {
    en: "Alumni network support",
    ja: "卒業生ネットワークの支援",
  },
  "Penghargaan Talenta Prestasi": {
    en: "Award for outstanding talent",
    ja: "優秀な人材への表彰",
  },
  "Pendampingan Berkas Fakultas": {
    en: "Faculty application support",
    ja: "学部による申請サポート",
  },
  "Informasi Tempat Tinggal dan Biaya Hidup": {
    en: "Accommodation and Living Costs",
    ja: "住居・生活費の情報",
  },
  "Panduan umum mengenai kebutuhan hidup mahasiswa selama menempuh pendidikan di Kota Padang.":
    {
      en: "A general guide to student living expenses while studying in Padang.",
      ja: "パダンで学ぶ学生の生活費に関する一般ガイドです。",
    },
  "Eksplorasi Karya dan Prestasi Mahasiswa": {
    en: "Student Projects and Achievements",
    ja: "学生の作品と実績",
  },
  "Berbagai kegiatan akademik, kompetisi, dan inovasi yang menjadi wadah pengembangan kompetensi mahasiswa Fakultas Teknologi Informasi.":
    {
      en: "Academic activities, competitions, and innovations that help develop the competencies of Information Technology students.",
      ja: "情報技術学部の学生の能力を伸ばす、学術活動、コンテスト、革新的な取り組みをご紹介します。",
    },
  "Akademisi Fakultas Teknologi Informasi Universitas Andalas yang berperan dalam pengembangan ilmu pengetahuan, teknologi, dan inovasi.":
    {
      en: "Academics at the Faculty of Information Technology, Andalas University, contributing to the advancement of science, technology, and innovation.",
      ja: "アンダラス大学情報技術学部で、科学・技術・イノベーションの発展に取り組む教員です。",
    },
  "Sumber daya kependidikan yang berperan dalam penyelenggaraan layanan akademik dan administrasi di Fakultas Teknologi Informasi Universitas Andalas.":
    {
      en: "Education professionals who support academic and administrative services at the Faculty of Information Technology, Andalas University.",
      ja: "アンダラス大学情報技術学部の教育・事務サービスを支える職員です。",
    },
  "Jajaran pimpinan yang berperan dalam pengelolaan dan pengembangan Fakultas Teknologi Informasi Universitas Andalas.":
    {
      en: "The leadership team responsible for managing and developing the Faculty of Information Technology, Andalas University.",
      ja: "アンダラス大学情報技術学部の運営と発展を担うリーダーシップチームです。",
    },
  "Kepala Gugus Penjamin Mutu": {
    en: "Head of Quality Assurance Unit",
    ja: "品質保証部門長",
  },
  "Ketua Program Studi": { en: "Head of Study Program", ja: "学科長" },
  "Sekretaris Program Studi": {
    en: "Study Program Secretary",
    ja: "学科事務長",
  },
  "Ketua Gugus Kendali Mutu Program Studi": {
    en: "Study Program Quality Control Lead",
    ja: "学科品質管理責任者",
  },
  Dekan: { en: "Dean", ja: "学部長" },
  "Wakil Dekan I": { en: "Vice Dean I", ja: "副学部長（第一）" },
  "Wakil Dekan II": { en: "Vice Dean II", ja: "副学部長（第二）" },
  "Senat Fakultas": { en: "Faculty Senate", ja: "学部評議会" },
  "Kasi Administrasi & Umum": {
    en: "Administration & General Affairs Supervisor",
    ja: "総務・一般事務係長",
  },
  "Kepala Kantor": { en: "Office Manager", ja: "事務室長" },
  "Kasi Keuangan & Aset": {
    en: "Finance & Asset Supervisor",
    ja: "財務・資産係長",
  },
  "Pengadministrasi Akademik": {
    en: "Academic Administrator",
    ja: "学務事務担当",
  },
  "Pengadministrasi Kepegawaian": {
    en: "Personnel Administrator",
    ja: "人事事務担当",
  },
  "Pengelola Keuangan": { en: "Finance Officer", ja: "財務担当" },
  "Pengadministrasi Umum": {
    en: "General Administrator",
    ja: "一般事務担当",
  },
  "Pengadministrasi Persuratan": {
    en: "Correspondence Administrator",
    ja: "文書事務担当",
  },
  "Pengelola Informasi Akademik": {
    en: "Academic Information Officer",
    ja: "学務情報担当",
  },
  "Teknisi Laboratorium": {
    en: "Laboratory Technician",
    ja: "実験室技術員",
  },
  Keamanan: { en: "Security", ja: "警備" },
  "Kota Padang": { en: "Padang City", ja: "パダン市" },
  Jepang: { en: "Japan", ja: "日本" },
  Menu: { en: "Menu", ja: "メニュー" },
  "Close Menu": { en: "Close menu", ja: "メニューを閉じる" },
  Breadcrumb: { en: "Breadcrumb", ja: "パンくずリスト" },
  Selengkapnya: { en: "Learn more", ja: "詳しく見る" },
  "Lihat Detail": { en: "View details", ja: "詳細を見る" },
  Visi: { en: "Vision", ja: "ビジョン" },
  Misi: { en: "Mission", ja: "ミッション" },
  "Menjadi Fakultas Teknologi Informasi yang bermutu dan bereputasi nasional pada tahun 2028.":
    {
      en: "To become a high-quality Faculty of Information Technology with a national reputation by 2028.",
      ja: "2028年までに、高い質と国内での評価を備えた情報技術学部を目指します。",
    },
};
