# 📄 ResumeForge — Free Professional Resume Builder

> Built for **Pallavi Kumari** · Powered by [Digital Heroes](https://digitalheroesco.com)

A complete, production-ready Resume Builder web application built with **React + Vite**.

---

## ✨ Features

| Feature | Status |
|---|---|
| 7 Form Sections (Personal, Summary, Education, Experience, Skills, Projects, Certifications) | ✅ |
| Real-time resume preview | ✅ |
| PDF Download (html2canvas + jsPDF) | ✅ |
| Print Resume (browser native) | ✅ |
| 2 Professional Templates (Modern / Classic / Corporate / Minimal) | ✅ |
| Dark / Light mode | ✅ |
| Profile photo upload | ✅ |
| Auto-save to localStorage | ✅ |
| Form validation | ✅ |
| Fully responsive (mobile-friendly) | ✅ |
| "Built for Digital Heroes" button | ✅ |
| SEO meta tags | ✅ |
| Zero paid APIs | ✅ |

---

## 🚀 Quick Start (Local Development)

```bash
# 1. Clone the repository
git clone https://github.com/Pallavichoudharyy/resume-builder.git
cd resume-builder

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## 📦 Project Structure

```
resume-builder/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── Sidebar.jsx
│   │   ├── forms/
│   │   │   ├── PersonalInfo.jsx
│   │   │   ├── Summary.jsx
│   │   │   ├── Education.jsx
│   │   │   ├── Experience.jsx
│   │   │   ├── Skills.jsx
│   │   │   ├── Projects.jsx
│   │   │   └── Certifications.jsx
│   │   ├── preview/
│   │   │   ├── ResumePreview.jsx
│   │   │   ├── Template1.jsx   (Modern)
│   │   │   └── Template2.jsx   (Classic)
│   │   └── ui/
│   │       └── FormField.jsx
│   ├── context/
│   │   └── ResumeContext.jsx
│   ├── utils/
│   │   ├── validation.js
│   │   └── pdfExport.js
│   ├── styles/
│   │   ├── index.css
│   │   └── templates.css
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── vite.config.js
└── package.json
```

---
