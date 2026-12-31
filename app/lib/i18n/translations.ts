export type Locale = 'en' | 'tr';

export type TranslationShape = {
  nav: {
    home: string;
    about: string;
    projects: string;
    skills: string;
    experience: string;
    contact: string;
    downloadCV: string;
  };
  hero: {
    spineLabel: string;
    eyebrow: string;
    firstName: string;
    lastName: string;
    description: string;
    viewWork: string;
    downloadCV: string;
    scrollExplore: string;
    themeToLight: string;
    themeToDark: string;
    languageSwitch: string;
  };
  stats: { value: string; label: string }[];
  about: {
    eyebrow: string;
    heading: string;
    paragraphs: string[];
    focusTitle: string;
    focusAreas: string[];
    quote: string;
    quoteAttribution: string;
  };
  projects: {
    eyebrow: string;
    headingLine1: string;
    headingLine2: string;
    description: string;
    viewProject: string;
    prev: string;
    next: string;
    items: Record<string, { category: string; description: string }>;
  };
  skills: {
    eyebrow: string;
    heading: string;
    groups: {
      languages: string;
      web: string;
      ai: string;
      tools: string;
    };
  };
  experience: {
    eyebrow: string;
    heading: string;
    items: { role: string; org: string; period: string; description: string }[];
  };
  education: {
    eyebrow: string;
    heading: string;
    degree: {
      period: string;
      title: string;
      description: string;
      tags: string[];
    };
    additionalTitle: string;
    additional: { title: string; org: string; period: string; description: string }[];
  };
  certifications: {
    eyebrow: string;
    heading: string;
    items: { title: string; org: string; date: string }[];
  };
  contact: {
    eyebrow: string;
    headingLine1: string;
    headingLine2: string;
    description: string;
    sayHello: string;
    links: { email: string; linkedin: string; github: string };
  };
  footer: {
    tagline: string;
    quickLinks: string;
    connect: string;
    rights: string;
    italicTagline: string;
  };
};

const en: TranslationShape = {
  nav: {
    home: 'Home',
    about: 'About',
    projects: 'Projects',
    skills: 'Skills',
    experience: 'Experience',
    contact: 'Contact',
    downloadCV: 'Download CV',
  },
  hero: {
    spineLabel: 'Selin Yılmaz — Portfolio',
    eyebrow: 'Software Developer',
    firstName: 'Selin',
    lastName: 'Yılmaz',
    description:
      'Computer Engineer building modern web applications and AI-powered solutions with a focus on practical problem solving and clean user experiences.',
    viewWork: 'View My Work',
    downloadCV: 'Download CV',
    scrollExplore: 'Scroll to explore',
    themeToLight: 'Switch to light mode',
    themeToDark: 'Switch to dark mode',
    languageSwitch: 'Switch language',
  },
  stats: [
    { value: '10+', label: 'Projects' },
    { value: 'CE', label: 'Computer Engineer' },
    { value: 'Web · AI · Games', label: 'Focus Areas' },
    { value: 'Always', label: 'Learning, Always Building' },
  ],
  about: {
    eyebrow: 'About Me',
    heading: 'Building With Curiosity, Solving With Code',
    paragraphs: [
      "I'm a Computer Engineering student focused on software development, modern web technologies, and artificial intelligence.",
      'I enjoy turning ideas into practical products — from AI-powered platforms and data-driven applications to interactive game systems.',
      'Outside of coding, I enjoy learning new things, traveling, and exploring different cultures.',
    ],
    focusTitle: 'Technical Focus',
    focusAreas: ['Web Development', 'Artificial Intelligence', 'Data & Backend', 'Technical Problem Solving'],
    quote: 'A little progress every day adds up to big results.',
    quoteAttribution: '— Selin Yılmaz',
  },
  projects: {
    eyebrow: 'Featured Work',
    headingLine1: 'Projects',
    headingLine2: 'That Matter',
    description:
      'A collection of projects that reflect my curiosity, technical skills and passion for solving real problems.',
    viewProject: 'View Project',
    prev: 'Previous project',
    next: 'Next project',
    items: {
      virexa: {
        category: 'AI-Powered News Platform',
        description:
          'A modern news platform with AI summaries, real-time information and a clean, minimal interface.',
      },
      aventra: {
        category: 'AI Travel Companion',
        description:
          'An AI-powered travel guide and companion — combining AI travel assistance, maps, digital tour guides and a personal travel memory notebook.',
      },
      'market-price-comparison': {
        category: 'Web Application',
        description: 'Compare market prices across different platforms with a fast and user-friendly interface.',
      },
      'playable-ad-generator': {
        category: 'Game Development Tool',
        description: 'Automation tool for generating playable ads in casual puzzle games.',
      },
      'unity-auto-playbot': {
        category: 'QA Automation Tool',
        description:
          'An automated bot built in Unity that plays through generated playable-ad builds to catch issues early, developed during my internship at Unico.',
      },
      'plates-and-bites': {
        category: 'Mobile Game Development',
        description:
          'A colorful restaurant management and cooking game where players prepare dishes, unlock recipes, complete missions, upgrade their restaurant and progress through challenging levels.',
      },
      'bus-bloom': {
        category: 'Mobile Puzzle Game',
        description:
          'A colorful bus sorting and logic puzzle game where players organize buses by color and clear stops to progress through increasingly challenging levels.',
      },
      'cargo-jam': {
        category: 'Mobile Puzzle Game',
        description:
          'A colorful harbor puzzle where players send containers to the ship of the same color before the dock jams. Live on iOS and Android.',
      },
      'letter-bandit': {
        category: 'Mobile Word Puzzle',
        description:
          'A cozy word puzzle where a cheeky raccoon steals a letter from one word and slips it into another. Every theft must leave a real word behind.',
      },
      'cropaganda': {
        category: 'Mobile Puzzle Game',
        description:
          'A comedy puzzle where players crop innocent photos to fit outrageous newspaper headlines, then see what actually happened.',
      },
      'moonbrew': {
        category: 'Mobile Puzzle Game',
        description:
          'A moonlit potion-sorting puzzle where players pour colored liquids between bottles, plan around special bottles and restore an old wizard tower.',
      },
    },
  },
  skills: {
    eyebrow: 'Skills',
    heading: 'Tools & Technologies',
    groups: {
      languages: 'Languages',
      web: 'Web, Mobile & Game Dev',
      ai: 'AI & Data',
      tools: 'Tools & Infrastructure',
    },
  },
  experience: {
    eyebrow: 'Experience',
    heading: "Where I've Worked",
    items: [
      {
        role: 'Software & Hardware Engineering Intern',
        org: 'Unico Studio LLC',
        period: '2026 — Present',
        description:
          'Working across software and infrastructure projects, including Unity-based playable advertising systems, AI-assisted development workflows, Linux environments, and self-hosted infrastructure.',
      },
      {
        role: 'Unity Developer',
        org: 'Independent Projects',
        period: '2022 — 2023',
        description: 'Created interactive playable ads and game prototypes using Unity and C#.',
      },
    ],
  },
  education: {
    eyebrow: 'Education',
    heading: 'Academic Background',
    degree: {
      period: '2020 — Present',
      title: 'B.Sc. Computer Engineering',
      description: 'Kahramanmaraş Sütçü İmam University — Faculty of Engineering and Architecture, Turkey.',
      tags: ['Web Development', 'AI / ML', 'Software Engineering'],
    },
    additionalTitle: 'Additional Education & Training',
    additional: [
      {
        title: 'Child Development',
        org: 'Istanbul University – AUZEF (Open and Distance Education Faculty)',
        period: 'Graduated Dec 2022',
        description: '2-year degree · GPA 3.41 / 4.00',
      },
      {
        title: "We'R HERE — Voorbereiding IT Programme",
        org: 'Netherlands',
        period: 'Completed Jul 2025',
        description: 'Python, SQL Databases, Networking, Azure Fundamentals, Capstone Project',
      },
    ],
  },
  certifications: {
    eyebrow: 'Certifications',
    heading: 'Credentials',
    items: [
      { title: 'Project Management Fundamentals', org: 'BTK Akademi / ICT Authority', date: 'Nov 2023' },
      { title: 'Communication & Network Management', org: 'BTK Akademi / ICT Authority', date: 'Mar 2024' },
      { title: 'Team Building and Management', org: 'BTK Akademi / ICT Authority', date: 'Mar 2024' },
      { title: 'Public Speaking & Effective Presentation', org: 'BTK Akademi / ICT Authority', date: 'Mar 2024' },
      {
        title: 'AI4ResilientYouth Program',
        org: 'Kodluyoruz · Australian Aid / Australian Embassy Ankara',
        date: '51 hours',
      },
    ],
  },
  contact: {
    eyebrow: 'Get In Touch',
    headingLine1: "Let's Build",
    headingLine2: 'Something Great',
    description: "I'm open to software development opportunities, interesting technical projects, and collaborations.",
    sayHello: 'Say Hello',
    links: { email: 'Email', linkedin: 'LinkedIn', github: 'GitHub' },
  },
  footer: {
    tagline: 'Software developer focused on web, AI, and practical problem solving.',
    quickLinks: 'Quick Links',
    connect: 'Connect',
    rights: 'All rights reserved.',
    italicTagline: 'Turning ideas into meaningful solutions.',
  },
};

const tr: TranslationShape = {
  nav: {
    home: 'Anasayfa',
    about: 'Hakkımda',
    projects: 'Projeler',
    skills: 'Yetenekler',
    experience: 'Deneyim',
    contact: 'İletişim',
    downloadCV: 'Özgeçmiş İndir',
  },
  hero: {
    spineLabel: 'Selin Yılmaz — Portföy',
    eyebrow: 'Yazılım Geliştirici',
    firstName: 'Selin',
    lastName: 'Yılmaz',
    description:
      'Bilgisayar Mühendisiyim; pratik problem çözmeye ve sade kullanıcı deneyimlerine odaklanarak modern web uygulamaları ve yapay zekâ destekli çözümler geliştiriyorum.',
    viewWork: 'Çalışmalarımı Gör',
    downloadCV: 'Özgeçmiş İndir',
    scrollExplore: 'Kaydırarak keşfet',
    themeToLight: 'Aydınlık moda geç',
    themeToDark: 'Karanlık moda geç',
    languageSwitch: 'Dili değiştir',
  },
  stats: [
    { value: '10+', label: 'Proje' },
    { value: 'BM', label: 'Bilgisayar Mühendisi' },
    { value: 'Web · AI · Oyun', label: 'Odak Alanları' },
    { value: 'Daima', label: 'Sürekli Öğreniyor, Sürekli Üretiyor' },
  ],
  about: {
    eyebrow: 'Hakkımda',
    heading: 'Merakla İnşa Ediyor, Kodla Çözüyorum',
    paragraphs: [
      'Yazılım geliştirme, modern web teknolojileri ve yapay zekâ üzerine odaklanan bir Bilgisayar Mühendisliği öğrencisiyim.',
      'Fikirleri somut ürünlere dönüştürmekten keyif alıyorum — yapay zekâ destekli platformlardan veri odaklı uygulamalara, etkileşimli oyun sistemlerine kadar.',
      'Kodlamanın dışında yeni şeyler öğrenmeyi, seyahat etmeyi ve farklı kültürleri keşfetmeyi seviyorum.',
    ],
    focusTitle: 'Teknik Odak',
    focusAreas: ['Web Geliştirme', 'Yapay Zekâ', 'Veri & Backend', 'Teknik Problem Çözme'],
    quote: 'Her gün atılan küçük adımlar, zamanla büyük sonuçlara dönüşür.',
    quoteAttribution: '— Selin Yılmaz',
  },
  projects: {
    eyebrow: 'Öne Çıkan Çalışmalar',
    headingLine1: 'Değer Katan',
    headingLine2: 'Projeler',
    description:
      'Merakımı, teknik becerilerimi ve gerçek problemleri çözme tutkumu yansıtan proje seçkim.',
    viewProject: 'Projeyi Görüntüle',
    prev: 'Önceki proje',
    next: 'Sonraki proje',
    items: {
      virexa: {
        category: 'Yapay Zekâ Destekli Haber Platformu',
        description:
          'Yapay zekâ özetleri, gerçek zamanlı bilgi akışı ve sade bir arayüze sahip modern bir haber platformu.',
      },
      aventra: {
        category: 'Yapay Zekâ Destekli Seyahat Asistanı',
        description:
          'Yapay zekâ destekli seyahat asistanlığını, haritaları, dijital tur rehberlerini ve kişisel seyahat anı defterini bir araya getiren bir uygulama.',
      },
      'market-price-comparison': {
        category: 'Web Uygulaması',
        description: 'Farklı platformlardaki market fiyatlarını hızlı ve kullanıcı dostu bir arayüzle karşılaştırın.',
      },
      'playable-ad-generator': {
        category: 'Oyun Geliştirme Aracı',
        description: 'Casual bulmaca oyunları için oynanabilir reklam üretimini otomatikleştiren bir araç.',
      },
      'unity-auto-playbot': {
        category: 'QA Otomasyon Aracı',
        description:
          'Unico’daki stajım sırasında geliştirdiğim, oluşturulan oynanabilir reklam build’lerini baştan sona oynayarak sorunları erken yakalayan otomatik bir Unity botu.',
      },
      'plates-and-bites': {
        category: 'Mobil Oyun Geliştirme',
        description:
          'Oyuncuların yemek hazırladığı, tarif açtığı, görevleri tamamladığı, restoranını geliştirdiği ve zorlu seviyelerde ilerlediği renkli bir restoran yönetimi ve yemek pişirme oyunu.',
      },
      'bus-bloom': {
        category: 'Mobil Bulmaca Oyunu',
        description:
          'Oyuncuların otobüsleri renklerine göre sıraladığı ve durakları temizleyerek giderek zorlaşan seviyelerde ilerlediği renkli bir sıralama ve mantık bulmacası oyunu.',
      },
      'cargo-jam': {
        category: 'Mobil Bulmaca Oyunu',
        description:
          'Oyuncuların konteynerleri, liman tıkanmadan aynı renkteki gemiye gönderdiği renkli bir liman bulmacası. iOS ve Android\'de yayında.',
      },
      'letter-bandit': {
        category: 'Mobil Kelime Oyunu',
        description:
          'Sevimli bir rakunun bir kelimeden harf çalıp başka bir kelimeye sakladığı bir kelime bulmacası. Her hırsızlıktan sonra geride gerçek bir kelime kalmalı.',
      },
      'cropaganda': {
        category: 'Mobil Bulmaca Oyunu',
        description:
          'Oyuncuların masum fotoğrafları abartılı gazete manşetlerine uyacak şekilde kırptığı, sonra aslında ne olduğunu gördüğü komik bir bulmaca oyunu.',
      },
      'moonbrew': {
        category: 'Mobil Bulmaca Oyunu',
        description:
          'Oyuncuların renkli iksirleri şişeden şişeye dökerek ayırdığı, özel şişelere göre plan yaptığı ve eski bir büyücü kulesini onardığı ay ışığında geçen bir bulmaca oyunu.',
      },
    },
  },
  skills: {
    eyebrow: 'Yetenekler',
    heading: 'Araçlar ve Teknolojiler',
    groups: {
      languages: 'Diller',
      web: 'Web, Mobil ve Oyun Geliştirme',
      ai: 'Yapay Zekâ ve Veri',
      tools: 'Araçlar ve Altyapı',
    },
  },
  experience: {
    eyebrow: 'Deneyim',
    heading: 'Nerede Çalıştım',
    items: [
      {
        role: 'Yazılım & Donanım Mühendisliği Stajyeri',
        org: 'Unico Studio LLC',
        period: '2026 — Devam Ediyor',
        description:
          'Unity tabanlı oynanabilir reklam sistemleri, yapay zekâ destekli geliştirme iş akışları, Linux ortamları ve kendi barındırdığımız altyapı dahil olmak üzere yazılım ve altyapı projelerinde çalışıyorum.',
      },
      {
        role: 'Unity Geliştiricisi',
        org: 'Bağımsız Projeler',
        period: '2022 — 2023',
        description: 'Unity ve C# kullanarak etkileşimli oynanabilir reklamlar ve oyun prototipleri geliştirdim.',
      },
    ],
  },
  education: {
    eyebrow: 'Eğitim',
    heading: 'Akademik Geçmiş',
    degree: {
      period: '2020 — Devam Ediyor',
      title: 'Bilgisayar Mühendisliği Lisans',
      description: 'Kahramanmaraş Sütçü İmam Üniversitesi — Mühendislik ve Mimarlık Fakültesi, Türkiye.',
      tags: ['Web Geliştirme', 'Yapay Zekâ / ML', 'Yazılım Mühendisliği'],
    },
    additionalTitle: 'Ek Eğitim ve Sertifikalar',
    additional: [
      {
        title: 'Çocuk Gelişimi',
        org: 'İstanbul Üniversitesi – AUZEF (Açık ve Uzaktan Eğitim Fakültesi)',
        period: 'Aralık 2022 mezunu',
        description: '2 yıllık ön lisans · Not Ortalaması 3.41 / 4.00',
      },
      {
        title: "We'R HERE — Voorbereiding IT Programı",
        org: 'Hollanda',
        period: 'Temmuz 2025’te tamamlandı',
        description: 'Python, SQL Veritabanları, Ağ Yönetimi, Azure Temelleri, Bitirme Projesi',
      },
    ],
  },
  certifications: {
    eyebrow: 'Sertifikalar',
    heading: 'Yetkinlik Belgeleri',
    items: [
      { title: 'Proje Yönetimi Temelleri', org: 'BTK Akademi / ICT Authority', date: 'Kas 2023' },
      { title: 'İletişim ve Ağ Yönetimi', org: 'BTK Akademi / ICT Authority', date: 'Mar 2024' },
      { title: 'Takım Kurma ve Yönetimi', org: 'BTK Akademi / ICT Authority', date: 'Mar 2024' },
      { title: 'Topluluk Önünde Konuşma ve Etkili Sunum', org: 'BTK Akademi / ICT Authority', date: 'Mar 2024' },
      {
        title: 'AI4ResilientYouth Programı',
        org: 'Kodluyoruz · Avustralya Yardım Kuruluşu / Avustralya Ankara Büyükelçiliği',
        date: '51 saat',
      },
    ],
  },
  contact: {
    eyebrow: 'İletişime Geç',
    headingLine1: 'Birlikte Harika',
    headingLine2: 'Bir Şey İnşa Edelim',
    description: 'Yazılım geliştirme fırsatlarına, ilginç teknik projelere ve iş birliklerine açığım.',
    sayHello: 'Merhaba De',
    links: { email: 'E-posta', linkedin: 'LinkedIn', github: 'GitHub' },
  },
  footer: {
    tagline: 'Web, yapay zekâ ve pratik problem çözmeye odaklanan bir yazılım geliştirici.',
    quickLinks: 'Hızlı Bağlantılar',
    connect: 'Bağlantılar',
    rights: 'Tüm hakları saklıdır.',
    italicTagline: 'Fikirleri anlamlı çözümlere dönüştürmek.',
  },
};

export const translations: Record<Locale, TranslationShape> = { en, tr };
