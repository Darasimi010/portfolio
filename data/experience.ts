export type Experience = {
  id: string;
  number: string;
  company: string;
  role: string;
  dates: string;
  category: string;
  description: string;
  highlights: string[];
  resumeBullets: string[];
  current?: boolean;
  foundation?: boolean;
};

const tcnSharedHighlights = [
  "Participated in HSE toolbox talks, safety inspections, hazard identification, risk assessments, PPE checks, and permit-to-work and lockout/tagout procedures.",
  "Supported electrical maintenance activities including circuit-breaker inspections, battery-bank checks, switchgear maintenance, insulation-resistance tests, and earthing checks.",
  "Assisted with relay functional testing, secondary injection, CT/VT ratio and polarity checks, trip-circuit checks, and metering calibration in Protection, Control & Metering.",
];

const tcnSharedResumeBullets = [
  "Participated in HSE toolbox talks, safety inspections, hazard identification and risk assessments, PPE checks, and permit-to-work and lockout/tagout procedures.",
  "Supported electrical maintenance through circuit-breaker inspections, battery-bank checks, switchgear maintenance, insulation-resistance testing, and earthing and grounding checks.",
  "Assisted Protection, Control & Metering engineers with relay functional testing, secondary injection, CT/VT ratio and polarity checks, trip-circuit checks, and metering calibration.",
];

/**
 * The shared career timeline used by both the homepage and the resume.
 * Homepage highlights are shorter; resume bullets carry the fuller detail.
 */
export const experiences: Experience[] = [
  {
    id: "braandly",
    number: "01",
    company: "Braandly",
    role: "Frontend Developer",
    dates: "September 2025 — Present",
    category: "PROFESSIONAL · PRODUCT ENGINEERING",
    description:
      "An enterprise platform for brand creation, asset management and creative collaboration.",
    current: true,
    highlights: [
      "Implemented optimistic task-priority updates across three TanStack Query cache scopes, with rollback when mutations fail.",
      "Built memoized user lookup and attribution for collaborative comment reactions.",
      "Created a reusable dark-mode skeleton component and migrated it across 33+ files; also resolved issues in admin navigation, UI interactions, responsive layouts and image delivery.",
    ],
    resumeBullets: [
      "Engineered optimistic task-priority updates across three TanStack React Query cache scopes, with rollback on mutation failure, and built memoized user lookup and attribution for collaborative comment reactions.",
      "Developed a reusable dark-mode skeleton component and migrated it across 33+ files, standardizing loading-state styling throughout dashboard and workspace interfaces.",
      "Resolved cross-application defects involving role-based admin navigation, palette and gradient interactions, event-handling race conditions, responsive layouts, and image delivery using WebP assets and responsive Next.js image sizing.",
    ],
  },
  {
    id: "holford-homes",
    number: "02",
    company: "Holford Homes",
    role: "Frontend Engineer",
    dates: "September — December 2025",
    category: "PROFESSIONAL · WEB APPLICATION",
    description:
      "A real-estate platform for Nigerians abroad who want to purchase property in Nigeria.",
    highlights: [
      "Connected consultation booking to backend lead submission, live availability retrieval and appointment selection through three Next.js App Router API handlers.",
      "Built a timezone-aware 42-day booking calendar, displaying browser-local times and serializing UTC timestamps for video and phone consultations.",
      "Added server-side credential injection, environment-based API configuration, client IP forwarding, backend-aligned form values and contextual error notifications.",
    ],
    resumeBullets: [
      "Replaced a mock consultation booking flow with backend-connected lead submission, live availability retrieval, and appointment selection through three Next.js App Router API handlers.",
      "Implemented a timezone-aware booking calendar with a 42-day grid, browser-local time display, UTC timestamp serialization, and video/phone consultation slot handling.",
      "Added server-side upstream credential injection, environment-based API configuration, client IP metadata forwarding, backend-aligned form values, and contextual error notifications.",
    ],
  },
  {
    id: "tcn-2024",
    number: "03",
    company: "Transmission Company of Nigeria (TCN)",
    role: "Engineering Intern (SIWES)",
    dates: "April — September 2024",
    category: "INDUSTRIAL TRAINING · SUBSTATION & GRID OPERATIONS",
    description:
      "Second industrial-training placement across HSE, electrical maintenance, protection, control and metering, and Independent System Operations.",
    foundation: true,
    highlights: [
      ...tcnSharedHighlights,
      "Also supported Independent System Operations through frequency and voltage monitoring, load balancing, switching coordination, and outage reporting.",
    ],
    resumeBullets: [
      ...tcnSharedResumeBullets,
      "Supported Independent System Operations through frequency and voltage monitoring, load balancing, switching coordination, and outage reporting.",
    ],
  },
  {
    id: "valora",
    number: "04",
    company: "Valora (Celo Ecosystem)",
    role: "Community Ambassador",
    dates: "December 2023 — May 2024",
    category: "REMOTE · WEB3 EDUCATION & COMMUNITY",
    description: "Technical content creation, community growth, and Web3 education.",
    highlights: [
      "Researched and published accessible educational content about Valora's product features and the Celo ecosystem for new and non-technical audiences.",
      "Introduced prospective users to the product and guided newcomers through wallet setup, first transactions, and basic security practices.",
    ],
    resumeBullets: [
      "Researched and published educational content on X about Valora’s product features and the Celo ecosystem, translating technical and cryptocurrency concepts into accessible explanations for new and non-technical audiences.",
      "Promoted the application through community and personal referral channels, introduced prospective users to the product, and guided newcomers through wallet setup, first transactions and basic security practices.",
    ],
  },
  {
    id: "tcn-2023",
    number: "05",
    company: "Transmission Company of Nigeria (TCN)",
    role: "Engineering Intern (SIWES)",
    dates: "July — September 2023",
    category: "INDUSTRIAL TRAINING · HSE, MAINTENANCE & PROTECTION",
    description:
      "First industrial-training placement focused on substation safety, electrical maintenance, and protection, control and metering.",
    foundation: true,
    highlights: [...tcnSharedHighlights],
    resumeBullets: [...tcnSharedResumeBullets],
  },
];
