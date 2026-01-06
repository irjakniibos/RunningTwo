// Data statis untuk running portfolio
export const runnerData = {
  // Informasi Personal
  personal: {
    name: "Irza Yaumil Syahrar",
    tagline: "Runner | Journey Seeker",
    philosophy: "Lari bukan tentang seberapa cepat, tetapi tentang seberapa konsisten dan jujur prosesnya.",
    profileImage: "/profiletwo.jpg"
  },

  // Statistik Inti
  stats: {
    totalDistance: 1250, // dalam km
    totalSessions: 320,
    personalBest: {
      halfMarathon: "1:45:30",
      race: "10K - 48:20"
    },
    vo2Max: 52,
    bestPace: "4:30" // menit per km
  },

  // Running Journey
  journey: {
    title: "Perjalanan Lari Saya",
    story: [
      {
        phase: "Awal Mulai",
        year: "2021",
        description: "Dimulai dari lari 2 km yang terasa berat. Tidak pernah terpikirkan bisa berlari lebih jauh."
      },
      {
        phase: "Jatuh & Bangun",
        year: "2022",
        description: "Mengalami cedera, belajar tentang recovery, dan memahami bahwa istirahat adalah bagian dari latihan."
      },
      {
        phase: "Transformasi Mindset",
        year: "2023-2024",
        description: "Lari bukan lagi tentang target waktu, tetapi tentang konsistensi, kesehatan mental, dan keseimbangan hidup."
      }
    ]
  },

  // Data Visual (untuk grafik sederhana)
  visualData: {
    monthlyMileage: [
      { month: "Jan", distance: 80 },
      { month: "Feb", distance: 95 },
      { month: "Mar", distance: 110 },
      { month: "Apr", distance: 120 },
      { month: "May", distance: 105 },
      { month: "Jun", distance: 130 },
      { month: "Jul", distance: 125 },
      { month: "Aug", distance: 115 },
      { month: "Sep", distance: 140 },
      { month: "Oct", distance: 135 },
      { month: "Nov", distance: 145 },
      { month: "Dec", distance: 150 }
    ],
    paceProgress: [
      { period: "Q1 2023", pace: 5.5 },
      { period: "Q2 2023", pace: 5.2 },
      { period: "Q3 2023", pace: 5.0 },
      { period: "Q4 2023", pace: 4.8 },
      { period: "Q1 2024", pace: 4.5 }
    ]
  },

  // Kontak & Social Media
  contact: {
    strava: "https://www.strava.com/athletes/yourprofile",
    instagram: "https://instagram.com/yourhandle",
    email: "your.email@example.com"
  },

  // Gallery
  gallery: {
    images: [
      {
        url: "/gallery/run1.jpg",
        caption: "Morning Run - Sunrise"
      },
      {
        url: "/gallery/run2.jpg",
        caption: "Trail Running Adventure"
      },
      {
        url: "/gallery/run3.jpg",
        caption: "Half Marathon Finish"
      },
      {
        url: "/gallery/run4.jpg",
        caption: "Training Session"
      },
      {
        url: "/gallery/run5.jpg",
        caption: "Running Community"
      },
      {
        url: "/gallery/run6.jpg",
        caption: "Race Day Preparation"
      },
      {
        url: "/gallery/run7.jpg",
        caption: "Post-Run Recovery"
      },
      {
        url: "/gallery/run8.jpg",
        caption: "Mountain Trail"
      },
      {
        url: "/gallery/run9.jpg",
        caption: "Personal Best Achievement"
      }
    ]
  }
};
