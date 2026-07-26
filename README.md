# ⚡ Ketan Bhandwal — High-Performance 3D Web Portfolio

[![Vue 3](https://img.shields.io/badge/Vue.js-3.5-4FC08D?style=for-the-badge&logo=vuedotjs&logoColor=white)](https://vuejs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Three.js](https://img.shields.io/badge/Three.js-r181-000000?style=for-the-badge&logo=three.js&logoColor=white)](https://threejs.org/)
[![Vite](https://img.shields.io/badge/Vite-7.1-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![GSAP](https://img.shields.io/badge/GSAP-3.13-88CE02?style=for-the-badge&logo=greensock&logoColor=white)](https://greensock.com/)
[![License](https://img.shields.io/badge/License-MIT-blue?style=for-the-badge)](./license.md)

An interactive, 60 FPS spatial 3D web experience built with **Vue 3 Composition API**, **TypeScript**, **Three.js**, custom **GLSL Shaders**, and **GSAP**. Designed and engineered by **Ketan Bhandwal** (Full Stack Developer, AI Enthusiast, & Founder of **Valtrix Studio**).

---

## 🎯 Executive Overview

This application bridges spatial 3D graphics with standard DOM elements by rendering projected WebGL HUD elements into modern Web components. Engineered for production performance, high frame rates (60 FPS target), seamless smooth-scrolling, bilingual localization, and full **Generative Engine Optimization (GEO)** for AI-powered search engines (ChatGPT, Gemini, Perplexity, Claude).

### Key Architectural Highlights

* **Spatial WebGL Canvas**: Real-time 3D viewport powered by Three.js with custom GLSL fragment/vertex shaders compiled via `vite-plugin-glsl`.
* **3D-to-2D Spatial Projection**: Custom `<ProjectedElement />` pipeline converting 3D coordinates into relative 2D HTML/CSS overlays in real time.
* **Responsive Animation Engine**: GSAP `MatchMedia` timelines reacting seamlessly across desktop, landscape, and mobile viewports.
* **Bilingual Localization Engine**: Native reactive i18n support supporting dual-language content switching (`en` and `de`).
* **AI & GEO Optimization**: Embedded JSON-LD `@graph` entity representations (`Person`, `Organization`, `FAQPage`, `WebSite`) optimizing discoverability in modern LLM search engines.
* **Hardware-Accelerated Audio**: Interactive spatial audio powered by Howler.js with user-toggleable sound states.

---

## 🔄 Application & User Flow

The application follows a synchronized 3D-to-DOM rendering pipeline structured into 6 core states:

1. **Preloader & WebGL Scene Initialization (`App.vue` & `src/three/`)**:
   - Initializes the 3D viewport, compiling custom GLSL shaders (`electric.ts`) and camera controllers while running an SVG preloader reveal sequence.
2. **Hero Section (`Hero.vue`)**:
   - Renders primary typography (**Ketan Bhandwal**) alongside the dynamic job title banner (*Full Stack Developer*), navigation header, and sound toggles.
3. **Spatial About & 3D HUD Section (`About.vue`)**:
   - World-space vectors (`Vector3`) map dynamically to screen space 2D HTML overlays via `<ProjectedElement />`:
     - **Details Box**: Name (**Ketan**) and location (**Delhi, India**).
     - **Description Box**: Bio (*Full Stack Developer, AI Enthusiast, Founder of Valtrix Studio, passionate about building scalable products, hackathons, innovation...*).
     - **Skills Box**: Responsive tag pill layout displaying all 42 skills with staggered entrance animations.
4. **Selected Projects Section (`Projects.vue` & `PreviewCard.vue`)**:
   - Modular project grid dynamically loading case studies from `src/content/projects/` with live demos, source links, and tech tags.
5. **Contact Section (`Contact.vue` & `Social.vue`)**:
   - Call-to-action (*"Let's work together!"*) featuring direct link integrations for Email (`ketanbhandwal@hotmail.com`), GitHub, LinkedIn, X, and Instagram.
6. **Footer (`Footer.vue`)**:
   - Smooth scroll-to-top functionality with a clean copyright notice (`© 2026 Ketan Bhandwal`).

---

## 🛠️ Technology Stack

| Layer | Technology | Description |
| :--- | :--- | :--- |
| **Framework & Core** | `Vue 3.5` (`<script setup>`) | Reactive component tree, composables, custom router |
| **Language** | `TypeScript 5.9` | Strict type safety, interface contracts, module checking |
| **3D & Graphics** | `Three.js r181` + `GLSL` | WebGL canvas rendering, camera projections, custom shaders |
| **Animation & Motion** | `GSAP 3.13` + `Lenis` | Timeline sequencing, scroll hijacking, smooth inertia scroll |
| **Audio Pipeline** | `Howler.js 2.2` | Spatial audio effects, ambient audio toggles |
| **Styling Architecture**| `SCSS` / SASS Modules | Modular design system, media query mixins, spatial tokens |
| **Build Engine** | `Vite 7.1` | Instant HMR, tree-shaking, code splitting, asset pipeline |
| **SEO & GEO Schema** | `JSON-LD` (`schema.org`) | Entity graph structured data for LLM & search engine indexing |

---

## 📁 Repository Structure

```
portfolio-2025/
├── public/                     # Static assets, WebManifest, robots.txt, sitemap.xml
│   ├── fonts/                  # Preloaded WOFF2 fonts
│   ├── meta/                   # Favicons, OG images, site.webmanifest
│   ├── robots.txt              # Crawl rules & AI/LLM bot permissions
│   └── sitemap.xml             # Multilingual XML sitemap
├── src/
│   ├── animations/             # GSAP timeline transitions and layout setups
│   ├── assets/styles/          # Core design tokens, SCSS mixins, resets
│   ├── components/             # Reusable atomic UI components (Buttons, Links, Tags)
│   ├── composables/            # Vue composables (useRouter, useScroll, usePreloader)
│   ├── content/                # Content definitions, project metadata, social links
│   ├── features/
│   │   ├── home/               # Home screen components (Hero, About, Projects, Contact)
│   │   └── projects/           # Project case study templates and preview cards
│   ├── i18n/                   # Multi-namespace translation JSONs and helpers
│   ├── three/                  # WebGL scene setup, camera controllers, GLSL shaders
│   ├── types/                  # TypeScript interface contracts & type definitions
│   └── utils/                  # Breakpoint sizes, feature flags, math utilities
├── index.html                  # HTML entry point with rich JSON-LD graph & preloads
├── package.json                # Project dependencies and script runner configurations
├── tsconfig.json               # Strict TypeScript build target setup
└── vite.config.ts              # Vite bundler configuration & GLSL plugin setup
```

---

## 🚀 Getting Started

### Prerequisites

Ensure you have the following installed on your machine:
* **Node.js**: `>= 18.0.0`
* **npm**: `>= 9.0.0`

### Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/ketannbhandwal/portfolio.git
   cd portfolio-2025
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Run local development server**:
   ```bash
   npm run dev
   ```
   Open your browser at `http://localhost:3000`.

---

## ⚙️ Build & Deployment Scripts

| Command | Action | Output / Description |
| :--- | :--- | :--- |
| `npm run dev` | Launch local dev server | Starts Vite server at `http://localhost:3000` with HMR |
| `npm run build` | Production build pipeline | Runs `vue-tsc -b` typechecking and generates optimized bundle in `dist/` |
| `npm run typecheck` | TypeScript compilation check | Validates strict TypeScript types across Vue templates and TS files |
| `npm run preview` | Local production preview | Serves built `dist/` production assets locally |

---

## 🛡️ Architecture & Optimization Patterns

### 1. Spatial Projection System (`ProjectedElement.vue`)
The 3D canvas maps vector positions (`Vector3`) from the Three.js camera space to 2D normalized device coordinates (NDC), translating world space coordinates into screen pixels dynamically:
```ts
// Calculates screen coordinates from Vector3 world space
const projectVector = (vector: Vector3, camera: Camera) => {
  const projected = vector.clone().project(camera);
  const x = (projected.x * 0.5 + 0.5) * window.innerWidth;
  const y = (-projected.y * 0.5 + 0.5) * window.innerHeight;
  return { x, y };
};
```

### 2. Generative Engine Optimization (GEO)
Integrated structured data (`@graph` format) provides AI models (ChatGPT, Gemini, Perplexity) with clear entity context:
* `Person` schema with `knowsAbout` array covering 40+ engineering capabilities.
* `Organization` schema representing **Valtrix Studio**.
* `FAQPage` schema addressing developer identity, skills, studio goals, and contact channels.

### 3. Core Web Vitals Optimization
* **LCP & CLS**: Key WOFF2 fonts preloaded in `<head>` with explicit aspect ratios to eliminate layout shift.
* **INP (Interaction to Next Paint)**: Event listeners non-blocking; GSAP timelines run outside main execution blocks using `requestAnimationFrame`.

---

## 📬 Contact & Connect

**Ketan Bhandwal**  
*Full Stack Developer | AI Enthusiast | Founder of Valtrix Studio*

* 📧 **Email**: [ketanbhandwal@hotmail.com](mailto:ketanbhandwal@hotmail.com)
* 💼 **LinkedIn**: [linkedin.com/in/ketan-bhandwal-10b8993a0](https://www.linkedin.com/in/ketan-bhandwal-10b8993a0/)
* 🐙 **GitHub**: [github.com/ketannbhandwal](https://github.com/ketannbhandwal)
* 𝕏 **Twitter / X**: [@ketanbhandwal](https://x.com/ketanbhandwal)
* 📸 **Instagram**: [@ketann.js](https://www.instagram.com/ketann.js)

---

## 📄 License

This project is licensed under the [MIT License](./license.md).
