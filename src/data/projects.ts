export type Project = {
  slug: "atten-hut" | "fixroute" | "expirywatch" | "kit-maker-irl";
  name: string;
  category: string;
  description: string;
  summary: string;
  problem: string;
  users: string;
  features: string[];
  approach: string;
  stack: string[];
  liveUrl: string;
  githubUrl?: string;
  accent: "blue" | "teal" | "sage" | "amber";
  screenshot?: string;
  screenshotAlt?: string;
};

export const projects: Project[] = [
  {
    slug: "atten-hut",
    name: "Atten-Hut!",
    category: "Education / Productivity",
    description:
      "A student dashboard for organizing subjects, grades, assessments, attendance, and semester targets.",
    summary:
      "Atten-Hut! gives students a single place to understand their current grade, remaining work, and attendance.",
    problem:
      "Tracking weighted grades and attendance across several subjects can require spreadsheets and repeated manual calculations.",
    users: "Students who want a clearer view of their semester progress.",
    features: [
      "Semester and subject management",
      "Weighted grading and target calculations",
      "Assessment tracking",
      "Attendance history and summaries",
      "Dark and light themes",
    ],
    approach:
      "Built around server-side application routes, database-backed records, reusable form patterns, and tested TypeScript grade calculations.",
    stack: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Supabase",
      "Postgres",
      "Zod",
      "Vitest",
    ],
    liveUrl: "https://atten-hut.vercel.app/",
    githubUrl: "https://github.com/nacionWork/atten-hut",
    accent: "blue",
    screenshot: "/images/projects/dashboard.png",
    screenshotAlt: "Atten-Hut student dashboard",
  },
  {
    slug: "fixroute",
    name: "FixRoute",
    category: "Service Management / Booking",
    description:
      "A mobile phone repair booking platform that connects customers with a roving repair technician.",
    summary:
      "FixRoute makes it possible to request a repair, choose a meeting time and place, and track the job.",
    problem:
      "Customers need a clear way to request, schedule, and follow a mobile phone repair without visiting a physical shop.",
    users: "Customers seeking mobile phone repairs and the repair operator managing requests.",
    features: [
      "Repair booking requests",
      "Customer and operator accounts",
      "Availability and appointment scheduling",
      "Booking proposal workflow",
      "Customer-operator communication",
      "Repair progress tracking",
    ],
    approach:
      "Designed around explicit booking states, server validation, Supabase security rules, and separate customer and operator workflows.",
    stack: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Supabase",
      "Postgres",
      "Zod",
      "Vitest",
    ],
    liveUrl: "https://fixroute-xi.vercel.app/",
    githubUrl: "https://github.com/nacionWork/fixroute",
    accent: "teal",
    screenshot: "/images/projects/fixroute.png",
    screenshotAlt: "FixRoute phone repair booking landing page",
  },
  {
    slug: "expirywatch",
    name: "ExpiryWatch",
    category: "Inventory Management / Productivity",
    description:
      "An inventory expiration system for tracking batches, expiration alerts, stock use, and waste.",
    summary:
      "ExpiryWatch helps small stores monitor expiration dates and make safer first-expired-first-out stock decisions.",
    problem:
      "Small businesses need to see expiring inventory early, identify the right batches to use first, and understand waste.",
    users: "Store owners and team members managing inventory.",
    features: [
      "Store and team management",
      "Product and batch tracking",
      "Expiration alerts",
      "FEFO stock-out guidance",
      "Stock adjustments",
      "Waste and inventory reporting",
    ],
    approach:
      "Built with a strong core TypeScript logic layer, database-backed multi-store access, role-based permissions, and staged automated checks.",
    stack: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Supabase",
      "Postgres",
      "Zod",
      "Vitest",
    ],
    liveUrl: "https://expirywatch-delta.vercel.app/",
    githubUrl: "https://github.com/nacionWork/expirywatch",
    accent: "sage",
    screenshot: "/images/projects/expirywatch.png",
    screenshotAlt: "ExpiryWatch inventory management landing page",
  },
  {
    slug: "kit-maker-irl",
    name: "Kit Maker IRL",
    category: "Personal Organization / Productivity",
    description:
      "A personal planning workspace for organizing belongings into activity-ready kits, outfits, and reusable bundles.",
    summary:
      "Kit Maker IRL helps people prepare for daily activities by organizing inventory into reusable kits and assigning them to calendar events.",
    problem:
      "Preparing for activities often means repeatedly checking scattered lists for clothing, everyday essentials, and activity-specific gear.",
    users:
      "Schedule-oriented people, students, professionals, travelers, and organization enthusiasts.",
    features: [
      "Personal inventory with categories, search, and status tracking",
      "Reusable kits, item collections, and preparation checklists",
      "Pouches and bundles built from existing inventory",
      "Visual outfit builder using clothing and footwear",
      "Calendar activities with assigned kits and reminders",
      "Daily checklist and inventory overview dashboard",
    ],
    approach:
      "Built with normalized Supabase relationships and row-level security. Inventory records are reused across kits and bundles, while Zod-validated server actions handle changes.",
    stack: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Supabase",
      "Postgres",
      "Zod",
      "Vitest",
    ],
    liveUrl: "https://kit-maker-irl.vercel.app/",
    accent: "amber",
    screenshot: "/images/projects/kit-maker-irl.png",
    screenshotAlt: "Kit Maker IRL sign-in page",
  },
];
