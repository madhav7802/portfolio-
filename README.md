# Ojasvi Bhardwaj - Developer Portfolio

![Portfolio Preview](/public/contact.jpg)

A highly interactive, 3D developer portfolio built to showcase my background in software engineering, backend development, and Generative AI. The application focuses on delivering a premium, sci-fi aesthetic through modern web technologies, fluid simulations, and immersive animations.

## 🚀 Live Portfolio & Deployment

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fmadhav7802%2Fportfolio-)

- **Repository:** [github.com/madhav7802/portfolio-](https://github.com/madhav7802/portfolio-)
- **1-Click Live Preview:** Click **Deploy with Vercel** above to launch and share a live URL directly from this repo (once deployed, replace this line with your `https://<your-site>.vercel.app` link).

## ✨ Key Features
- **Interactive 3D Hero & Boarding Pass Unlock**: Features an interactive Spline 3D scene where connecting the Boarding Pass unlocks the **Achievements & Gallery** (`CircularGallery`) modal.
- **Immersive 3D Navigation**: Features an interactive `InfiniteMenu` sphere with a **Card Connect** transition animation linking to **About Me**, **Career Journey**, **LinkedIn**, **GitHub**, and **Let's Connect**.
- **Fluid WebGL & Interactive Shaders**: Integrates real-time fluid dynamics (`SplashCursor`), `FloatingLines`, `LightPillar`, `ChromaGrid`, and `BorderGlow`.
- **Dynamic Content**: Career timelines, projects, and profile links are dynamically rendered from a centralized configuration file.
- **Modern Tech Stack**: Built from the ground up for speed, SEO, and responsiveness using React 19 and Next.js App Router.

## 🛠️ Technology Stack
- **Framework**: Next.js 16 (App Router)
- **Library**: React 19
- **Styling**: Tailwind CSS v4, Vanilla CSS
- **Animations & 3D**: Motion, GSAP, Spline, Three.js, OGL, gl-matrix
- **Language**: TypeScript / JavaScript

## 📁 Project Structure
- `/src/app` - Next.js routes (`/`, `/about`, `/career`, `/projects`, `/achievements`, `/contact`).
- `/src/components` - Reusable UI and WebGL components (`InfiniteMenu`, `AchievementsModal`, `ChromaGrid`, `CircularGallery`, `FloatingLines`, `BorderGlow`, `SplashCursor`, `LightPillar`, `TrueFocus`).
- `/src/sections` - Page sections (`Hero`, `About`, `Contact`).
- `/src/data` - Centralized portfolio content (`config.ts`).
- `/public` - Static assets and images.

## ⚙️ Local Development

1. Clone the repository:
```bash
git clone https://github.com/madhav7802/portfolio-.git
cd portfolio-
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser to view the application.

## 👤 Author
**Ojasvi Bhardwaj**
- [GitHub](https://github.com/madhav7802)
- [LinkedIn](https://linkedin.com/in/ojasvi-bhardwaj-b3ba93396)
