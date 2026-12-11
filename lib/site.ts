export const SITE = {
  name: "Oluwadarasimi Omojola",
  shortName: "Oluwadarasimi",
  role: "Software Engineer",
  email: "omojoladarasimi9@gmail.com",
  url: "https://omojola.vercel.app",
  github: "https://github.com/Darasimi010",
  linkedin: "https://linkedin.com/in/darasimi-omojola",
} as const;

export const NAV_ITEMS = [
  { label: "About", href: "/#about", section: "about" },
  { label: "Projects", href: "/#projects", section: "projects" },
  { label: "Experience", href: "/#experience", section: "experience" },
  { label: "Resume", href: "/resume", section: "resume" },
] as const;

export const SOCIAL_LINKS = [
  { label: "GitHub", href: SITE.github },
  { label: "LinkedIn", href: SITE.linkedin },
] as const;
