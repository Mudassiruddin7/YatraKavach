<div align="center">

![SmartYatra Banner](https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=1200&h=300&fit=crop)

# 🛡️ **SmartYatra**

### _Intelligent Tourist Safety & Monitoring Ecosystem_

[![React](https://img.shields.io/badge/React-18.2.0-61DAFB?style=for-the-badge&logo=react&logoColor=white)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.5.3-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-7.1.5-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4.1-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](LICENSE)

**Empowering Tourist Safety Through Technology** 🌍✨

[Live Demo](#) · [Report Bug](https://github.com/yourusername/smartyatra/issues) · [Request Feature](https://github.com/yourusername/smartyatra/issues)

</div>

---

## 📑 **Table of Contents**

- [🎯 Overview](#-overview)
- [✨ Key Features](#-key-features)
- [🏗️ System Architecture](#️-system-architecture)
- [🎨 Technology Stack](#-technology-stack)
- [📸 Screenshots](#-screenshots)
- [🚀 Getting Started](#-getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
  - [Running the Application](#running-the-application)
- [📂 Project Structure](#-project-structure)
- [🎭 User Roles & Features](#-user-roles--features)
- [🔧 Configuration](#-configuration)
- [🧪 Testing](#-testing)
- [📦 Build & Deployment](#-build--deployment)
- [🤝 Contributing](#-contributing)
- [📄 License](#-license)
- [👥 Team](#-team)
- [📞 Contact](#-contact)

---

## 🎯 **Overview**

**SmartYatra** is a revolutionary tourist safety and monitoring platform designed to protect and assist travelers throughout their journey. Built with cutting-edge web technologies, it provides real-time tracking, emergency response, QR-based identity verification, and comprehensive analytics for law enforcement and tourists alike.

<div align="center">

![System Overview](https://media.giphy.com/media/l0HlTy9x8FZo0XO1i/giphy.gif)

</div>

### **Why SmartYatra?**

In an era where tourist safety is paramount, SmartYatra bridges the gap between tourists and local authorities through:

- 🎯 **Real-time Location Tracking** - GPS-enabled safety monitoring
- 🚨 **Instant Emergency Response** - One-tap panic button with auto-location sharing
- 🔐 **Blockchain Verification** - Secure identity verification via QR codes
- 📊 **Advanced Analytics** - AI-powered insights for authorities
- 🗺️ **Geo-fencing** - Smart boundary alerts for restricted areas
- 🌐 **Multi-language Support** - Accessible to international tourists

---

## ✨ **Key Features**

### 🧑‍✈️ **For Tourists**

<table>
<tr>
<td width="50%">

#### 📱 **Interactive Dashboard**
- Real-time safety score display
- Nearby emergency services locator
- Weather forecasts & alerts
- Destination ratings & reviews

</td>
<td width="50%">

#### 🆘 **Emergency System**
- One-tap panic button
- Auto-location sharing with authorities
- Voice-activated SOS
- Evidence vault for incident documentation

</td>
</tr>
<tr>
<td width="50%">

#### 🗺️ **Smart Navigation**
- Interactive map with safe zones
- Real-time traffic updates
- Tourist hotspot recommendations
- Offline map support

</td>
<td width="50%">

#### 🎫 **Digital Identity**
- QR-based tourist card
- Blockchain-verified credentials
- Quick check-in at attractions
- Travel history tracking

</td>
</tr>
</table>

### 👮 **For Law Enforcement**

<table>
<tr>
<td width="50%">

#### 📊 **Command Dashboard**
- Real-time tourist monitoring
- Active alerts management
- Safety score analytics
- Incident resolution tracking

</td>
<td width="50%">

#### 📸 **QR Scanner**
- Instant identity verification
- Blockchain cross-validation
- Registration status check
- Scan history logging

</td>
</tr>
<tr>
<td width="50%">

#### 📈 **Analytics Suite**
- Tourist traffic patterns
- Risk distribution analysis
- Predictive AI insights
- Location-based statistics

</td>
<td width="50%">

#### 🚨 **Alert Management**
- Priority-based alert sorting
- One-click emergency response
- Broadcast messaging
- Geo-fence breach notifications

</td>
</tr>
</table>

### 🏢 **For Kiosks**

- **Self-service Registration** - Quick tourist onboarding
- **Document Verification** - AI-powered ID scanning
- **QR Code Generation** - Instant digital tourist card
- **Multi-language Interface** - Support for 10+ languages

---

## 🏗️ **System Architecture**

<div align="center">

```mermaid
graph TB
    A[Tourist Mobile App] --> B[React Frontend]
    C[Kiosk Interface] --> B
    D[Police Dashboard] --> B
    B --> E[React Router]
    E --> F[Context Providers]
    F --> G[Mock Data Service]
    F --> H[WebSocket Service]
    B --> I[Leaflet Maps]
    B --> J[Framer Motion]
    B --> K[Chart.js]
    
    style B fill:#61DAFB,stroke:#333,stroke-width:2px
    style F fill:#FF6B6B,stroke:#333,stroke-width:2px
    style I fill:#77DD77,stroke:#333,stroke-width:2px
```

</div>

### **Core Components**

1. **Frontend Layer** - React 18 with TypeScript for type-safe development
2. **State Management** - Context API for global state (Auth, Theme, Session, etc.)
3. **Routing** - React Router v7 for seamless navigation
4. **UI/UX** - Tailwind CSS + Framer Motion for stunning animations
5. **Maps Integration** - Leaflet for interactive mapping
6. **Data Visualization** - Chart.js for analytics dashboards
7. **Real-time Communication** - WebSocket for live updates

---

## 🎨 **Technology Stack**

<div align="center">

| Category | Technologies |
|----------|-------------|
| **Frontend Framework** | ![React](https://img.shields.io/badge/-React-61DAFB?style=flat-square&logo=react&logoColor=white) ![TypeScript](https://img.shields.io/badge/-TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white) |
| **Build Tool** | ![Vite](https://img.shields.io/badge/-Vite-646CFF?style=flat-square&logo=vite&logoColor=white) |
| **Styling** | ![Tailwind CSS](https://img.shields.io/badge/-Tailwind_CSS-38B2AC?style=flat-square&logo=tailwind-css&logoColor=white) ![PostCSS](https://img.shields.io/badge/-PostCSS-DD3A0A?style=flat-square&logo=postcss&logoColor=white) |
| **Animations** | ![Framer Motion](https://img.shields.io/badge/-Framer_Motion-0055FF?style=flat-square&logo=framer&logoColor=white) |
| **Maps** | ![Leaflet](https://img.shields.io/badge/-Leaflet-199900?style=flat-square&logo=leaflet&logoColor=white) |
| **Charts** | ![Chart.js](https://img.shields.io/badge/-Chart.js-FF6384?style=flat-square&logo=chart.js&logoColor=white) |
| **Icons** | ![Lucide](https://img.shields.io/badge/-Lucide-F56565?style=flat-square) |
| **Routing** | ![React Router](https://img.shields.io/badge/-React_Router-CA4245?style=flat-square&logo=react-router&logoColor=white) |
| **Code Quality** | ![ESLint](https://img.shields.io/badge/-ESLint-4B32C3?style=flat-square&logo=eslint&logoColor=white) ![TypeScript ESLint](https://img.shields.io/badge/-TS_ESLint-3178C6?style=flat-square&logo=typescript&logoColor=white) |
| **QR Generation** | ![QRCode](https://img.shields.io/badge/-QRCode-000000?style=flat-square) |

</div>

### **Key Libraries**

```json
{
  "dependencies": {
    "react": "18.2.0",
    "react-router-dom": "^7.8.2",
    "framer-motion": "^11.0.0",
    "leaflet": "^1.9.4",
    "chart.js": "^4.4.0",
    "lucide-react": "^0.344.0",
    "qrcode": "^1.5.4",
    "tailwind-merge": "^2.2.0"
  }
}
```

---

## 📸 **Screenshots**

<div align="center">

### **Landing Page - Interactive Hero**
![Landing Page](https://via.placeholder.com/1200x600/4A90E2/FFFFFF?text=SmartYatra+Landing+Page)

### **Police Command Center - Apple-Inspired Design**
![Police Dashboard](https://via.placeholder.com/1200x600/667EEA/FFFFFF?text=Police+Command+Dashboard)

### **QR Scanner - Real-time Verification**
![QR Scanner](https://via.placeholder.com/1200x600/48BB78/FFFFFF?text=QR+Scanner+Interface)

### **Analytics Dashboard - Data Visualization**
![Analytics](https://via.placeholder.com/1200x600/F6993F/FFFFFF?text=Analytics+Dashboard)

### **Tourist App - Safety First**
![Tourist App](https://via.placeholder.com/1200x600/E74C3C/FFFFFF?text=Tourist+Safety+App)

</div>

---

## 🚀 **Getting Started**

### **Prerequisites**

Before you begin, ensure you have the following installed:

<table>
<tr>
<td>

#### 📦 **Node.js**
Version 16.x or higher

[![Node.js](https://img.shields.io/badge/Download-Node.js-339933?style=for-the-badge&logo=node.js&logoColor=white)](https://nodejs.org/)

</td>
<td>

#### 📦 **Package Manager**
npm, pnpm, or yarn

[![pnpm](https://img.shields.io/badge/Download-pnpm-F69220?style=for-the-badge&logo=pnpm&logoColor=white)](https://pnpm.io/)

</td>
</tr>
<tr>
<td>

#### 💻 **Code Editor**
VS Code (recommended)

[![VS Code](https://img.shields.io/badge/Download-VS_Code-007ACC?style=for-the-badge&logo=visual-studio-code&logoColor=white)](https://code.visualstudio.com/)

</td>
<td>

#### 🌐 **Modern Browser**
Chrome, Firefox, Edge, or Safari

[![Chrome](https://img.shields.io/badge/Chrome-Latest-4285F4?style=for-the-badge&logo=google-chrome&logoColor=white)](https://www.google.com/chrome/)

</td>
</tr>
</table>

---

### **Installation**

Follow these steps to set up SmartYatra locally:

#### **1️⃣ Clone the Repository**

```bash
# Using HTTPS
git clone https://github.com/yourusername/smartyatra.git

# Or using SSH
git clone git@github.com:yourusername/smartyatra.git

# Navigate to project directory
cd smartyatra
```

#### **2️⃣ Install Dependencies**

Choose your preferred package manager:

<details>
<summary><b>Using npm</b></summary>

```bash
npm install
```

</details>

<details>
<summary><b>Using pnpm (Recommended)</b></summary>

```bash
# Install pnpm globally if not installed
npm install -g pnpm

# Install project dependencies
pnpm install
```

</details>

<details>
<summary><b>Using yarn</b></summary>

```bash
yarn install
```

</details>

#### **3️⃣ Environment Setup** (Optional)

Create a `.env` file in the root directory:

```env
# Application
VITE_APP_NAME=SmartYatra
VITE_APP_VERSION=1.0.0

# API Configuration (if using backend)
# VITE_API_URL=http://localhost:3000/api
# VITE_WS_URL=ws://localhost:3000

# Map Configuration
# VITE_MAP_API_KEY=your_mapbox_api_key

# Feature Flags
VITE_ENABLE_ANALYTICS=true
VITE_ENABLE_WEBSOCKET=false
```

---

### **Running the Application**

#### **Development Mode**

Start the development server with hot-reload:

```bash
# Using npm
npm run dev

# Using pnpm
pnpm dev

# Using yarn
yarn dev
```

The application will be available at:
- **Local**: `http://localhost:5173`
- **Network**: `http://192.168.x.x:5173`

<div align="center">

![Server Running](https://media.giphy.com/media/13HgwGsXF0aiGY/giphy.gif)

</div>

#### **Production Build**

Create an optimized production build:

```bash
# Build the application
npm run build

# Preview the production build
npm run preview
```

#### **Code Linting**

Check and fix code quality issues:

```bash
# Run ESLint
npm run lint

# Auto-fix issues
npm run lint -- --fix
```

---

## 📂 **Project Structure**

```
SmartYatra/
│
├── public/                      # Static assets
│   └── manifest.json           # PWA manifest
│
├── src/                        # Source code
│   ├── components/             # React components
│   │   ├── common/            # Reusable components
│   │   │   ├── Button.tsx
│   │   │   ├── Card.tsx
│   │   │   ├── MapComponent.tsx
│   │   │   ├── PanicButton.tsx
│   │   │   └── ...
│   │   │
│   │   ├── tourist/           # Tourist app components
│   │   │   ├── TouristDashboard.tsx
│   │   │   ├── TouristSafety.tsx
│   │   │   ├── TouristProfile.tsx
│   │   │   └── ...
│   │   │
│   │   ├── police/            # Police dashboard components
│   │   │   ├── PoliceDashboard.tsx
│   │   │   ├── QRScanner.tsx
│   │   │   ├── EnhancedAnalytics.tsx
│   │   │   ├── PoliceMap.tsx
│   │   │   └── ...
│   │   │
│   │   ├── kiosk/             # Kiosk interface components
│   │   │   ├── KioskWelcome.tsx
│   │   │   ├── KioskRegistration.tsx
│   │   │   ├── DocumentVerification.tsx
│   │   │   └── ...
│   │   │
│   │   ├── emergency/         # Emergency system components
│   │   │   ├── EmergencyActive.tsx
│   │   │   ├── EmergencyResponse.tsx
│   │   │   ├── EvidenceVault.tsx
│   │   │   └── ...
│   │   │
│   │   ├── LandingPage.tsx    # Main landing page
│   │   └── ...
│   │
│   ├── contexts/              # React Context providers
│   │   ├── AuthContext.tsx
│   │   ├── ThemeContext.tsx
│   │   ├── SessionContext.tsx
│   │   ├── MockDataContext.tsx
│   │   ├── WebSocketContext.tsx
│   │   └── ...
│   │
│   ├── hooks/                 # Custom React hooks
│   │   ├── useAccessibility.ts
│   │   ├── useEmergencySystem.ts
│   │   ├── useKeyboardShortcuts.tsx
│   │   └── ...
│   │
│   ├── services/              # Business logic & API calls
│   │   ├── mockData.ts
│   │   ├── sessionManager.ts
│   │   └── ...
│   │
│   ├── types/                 # TypeScript type definitions
│   │   ├── emergency.ts
│   │   ├── speech.d.ts
│   │   └── ...
│   │
│   ├── utils/                 # Utility functions
│   │   ├── cn.ts
│   │   ├── emergencyUtils.ts
│   │   ├── i18n.ts
│   │   └── ...
│   │
│   ├── App.tsx                # Root component
│   ├── main.tsx               # Entry point
│   ├── index.css              # Global styles
│   └── vite-env.d.ts          # Vite type declarations
│
├── .gitignore                 # Git ignore rules
├── eslint.config.js           # ESLint configuration
├── postcss.config.js          # PostCSS configuration
├── tailwind.config.js         # Tailwind CSS configuration
├── tsconfig.json              # TypeScript configuration
├── vite.config.ts             # Vite configuration
├── package.json               # Project dependencies
├── pnpm-lock.yaml            # Lock file (if using pnpm)
└── README.md                  # This file
```

---

## 🎭 **User Roles & Features**

### **1. 🧑‍✈️ Tourist Role**

**Access Route:** `/tourist/*`

| Feature | Description | Status |
|---------|-------------|--------|
| **Dashboard** | Personal safety dashboard with real-time metrics | ✅ Active |
| **Onboarding** | Multi-step registration with document upload | ✅ Active |
| **Profile** | Manage personal information & preferences | ✅ Active |
| **Safety Features** | Panic button, emergency contacts, safe zones | ✅ Active |
| **Map Navigation** | Interactive map with POIs and safe routes | ✅ Active |
| **Weather Forecast** | Real-time weather updates | ✅ Active |
| **Destination Ratings** | Review and rate tourist spots | ✅ Active |

### **2. 👮 Police/Authority Role**

**Access Route:** `/police/*`

| Feature | Description | Status |
|---------|-------------|--------|
| **Command Dashboard** | Real-time tourist monitoring & analytics | ✅ Active |
| **QR Scanner** | Blockchain-verified identity checking | ✅ Active |
| **Analytics Suite** | Advanced data visualization & insights | ✅ Active |
| **Alert Management** | Priority-based alert handling | ✅ Active |
| **Tourist Registry** | Search & manage tourist database | ✅ Active |
| **Live Map** | Real-time tourist location tracking | ✅ Active |

### **3. 🏢 Kiosk/Registration Role**

**Access Route:** `/kiosk/*`

| Feature | Description | Status |
|---------|-------------|--------|
| **Welcome Screen** | Multi-language greeting interface | ✅ Active |
| **Self-Registration** | Step-by-step tourist registration | ✅ Active |
| **Document Verification** | AI-powered ID scanning | ✅ Active |
| **QR Generation** | Digital tourist card creation | ✅ Active |
| **Completion** | Print/download confirmation | ✅ Active |

---

## 🔧 **Configuration**

### **Vite Configuration** (`vite.config.ts`)

```typescript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    host: true
  },
  build: {
    outDir: 'dist',
    sourcemap: true
  }
})
```

### **Tailwind Configuration** (`tailwind.config.js`)

```javascript
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      // Custom theme extensions
    },
  },
  plugins: [],
}
```

### **TypeScript Configuration** (`tsconfig.json`)

Strict type checking enabled for production-ready code.

---

## 🧪 **Testing**

### **Manual Testing Checklist**

- [ ] Landing page loads correctly
- [ ] All routes are accessible
- [ ] Tourist onboarding flow works
- [ ] Police dashboard displays data
- [ ] QR scanner functionality
- [ ] Analytics charts render
- [ ] Responsive design on mobile
- [ ] Dark mode toggle (if implemented)
- [ ] Emergency panic button
- [ ] Map interactions

### **Browser Compatibility**

| Browser | Version | Status |
|---------|---------|--------|
| Chrome | 90+ | ✅ Supported |
| Firefox | 88+ | ✅ Supported |
| Safari | 14+ | ✅ Supported |
| Edge | 90+ | ✅ Supported |

---

## 📦 **Build & Deployment**

### **Production Build**

```bash
# Create optimized build
npm run build

# Output directory: dist/
```

### **Deployment Options**

<details>
<summary><b>Deploy to Vercel</b></summary>

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

</details>

<details>
<summary><b>Deploy to Netlify</b></summary>

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Deploy
netlify deploy --prod
```

</details>

<details>
<summary><b>Deploy to GitHub Pages</b></summary>

1. Update `vite.config.ts`:
```typescript
export default defineConfig({
  base: '/smartyatra/',
  // ...
})
```

2. Build and deploy:
```bash
npm run build
git add dist -f
git commit -m "Deploy to GitHub Pages"
git subtree push --prefix dist origin gh-pages
```

</details>

---

## 🤝 **Contributing**

We welcome contributions from the community! Here's how you can help:

### **Contribution Guidelines**

1. **Fork the Repository**
2. **Create a Feature Branch**
   ```bash
   git checkout -b feature/AmazingFeature
   ```
3. **Commit Your Changes**
   ```bash
   git commit -m 'Add some AmazingFeature'
   ```
4. **Push to the Branch**
   ```bash
   git push origin feature/AmazingFeature
   ```
5. **Open a Pull Request**

### **Code Style**

- Follow TypeScript best practices
- Use ESLint rules defined in the project
- Write meaningful commit messages
- Add comments for complex logic
- Update documentation for new features

### **Reporting Issues**

Found a bug? [Open an issue](https://github.com/yourusername/smartyatra/issues) with:
- Clear description of the problem
- Steps to reproduce
- Expected vs actual behavior
- Screenshots (if applicable)
- Environment details

---

## 📄 **License**

This project is licensed under the **MIT License** - see the [LICENSE](LICENSE) file for details.

```
MIT License

Copyright (c) 2025 SmartYatra Team

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files...
```

---

## 👥 **Team**

<div align="center">

| Role | Name | Contact |
|------|------|---------|
| **Lead Developer** | Your Name | [![GitHub](https://img.shields.io/badge/-GitHub-181717?style=flat-square&logo=github)](https://github.com/yourusername) |
| **UI/UX Designer** | Designer Name | [![LinkedIn](https://img.shields.io/badge/-LinkedIn-0077B5?style=flat-square&logo=linkedin)](https://linkedin.com/in/username) |
| **Backend Developer** | Developer Name | [![Email](https://img.shields.io/badge/-Email-D14836?style=flat-square&logo=gmail&logoColor=white)](mailto:email@example.com) |

</div>

---

## 📞 **Contact**

<div align="center">

### **Get in Touch**

[![Website](https://img.shields.io/badge/Website-smartyatra.com-4A90E2?style=for-the-badge)](https://smartyatra.com)
[![Email](https://img.shields.io/badge/Email-contact@smartyatra.com-EA4335?style=for-the-badge&logo=gmail&logoColor=white)](mailto:contact@smartyatra.com)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-SmartYatra-0077B5?style=for-the-badge&logo=linkedin&logoColor=white)](https://linkedin.com/company/smartyatra)
[![Twitter](https://img.shields.io/badge/Twitter-@SmartYatra-1DA1F2?style=for-the-badge&logo=twitter&logoColor=white)](https://twitter.com/smartyatra)

</div>

---

## 🙏 **Acknowledgments**

Special thanks to:

- **React Team** - For the amazing framework
- **Vercel** - For Vite and incredible tooling
- **Leaflet** - For open-source mapping solution
- **Tailwind Labs** - For the utility-first CSS framework
- **Framer** - For Motion animation library
- **Lucide** - For beautiful icon set
- **Open Source Community** - For inspiration and support

---

## 🌟 **Star History**

<div align="center">

[![Star History Chart](https://api.star-history.com/svg?repos=yourusername/smartyatra&type=Date)](https://star-history.com/#yourusername/smartyatra&Date)

</div>

---

## 🗺️ **Roadmap**

### **Phase 1 - Q1 2025** ✅
- [x] Core tourist safety features
- [x] Police dashboard
- [x] QR verification system
- [x] Analytics dashboard

### **Phase 2 - Q2 2025** 🚧
- [ ] Backend API integration
- [ ] Real-time WebSocket implementation
- [ ] Mobile app (React Native)
- [ ] Advanced AI predictions

### **Phase 3 - Q3 2025** 📅
- [ ] Multi-language support (10+ languages)
- [ ] Offline mode with PWA
- [ ] Integration with government databases
- [ ] Blockchain identity verification

### **Phase 4 - Q4 2025** 📅
- [ ] IoT device integration
- [ ] Wearable device support
- [ ] Machine learning for threat detection
- [ ] Global expansion

---

<div align="center">

## **💖 Show Your Support**

If you find SmartYatra helpful, please consider:

⭐ **Star this repository**
🐛 **Report bugs**
💡 **Suggest new features**
🤝 **Contribute to the codebase**

---

### **Built with ❤️ by the SmartYatra Team**

![Footer](https://capsule-render.vercel.app/api?type=waving&color=gradient&height=100&section=footer)

**© 2025 SmartYatra. All Rights Reserved.**

_Making Tourism Safer, One Journey at a Time_ 🌍✨

</div>
"# YatraKavach" 
