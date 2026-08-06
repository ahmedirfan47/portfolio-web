import type { Project } from '@/types/content'

// ============================================================
// PROJECTS — GitHub repos (github.com/ahmedirfan47) plus the
// MetaTrader 5 trading system from Ahmed's resume. To add a new
// project, append an object below.
// ============================================================

export const projects: Project[] = [
  {
    slug: 'faq-support-agent',
    title: 'FAQ Support Agent',
    categories: ['AI', 'Automation'],
    featured: true,
    accent: '#10B981',
    summary:
      'An AI customer-support agent built as an n8n workflow: it answers business questions with conversational memory and automatically logs every exchange to Google Sheets.',
    problem:
      'Small businesses field the same repetitive questions across chat channels, but stitching an LLM to their knowledge, memory and record-keeping usually means writing and hosting a bespoke backend.',
    solution:
      'A no-backend automation that wires a chat trigger to an AI agent running OpenAI GPT-4o mini, adds a windowed buffer memory for context, and appends each conversation to Google Sheets for analytics — all orchestrated visually in n8n so it can be deployed and edited without a server.',
    features: [
      'Chat-based assistant powered by OpenAI GPT-4o mini',
      'Windowed buffer memory (LangChain) for contextual replies',
      'Automatic conversation logging to Google Sheets',
      'Guardrailed system prompt that discourages hallucination',
      'Credential-free repo — API keys supplied at import time',
      'Extensible toward RAG, vector search and CRM/Slack handoff',
    ],
    technologies: ['n8n', 'OpenAI GPT-4o mini', 'LangChain', 'Google Sheets API', 'JSON workflow'],
    architecture:
      'Chat Trigger → AI Agent → (OpenAI Chat Model + Window Buffer Memory) → Google Sheets append. The workflow is exported as a portable JSON file that imports directly into any n8n instance.',
    challenges:
      'Keeping answers grounded rather than confidently wrong required a carefully constrained system prompt, and preserving useful context without unbounded token growth meant tuning the memory window.',
    lessons:
      'Automation-first tooling like n8n can ship a production-shaped AI assistant far faster than a hand-rolled backend, and prompt design is where most of the reliability actually comes from.',
    timeline: '2026',
    github: 'https://github.com/ahmedirfan47/FAQ-Support-Agent',
  },
  {
    slug: 'binance-futures-trading-bot',
    title: 'Binance Futures Trading Bot',
    categories: ['Automation', 'APIs', 'Personal Projects'],
    featured: true,
    accent: '#F5A623',
    summary:
      'A Python trading system for Binance Futures with both keyboard-driven manual execution and rule-based automated execution, plus real-time, fee-aware PnL tracking.',
    problem:
      'Retail trading tools tend to hide execution mechanics and true costs. Learning algorithmic trading well means seeing entries, exits, fees and live PnL with the transparency of a professional trading desk.',
    solution:
      'A hybrid execution engine that lets you fire market orders instantly from the keyboard or hand control to a strategy loop, while a live tracker separates realized from unrealized PnL and folds Binance maker/taker fees into every calculation.',
    features: [
      'Manual mode: keyboard-triggered market orders with instant confirmation',
      'Automated mode: rule-based entry/exit with continuous market monitoring',
      'Real-time PnL — realized vs. unrealized, updated per trade',
      'Fee-aware accounting (maker/taker) for true net PnL',
      'Percentage-based position sizing tied to account equity',
      'Testnet-first execution to validate before risking capital',
    ],
    technologies: ['Python 3.10+', 'Binance Futures API', 'WebSockets', 'REST', 'asyncio', 'threading'],
    architecture:
      'Keyboard input layer → trading engine (manual/auto switch) → risk-management layer → order-execution engine (Binance API) → live market-data stream → PnL & portfolio tracker.',
    challenges:
      'Live execution demands responsiveness and correctness at once — coordinating async market data with threaded input handling, and making sure fee math and position sizing never drift from the exchange’s own numbers.',
    lessons:
      'Risk management and cost transparency matter more than clever signals; building the accounting layer first makes every later strategy trustworthy.',
    timeline: '2026',
    github: 'https://github.com/ahmedirfan47/binance-futures-trading-bot',
  },
  {
    slug: 'algorithmic-trading-system',
    title: 'Algorithmic Trading System',
    categories: ['Automation', 'Data Analysis', 'Personal Projects'],
    accent: '#EAB308',
    summary:
      'A data-driven algorithmic trading system for XAU/USD and EUR/USD on MetaTrader 5, built around a rigorous backtesting and statistical-validation engine.',
    problem:
      'Discretionary trading decisions are hard to evaluate objectively. Knowing whether a strategy actually has an edge — rather than getting lucky on a lucky run — requires disciplined backtesting and statistical validation before any capital is committed.',
    solution:
      'A Python system integrated with MetaTrader 5 that runs strategies against historical XAU/USD and EUR/USD data, then subjects the results to statistical validation and quantitative performance analysis, so only strategies with a measurable edge move forward.',
    features: [
      'Strategy backtesting over historical XAU/USD and EUR/USD data',
      'Statistical validation engine to test whether an edge is real',
      'Quantitative performance metrics for strategy evaluation',
      'Risk-management analysis built into the workflow',
      'MetaTrader 5 integration for market data and execution',
      'Data-driven decisions over discretionary guesswork',
    ],
    technologies: ['Python', 'MetaTrader 5', 'Backtesting', 'Statistical Analysis', 'Quantitative Analysis'],
    architecture:
      'Historical market data (MetaTrader 5) → strategy engine → backtesting loop → statistical validation & performance analysis → risk evaluation. Python drives the analysis and connects to the MetaTrader 5 terminal.',
    challenges:
      'Separating a genuine edge from noise required careful statistical validation, and modelling realistic performance meant accounting for risk and market conditions rather than optimising for a single flattering backtest.',
    lessons:
      'A strategy is only as trustworthy as its validation — building the backtesting and statistics layer first keeps every later decision grounded in evidence rather than hope.',
    timeline: '2026',
  },
  {
    slug: 'mehfil-ticket-booking',
    title: 'Mehfil — Event Ticket Booking Platform',
    categories: ['Web Development', 'APIs'],
    featured: true,
    accent: '#8B5CF6',
    summary:
      'A full-stack event ticketing platform: browse events by city, check out, and receive QR-coded tickets — with an admin dashboard and a staff scanning flow for entry.',
    problem:
      'Independent event organizers need an end-to-end way to sell tickets, validate them at the door, and see sales — without paying per-ticket fees to a large platform.',
    solution:
      'A Next.js app on Supabase that handles auth and Postgres data, generates QR tickets at checkout, and splits the experience into attendee, staff and admin surfaces, with validated forms and analytics dashboards.',
    features: [
      'City-based event browsing with dynamic routes',
      'Checkout flow that issues QR-code tickets',
      'Attendee ticket wallet and order history',
      'Staff view for scanning / validating tickets at entry',
      'Admin dashboard with sales analytics (Recharts)',
      'Type-safe forms with React Hook Form + Zod, toast feedback via Sonner',
    ],
    technologies: ['Next.js', 'TypeScript', 'Supabase', 'PostgreSQL', 'Framer Motion', 'Recharts', 'Zod', 'QRCode'],
    architecture:
      'Next.js App Router with route groups for public (events, city/[slug]), transactional (checkout/[eventId], tickets), and privileged (admin, staff, dashboard) areas. Supabase provides auth, Postgres and row-level access; QR codes encode ticket identifiers verified at scan time.',
    challenges:
      'Designing a ticket lifecycle that stays valid across purchase, wallet and scan — and cleanly separating attendee, staff and admin permissions on top of Supabase auth.',
    lessons:
      'Modeling the domain (events → tickets → scans) before building screens kept the multi-role app coherent as it grew.',
    timeline: '2026',
    github: 'https://github.com/ahmedirfan47/mehfil-ticket-booking-website',
  },
  {
    slug: 'seven-sides',
    title: 'Seven Sides — Restaurant Ordering Platform',
    categories: ['Web Development', 'Freelance Projects'],
    featured: true,
    accent: '#EF4444',
    summary:
      'A full-stack restaurant e-commerce site: menu browsing, cart, checkout and order tracking for customers, plus an admin dashboard and multi-branch support.',
    problem:
      'A restaurant brand needed its own ordering site — with accounts, a real cart, order management and menu control — instead of renting storefront space on a marketplace.',
    solution:
      'A Next.js + Prisma application with NextAuth authentication, Zustand-powered cart state, Vercel Blob image hosting and Resend transactional email, backed by an admin dashboard for menu and order operations.',
    features: [
      'Menu with product detail pages (product/[slug])',
      'Persistent cart and multi-step checkout',
      'Customer accounts, order history and order status',
      'Branch/location pages for multi-outlet brands',
      'Admin dashboard with analytics (Recharts)',
      'Secure auth (NextAuth + bcrypt), email via Resend, SEO sitemap & robots',
    ],
    technologies: ['Next.js', 'TypeScript', 'Prisma', 'NextAuth', 'Zustand', 'Vercel Blob', 'Resend', 'Zod'],
    architecture:
      'Next.js App Router frontend with API routes; Prisma ORM over a relational database; NextAuth for sessions; Zustand for client-side cart; Vercel Blob for product imagery; Resend for order emails. Includes generated sitemap.ts and robots.ts for SEO.',
    challenges:
      'Keeping cart state consistent between client and server through checkout, and building an admin layer that a non-technical restaurant owner could actually operate.',
    lessons:
      'A clear separation between store, account and admin concerns makes an e-commerce codebase far easier to extend to new brands.',
    timeline: '2026',
    github: 'https://github.com/ahmedirfan47/seven-sides',
  },
  {
    slug: 'wknd-coffee',
    title: 'WKND Coffee — Coffee Shop Storefront',
    categories: ['Web Development', 'Freelance Projects'],
    accent: '#B45309',
    summary:
      'A full-stack ordering site for a coffee brand — menu, cart, checkout, customer accounts and an admin dashboard — built on the same production-grade Next.js stack.',
    problem:
      'A coffee shop wanted a branded online storefront with real ordering and back-office control rather than a static marketing page.',
    solution:
      'A Next.js + Prisma storefront with authenticated accounts, cart and checkout, product imagery via Vercel Blob, transactional email through Resend, and an admin dashboard for managing the menu and orders.',
    features: [
      'Branded coffee menu with product pages',
      'Cart and checkout with account order history',
      'Admin dashboard for products and orders',
      'Image uploads (Vercel Blob) and order email (Resend)',
      'Validated forms (React Hook Form + Zod)',
      'Auth with NextAuth + bcrypt',
    ],
    technologies: ['Next.js', 'TypeScript', 'Prisma', 'NextAuth', 'Zustand', 'Vercel Blob', 'Resend', 'Recharts'],
    architecture:
      'Shares the App-Router + Prisma + NextAuth + Zustand architecture, tuned to a single-brand coffee catalog with an admin back office.',
    challenges:
      'Reusing a robust commerce foundation while giving the coffee brand a distinct visual identity and catalog structure.',
    lessons:
      'Investing in a reusable commerce architecture pays off — a new brand storefront becomes largely a theming and content exercise.',
    timeline: '2026',
    github: 'https://github.com/ahmedirfan47/wknd-coffee-website',
  },
  {
    slug: 'pink-pistachio',
    title: 'Pink Pistachio — Dessert Storefront',
    categories: ['Web Development', 'Freelance Projects'],
    accent: '#EC4899',
    summary:
      'A full-stack e-commerce storefront for a dessert/bakery brand with menu, cart, checkout, accounts and admin management.',
    problem:
      'A dessert brand needed an online store with real ordering and inventory/menu control, presented with a distinctive brand look.',
    solution:
      'A Next.js + Prisma commerce app with authenticated accounts, cart and checkout, Vercel Blob image hosting and Resend email — the same battle-tested stack behind the other storefronts, restyled for the brand.',
    features: [
      'Dessert catalog with product detail pages',
      'Cart, checkout and customer accounts',
      'Admin dashboard for menu and orders',
      'Image uploads and transactional email',
      'Type-safe validated forms',
      'Auth with NextAuth + bcrypt',
    ],
    technologies: ['Next.js', 'TypeScript', 'Prisma', 'NextAuth', 'Zustand', 'Vercel Blob', 'Resend', 'Zod'],
    architecture:
      'App Router + Prisma + NextAuth + Zustand commerce architecture, themed for a dessert brand with its own catalog and identity.',
    challenges:
      'Delivering a visually distinct brand experience on top of a shared commerce engine without forking the core logic.',
    lessons:
      'A well-factored commerce core lets brand identity live mostly in theming and content, keeping business logic in one place.',
    timeline: '2026',
    github: 'https://github.com/ahmedirfan47/pink-pistachio-website',
  },
  {
    slug: 'crescent-consulting',
    title: 'BlackMont Consulting — AI-Enhanced Site',
    categories: ['Web Development', 'AI', 'Freelance Projects'],
    accent: '#0EA5E9',
    summary:
      'A premium corporate website for BlackMont Consulting, enhanced with an OpenAI-powered layer for lead engagement — positioning the brand as an enterprise-grade consultancy.',
    problem:
      'A consulting brand targeting enterprises, logistics firms and hospitality needed a site that signals executive-level credibility and captures qualified leads.',
    solution:
      'A cinematic Next.js marketing site with Framer Motion motion design and validated lead-capture forms, extended with an OpenAI integration to make the consultation/lead experience interactive.',
    features: [
      'Cinematic hero and executive-grade UI/UX',
      'Services, industries and case-study sections',
      'OpenAI-powered lead engagement layer',
      'Advanced lead-capture forms with validation',
      'Framer Motion animations and transitions',
      'SEO-optimized, responsive, Vercel-ready',
    ],
    technologies: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'OpenAI', 'Zod'],
    architecture:
      'Next.js + Tailwind marketing architecture with component-driven sections, Framer Motion for orchestration, and an OpenAI API integration powering the interactive consultation experience.',
    challenges:
      'Balancing heavy motion design and a premium aesthetic against fast load and accessibility, while integrating an AI layer that adds value rather than novelty.',
    lessons:
      'On brand-critical marketing sites, restraint in motion and a genuinely useful AI touch matter more than spectacle.',
    timeline: '2026',
    github: 'https://github.com/ahmedirfan47/Crescent-Consulting',
  },
  {
    slug: 'consultation-website',
    title: 'BlackMont Consulting — Corporate Site',
    categories: ['Web Development', 'Freelance Projects'],
    accent: '#334155',
    summary:
      'The initial premium corporate website for BlackMont Consulting — a luxury, enterprise-focused brand experience built with Next.js and Framer Motion.',
    problem:
      'The consultancy needed a first flagship web presence conveying trust and authority to enterprise clients across logistics, hospitality and manufacturing.',
    solution:
      'A dark, luxury corporate site with a cinematic hero, service and industry sections and smooth animation, engineered as a fast, SEO-friendly, responsive foundation.',
    features: [
      'Dark luxury corporate interface',
      'Cinematic hero and interactive sections',
      'Services and industries presentation',
      'Lead-capture forms with validation',
      'Framer Motion transitions',
      'Responsive, SEO-optimized, production-ready',
    ],
    technologies: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Zod'],
    architecture:
      'Component-based Next.js + Tailwind site with Framer Motion animation and validated forms, structured for future expansion (client portals, dashboards, CRM).',
    challenges:
      'Establishing a distinctive luxury visual language while keeping the build lightweight and accessible.',
    lessons:
      'A clean, component-driven foundation makes later feature growth — and the AI-enhanced follow-up build — straightforward.',
    timeline: '2026',
    github: 'https://github.com/ahmedirfan47/Consultation-Website',
  },
]