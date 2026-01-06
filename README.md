# 🏃‍♂️ Running Portfolio Website

Personal running portfolio website yang dibangun dengan **React + Vite**. Website ini menampilkan perjalanan, statistik inti, dan identitas sebagai seorang pelari.

![Running Portfolio](https://img.shields.io/badge/React-18.2.0-blue)
![Vite](https://img.shields.io/badge/Vite-5.0-purple)
![Status](https://img.shields.io/badge/Status-Active-success)

---

## 📌 Tentang Project

Website portfolio personal yang fokus pada:
- **Perjalanan (Journey)** sebagai pelari
- **Data dan statistik** lari yang autentik
- **Identitas personal** dan filosofi tentang lari
- **Visual minimalis** dengan desain dark theme

> "Lari bukan tentang seberapa cepat, tetapi tentang seberapa konsisten dan jujur prosesnya."

---

## 🎯 Fitur Utama

### 1. Hero Section
- Nama & identitas singkat
- Filosofi personal tentang lari
- Desain minimalis dengan animasi smooth

### 2. Core Statistics
- Total jarak tempuh
- Total sesi lari
- Personal Best (Half Marathon & Race)
- VO₂ Max & Best Pace

### 3. Running Journey
- Timeline perjalanan lari
- Cerita di setiap fase
- Visual timeline dengan marker

### 4. Visual Support
- Grafik mileage bulanan (Bar Chart)
- Tren progres pace (Line Chart)
- Integrasi link Strava

### 5. Contact Section
- Link ke Strava
- Link ke Instagram
- Email contact
- Footer dengan quotes

---

## 🛠️ Tech Stack

- **React 18.2** - UI Library
- **Vite 5.0** - Build Tool & Dev Server
- **CSS3** - Styling (CSS Variables, Flexbox, Grid)
- **SVG** - Icons & Charts

---

## 📦 Struktur Project

```
running-portfolio/
├── public/
├── src/
│   ├── components/
│   │   ├── HeroSection.jsx
│   │   ├── HeroSection.css
│   │   ├── CoreStats.jsx
│   │   ├── CoreStats.css
│   │   ├── RunningJourney.jsx
│   │   ├── RunningJourney.css
│   │   ├── VisualSupport.jsx
│   │   ├── VisualSupport.css
│   │   ├── ContactSection.jsx
│   │   └── ContactSection.css
│   ├── data/
│   │   └── runnerData.js
│   ├── App.jsx
│   ├── App.css
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 atau lebih baru)
- npm atau yarn

### Installation

1. **Clone repository atau buka folder project**
```bash
cd RunningTwo
```

2. **Install dependencies**
```bash
npm install
```

3. **Jalankan development server**
```bash
npm run dev
```

4. **Buka browser**
```
http://localhost:5173
```

### Build untuk Production

```bash
npm run build
```

Preview production build:
```bash
npm run preview
```

---

## ⚙️ Kustomisasi Data

Edit file `src/data/runnerData.js` untuk mengubah konten personal:

```javascript
export const runnerData = {
  personal: {
    name: "Your Name",              // Nama Anda
    tagline: "Runner | Journey",    // Tagline
    philosophy: "Your philosophy"   // Filosofi lari
  },
  
  stats: {
    totalDistance: 1250,            // Total KM
    totalSessions: 320,             // Total sesi
    personalBest: {
      halfMarathon: "1:45:30",      // HM time
      race: "10K - 48:20"           // Race time
    },
    vo2Max: 52,                     // VO2 Max
    bestPace: "4:30"                // Best pace
  },
  
  // ... dan seterusnya
};
```

---

## 🎨 Kustomisasi Tema

Edit file `src/index.css` untuk mengubah color scheme:

```css
:root {
  --bg-primary: #0a0a0a;       /* Background utama */
  --bg-secondary: #141414;     /* Background section */
  --bg-card: #1a1a1a;         /* Background card */
  --text-primary: #e5e5e5;    /* Text utama */
  --text-secondary: #a0a0a0;  /* Text sekunder */
  --accent: #ff6b35;          /* Warna aksen */
  --accent-subtle: #ff8c5a;   /* Aksen subtle */
}
```

---

## 📱 Responsive Design

Website ini fully responsive dan dioptimasi untuk:
- 📱 Mobile (< 768px)
- 💻 Tablet (768px - 1024px)
- 🖥️ Desktop (> 1024px)

---

## 🎯 Use Cases

Website ini cocok untuk:
- ✅ Portfolio personal runner
- ✅ Media pendukung proposal brand/sponsor
- ✅ Dokumentasi perjalanan lari
- ✅ Personal branding di komunitas lari
- ✅ Archive jangka panjang

---

## 📈 Roadmap (Opsional)

Fitur yang bisa dikembangkan di masa depan:
- [ ] Dark/Light theme toggle
- [ ] Animasi scroll yang lebih interaktif
- [ ] Blog section (jika diperlukan)
- [ ] Integration dengan Strava API (realtime data)
- [ ] Gallery foto aktivitas lari
- [ ] Achievement badges

---

## 🤝 Kontribusi

Ini adalah personal portfolio project. Jika Anda ingin menggunakan template ini:
1. Fork repository
2. Ubah data di `runnerData.js`
3. Customize sesuai kebutuhan
4. Deploy!

---

## 📄 License

MIT License - Gunakan dengan bebas untuk portfolio personal Anda.

---

## 📞 Contact

- **Strava**: [Link Strava Anda]
- **Instagram**: [@yourhandle]
- **Email**: your.email@example.com

---

## 💡 Tips Deployment

### Deploy ke Netlify
```bash
npm run build
# Drag & drop folder 'dist' ke Netlify
```

### Deploy ke Vercel
```bash
npm run build
# Connect GitHub repo ke Vercel
```

### Deploy ke GitHub Pages
```bash
npm run build
# Upload folder 'dist' ke gh-pages branch
```

---

**Built with ❤️, consistency, and a lot of kilometers.**

*"The only bad run is the one that didn't happen."*
