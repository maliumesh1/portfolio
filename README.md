# Umesh Mali: The Series

A streaming-inspired portfolio for **Umesh Mali**, Full Stack Java Developer (B.E. Computer Engineering, 2025). Every section is an episode and every project is an Original.

> A personal project with a fictional streaming-platform look. Not affiliated with Netflix or any streaming service. Adapted, with permission, from [Sushmita Dasari's Portfolio_series](https://github.com/Sushmitadasari/Portfolio_series).

## Architecture

```mermaid
flowchart LR
  data[src/data/portfolio.ts] --> app[App.tsx]
  app --> intro[Cheque intro and opening]
  intro --> profiles[Profile selector]
  profiles --> sections[Home sections]
  sections --> overlays[Project, resume and intro overlays]
  sections --> form[Formspree contact form]
  app --> analytics[Vercel Analytics]
```

## Run locally

Use a current Node.js LTS release.

```bash
npm install
npm run dev
```

Open http://localhost:5173.

```bash
npm run build     # output in dist/
npm run preview
```

## Edit content

| To change | Edit |
| --- | --- |
| Profile, projects, skills, journey, achievements | `src/data/portfolio.ts` |
| Behind the Scenes stories | `src/components/BehindTheScenes.tsx` |
| Notes | `src/components/Notes.tsx` |
| Contact form ID | `FORM_ID` in `src/components/Contact.tsx` |
| Cheque intro | `src/components/ChequeIntro.tsx` |
| PayTrack system diagram | `src/components/SystemDiagram.tsx` |
| Resume | `public/assets/Umesh_Mali_Resume.pdf` |

**Photos:** replace `pic1.jpeg` and `pic.png` (cutout with the same framing), then run `npm run images`.

## Deploy

Import the repository in Vercel and deploy. Enable **Analytics** in the project dashboard to see visits.

## Stack

React 18, TypeScript, Vite 6, Tailwind CSS 4, Framer Motion 11, Lenis.

## Keyboard shortcuts

- **Opening:** Enter or Esc skips it.
- **Play Intro:** Space pauses, arrow keys change slides, Esc closes.
- **Project and resume overlays:** Esc closes.