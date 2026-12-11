# Oluwadarasimi Omojola — Portfolio

A responsive personal portfolio and printable resume for my work across software engineering and product development. The site is built with Next.js App Router, React, TypeScript, Tailwind CSS and Motion.

![Next.js](https://img.shields.io/badge/Next.js-16.0.3-black?style=flat-square&logo=next.js)
![React](https://img.shields.io/badge/React-19.2.0-61DAFB?style=flat-square&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=flat-square&logo=tailwindcss)

## Features

- **Responsive portfolio** with About, Featured Work, Experience and Contact sections.
- **Project previews** for selected product work, with links to project code and live demos where available.
- **Shared experience data** powering both the homepage timeline and resume, reducing duplicated content and keeping career details consistent.
- **Light, dark and system theme modes**, including a pre-paint theme preference script to avoid a flash of the wrong theme.
- **Accessible motion and navigation**, including reduced-motion support, keyboard-operable mobile navigation, visible focus states and skip links.
- **Printable resume** with copy-to-clipboard and print / save-as-PDF actions.
- **Optional EmailJS contact form** with an email fallback when credentials are not configured or a message cannot be sent.
- **Lazy-loaded Block Breaker mini-game**, so the game code is not part of the initial page load.
- **Page-specific metadata** and canonical URLs for the home and resume pages.

## Tech stack

| Category     | Technology                     |
| ------------ | ------------------------------ |
| Framework    | Next.js 16 (App Router)        |
| UI           | React 19                       |
| Language     | TypeScript                     |
| Styling      | Tailwind CSS 4                 |
| Animation    | Motion                         |
| Icons        | Lucide React                   |
| Contact form | EmailJS Browser SDK (optional) |

## Project structure

```text
app/
  globals.css             # Global tokens, theme styles and accessibility utilities
  layout.tsx              # Root layout, theme bootstrap and site metadata
  page.tsx                # Homepage composition
  resume/
    layout.tsx            # Resume-specific metadata and canonical URL
    page.tsx              # Interactive and printable resume
components/
  layouts/                # Navbar and footer
  sections/               # Hero, About, Featured Work, Experience and Contact
  theme/                  # Theme provider and toggle
  ui/                     # Shared UI, reusable reveal and arcade game
data/
  experience.ts           # Shared source of career timeline content
lib/
  site.ts                 # Site identity, navigation and social links
public/
  projects/               # Project preview assets
```

## Requirements

- Node.js **20.9 or later** (required by Next.js 16)
- npm

## Getting started

1. Clone the repository and enter the project folder:

   ```bash
   git clone https://github.com/Darasimi010/portfolio.git
   cd portfolio
   ```

2. Install dependencies:

   ```bash
   npm ci
   ```

3. Copy the example environment file:

   ```bash
   cp env.example .env.local
   ```

4. Add the EmailJS values to `.env.local` if you want the contact form to send directly through EmailJS:

   ```env
   NEXT_PUBLIC_EMAILJS_SERVICE_ID=your_service_id
   NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=your_template_id
   NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=your_public_key
   ```

   The contact section still provides a direct email fallback when these values are absent. EmailJS credentials can be obtained from the [EmailJS dashboard](https://dashboard.emailjs.com/).

5. Start the development server:

   ```bash
   npm run dev
   ```

6. Open [http://localhost:3000](http://localhost:3000).

## Available scripts

| Command             | Description                           |
| ------------------- | ------------------------------------- |
| `npm run dev`       | Start the development server          |
| `npm run build`     | Create a production build             |
| `npm run start`     | Start the production server           |
| `npm run lint`      | Run ESLint                            |
| `npm run typecheck` | Run TypeScript without emitting files |

## Deployment

The site is ready for deployment on [Vercel](https://vercel.com/). Import the Git repository, set the EmailJS environment variables when needed, and deploy.

## Contact

- Email: [omojoladarasimi9@gmail.com](mailto:omojoladarasimi9@gmail.com)
- GitHub: [@Darasimi010](https://github.com/Darasimi010)
- LinkedIn: [Oluwadarasimi Omojola](https://linkedin.com/in/darasimi-omojola)
