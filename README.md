# Sourabh Singh — Portfolio

Personal portfolio website for Sourabh Singh, Full Stack Developer. It
presents his background, career, tech stack, and selected projects, with a
downloadable resume and links to GitHub, LinkedIn, and Instagram.

**Live:** https://portfolio-cyan-kappa-3cwz37c83c.vercel.app

![Portfolio preview](public/images/preview.png)

## Features

- Animated landing, About, What I Do, Career, Work, Tech Stack, and Contact
  sections
- Interactive 3D character rendered with Three.js / React Three Fiber
  (desktop and mobile layouts place the character differently)
- GSAP scroll-driven animation: ScrollTrigger, ScrollSmoother, and SplitText
  text reveals
- Project carousel linking out to live project sites where available
- Resume button linking to `public/Sourabh_Singh_Resume_2026_v2.pdf`
- Custom cursor and magnetic social icons

## Tech stack

- React 18 + TypeScript, built with Vite
- Three.js with React Three Fiber, drei, and postprocessing
- GSAP (`@gsap/react`) — the lockfile resolves gsap 3.14.x, which includes
  ScrollSmoother and SplitText in the public package
- react-icons, react-fast-marquee
- ESLint with typescript-eslint, react-hooks, and react-refresh rules

## Getting started

```bash
npm install
npm run dev      # start the Vite dev server
npm run build    # type-check (tsc -b) and build for production
npm run lint     # run ESLint
npm run preview  # preview the production build
```

## Project structure

```
public/          Static assets: images, 3D model, Draco decoder, resume PDF
src/components/  Page sections (Landing, About, Work, Contact, ...),
                 the 3D Character, and shared animation utilities
src/context/     Loading state provider
src/data/        Data used by the 3D character
```

## License

This project is open source and available under the [MIT License](LICENSE).
