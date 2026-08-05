# Chronos — Advanced Precision Age & Life Analytics

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=flat&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)

**Chronos** is a web application designed to compute precise age metrics, life milestones, biological statistics, astrological profiles, planetary age equivalents, and date duration differences. 

Engineered with modern glassmorphism aesthetics, dark/light themes, real-time live ticking counters, multi-profile tracking, and zero heavy framework overhead.

---

## ✨ Features & Capabilities

### 1. 🕒 Precision Age Calculator & Live Ticker
- **Real-Time Breakdown**: Live updating years, months, days, hours, minutes, and ticking seconds.
- **Cumulative Totals**: View your total life lived in **Total Days**, **Total Hours**, **Total Minutes**, **Total Seconds**, **Total Weeks**, and **Total Months**.
- **Exact Calendar Math**: Correctly handles leap years, variable month lengths, and timezones.

### 2. 🎂 Upcoming Birthday Countdown
- Dynamic live countdown (Days, Hours, Minutes, Seconds) to your next birthday.
- Displays the exact day of the week for your upcoming birthday and the age you will be turning.

### 3. 🔮 Astrological & Cultural Insights
- **Western Zodiac Sign**: Displays sign name, date range, element (Fire, Earth, Air, Water), and symbol.
- **Chinese Zodiac**: Computes year animal, personality traits, and ruling element (Wood, Fire, Earth, Metal, Water).
- **Generation Identifier**: Badges for Silent Gen, Baby Boomers, Gen X, Millennials, Gen Z, Gen Alpha, and Gen Beta.
- **Birthstone & Birth Flower**: Monthly lore and gemstone associations.
- **Day Born**: Discover the exact day of the week you were born on (e.g. "Born on Wednesday").

### 4. 🫀 Biological Metrics Estimator
- **Heartbeats Counter**: Estimates total heartbeats (~80 bpm).
- **Breaths Taken**: Estimates total breaths (~16/min).
- **Sleep Duration**: Calculates total years spent sleeping (~8h/day).
- **Meals Eaten**: Estimates total meals consumed (~3 meals/day).

### 5. 🪐 Cosmic Planetary Ages
- Calculates your exact age on **Mercury**, **Venus**, **Earth**, **Mars**, **Jupiter**, **Saturn**, **Uranus**, and **Neptune** based on each planet's orbital period around the Sun.
- Displays days remaining until your next planetary birthday.

### 6. 📅 Date Difference Engine
- Calculate the exact duration, total days, weeks, hours, and minutes between any two custom dates.
- Interactive date swap capability.

### 7. 👥 Saved Profiles & Local Comparison
- Save multiple profiles (Family, Friends, Celebrities, Historical Figures) persistently in `LocalStorage`.
- Compare ages side-by-side or click "Load" to analyze any profile in the main dashboard.

### 8. 🎴 Export & Sharing Options
- **Copy Summary Report**: Instant formatted text summary ready for messaging or social media.
- **Chronos Life Card**: Modal export view formatted for printing or saving as a PDF summary card.

### 9. 🎨 Modern Glassmorphism UI
- Fully responsive across mobile, tablet, and ultra-wide desktops.
- Toggle between **Sleek Dark Mode** and **Clean Light Mode**.
- Smooth micro-interactions and toast notifications.

---

## 📁 Directory Structure

```
age calculator/
├── index.html       # Primary semantic HTML5 layout and tab structure
├── styles.css       # Design tokens, glassmorphism UI, theme variables, and grid layouts
├── app.js           # Core ES6+ JavaScript age engine, planetary math, and event listeners
└── README.md        # Comprehensive documentation and cloud deployment guide
```

---

## 🚀 Installation & Local Setup

### Prerequisites
No dependencies or Node.js required! Chronos runs natively in any modern web browser (Chrome, Edge, Firefox, Safari, Brave).

### Running Locally

#### Method 1: Direct File Launch
1. Download or clone this repository.
2. Double click `index.html` or open it directly in your preferred browser.

#### Method 2: Local HTTP Server (Recommended)
Using Python or VS Code Live Server:

**Via Python 3:**
```bash
python -m http.server 8000
```
Then navigate to `http://localhost:8000` in your browser.

**Via Node.js `npx serve`:**
```bash
npx serve .
```

---

## ☁️ Cloud Deployment Instructions

Deploy Chronos globally in under 2 minutes using any of the following free cloud hosting providers:

### 1. ⚡ Vercel Deployment

#### Option A: Vercel CLI
```bash
# Install Vercel CLI globally
npm i -g vercel

# Deploy directly from workspace
vercel
```
Follow the interactive prompts (accept defaults for zero-config static site).

#### Option B: Vercel Web Dashboard
1. Push project code to GitHub / GitLab / Bitbucket.
2. Log in to [Vercel Dashboard](https://vercel.com/dashboard).
3. Click **Add New** > **Project** and import your repository.
4. Framework Preset: **Other** (Static Site).
5. Click **Deploy**.

---

### 2. 🌐 Netlify Deployment

#### Option A: Drag & Drop (Instant)
1. Go to [Netlify Drop](https://app.netlify.com/drop).
2. Drag the `age calculator` root folder into the browser window.
3. Your site will be live instantly with a `.netlify.app` URL.

#### Option B: Netlify CLI
```bash
# Install Netlify CLI
npm install netlify-cli -g

# Deploy static assets
netlify deploy --prod
```

---

### 3. 🐙 GitHub Pages Deployment

1. Push your repository to GitHub:
   ```bash
   git init
   git add .
   git commit -m "Initial release of Chronos Age Calculator"
   git branch -M main
   git remote add origin https://github.com/<your-username>/chronos-age-calculator.git
   git push -u origin main
   ```
2. Go to repository **Settings** > **Pages**.
3. Under **Build and deployment** > **Source**, select **Deploy from a branch**.
4. Set Branch to `main` and folder to `/ (root)`.
5. Click **Save**. Your site will be published at `https://<your-username>.github.io/chronos-age-calculator/`.

---

### 4. 🔶 Cloudflare Pages Deployment

1. Log in to the [Cloudflare Dashboard](https://dash.cloudflare.com/) and go to **Workers & Pages**.
2. Click **Create Application** > **Pages** > **Connect to Git**.
3. Select your repository.
4. Build configuration:
   - **Framework preset**: None
   - **Build command**: (Leave empty)
   - **Build output directory**: `/`
5. Click **Save and Deploy**.

---

## 🛠️ Browser Compatibility

| Browser | Version Supported |
|---|---|
| Google Chrome | 88+ |
| Mozilla Firefox | 85+ |
| Apple Safari | 14+ |
| Microsoft Edge | 88+ |
| Opera | 74+ |

---

## 📄 License

Distributed under the **MIT License**. See `LICENSE` for more information.
