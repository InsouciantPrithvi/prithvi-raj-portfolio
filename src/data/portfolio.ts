/**
 * SINGLE SOURCE OF TRUTH FOR PRITHVI RAJ'S PORTFOLIO & RESUME (/resume)
 * ---------------------------------------------------------------------
 * Populated directly from Prithvi_Resume_(1).pdf.
 * Update noticePeriod, siteUrl (after deploying to Vercel), or live project
 * URLs below whenever you'd like.
 */

export type ProjectCategory =
  | "Production UI"
  | "Web Apps"
  | "Interactive UI";

export interface ProjectMetric {
  label: string;
  value: string;
  detail: string;
}

export interface ProjectCodeSnippet {
  title: string;
  language: string;
  caption: string;
  code: string;
}

export interface ProjectItem {
  slug: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  year: string;
  role: string;
  duration: string;
  company: string;
  image: string;
  imageAlt: string;
  headlineMetric: string;
  summary: string;
  stack: string[];
  liveUrl?: string;
  repoUrl?: string;
  challenge: string;
  approach: string[];
  architectureNotes: string[];
  metrics: ProjectMetric[];
  accessibilityScore: string;
  performanceScore: string;
  tradeoffs: string;
  codeSnippet: ProjectCodeSnippet;
}

export interface ExperienceItem {
  role: string;
  company: string;
  location: string;
  period: string;
  type: string;
  summary: string;
  highlights: string[];
  stack: string[];
}

export interface SkillGroup {
  category: string;
  description: string;
  items: {
    name: string;
    level: "Core" | "Production" | "Working";
    note?: string;
  }[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  location: string;
  details?: string;
}

export const PORTFOLIO = {
  /** Replace with your real Vercel or custom domain after deploying. */
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://prithvi-raj-portfolio.vercel.app",

  /** Brand & Identity */
  profile: {
    firstName: "Prithvi",
    lastName: "Raj",
    fullName: "Prithvi Raj",
    initials: "PR",
    role: "Frontend Software Engineer (React.js)",
    headline: "Building reliable, fast React interfaces that scale in production.",
    subheadline:
      "Frontend Software Engineer with 2.5+ years of production experience at Digit Insurance owning end-to-end React.js and JavaScript applications—from reusable component architecture and Redux state management to REST API workflows and rendering performance.",
    location: "Bengaluru, India",
    availability: "Open to Frontend / React UI Engineer opportunities",
    noticePeriod: "Available to discuss",
    yearsExperience: "2.5+ yrs",
    preferredLocations: "Bengaluru · Hybrid / Remote",
    email: "prith15viraj@gmail.com",
    phone: "+91 6299923849",
    linkedin: "https://www.linkedin.com/in/prithvi-raj-0b93621b3/",
    github: "https://github.com/InsouciantPrithvi",
    resumePdfUrl: "/Prithvi_Raj_Resume.pdf",
    resumeUpdated: "December 2026",
    targetRoles: [
      "React.js UI Developer",
      "Frontend Software Engineer",
      "UI Engineer (Next.js / TypeScript)",
      "Software Engineer — Frontend",
    ],
  },

  /** Verified resume impact strip displayed beneath the hero */
  impactHighlights: [
    {
      value: "10,000+",
      label: "Users Supported",
      detail: "Scalable React.js workflows maintained at Digit Insurance",
    },
    {
      value: "200+",
      label: "Projects Served",
      detail: "Centralized internal digital ticketing platform across teams",
    },
    {
      value: "25%",
      label: "Less Downtime",
      detail: "Production issue investigation and resolution impact",
    },
    {
      value: "50%",
      label: "Faster Dispatch",
      detail: "Frontend bulk email workflows built at Exposys Data Labs",
    },
  ],

  /** Executive summary shown in the Recruiter 30-Second Brief dialog */
  recruiterBrief: {
    elevatorPitch:
      "Frontend Software Engineer with 2.5+ years of experience at Digit Insurance building production web applications using React.js, JavaScript (ES6+), Next.js, and TypeScript. Experienced in end-to-end frontend ownership, reusable component development, state management (Redux & Context API), REST API integration, performance optimization, unit testing, and production issue resolution.",
    strengths: [
      "Owns production frontend features end-to-end at Digit Insurance supporting 10,000+ users across 200+ internal team projects.",
      "Strong React fundamentals: reusable component patterns, memoization to minimize unnecessary re-renders, Redux/Context state architecture, and large dataset rendering optimization.",
      "B.Tech (ECE) from NIT Silchar (8.52 CGPA) with solid foundations in Data Structures & Algorithms, System Design, and Scalability.",
    ],
    idealTeam:
      "Product engineering teams looking for a dependable React / Next.js UI engineer who ships responsive, well-tested workflows and owns features from API integration through production support.",
  },

  /** Flagship Experience Case Study + Personal Projects from Prithvi's Resume */
  projects: [
    {
      slug: "digital-ticketing-platform",
      title: "Internal Digital Ticketing Platform",
      subtitle: "Centralized enterprise workflow platform built at Digit Insurance",
      category: "Production UI",
      year: "2024 — Present",
      role: "Software Engineer",
      duration: "Ongoing",
      company: "Digit Insurance",
      image: "/images/ticketing-platform.jpg",
      imageAlt:
        "Preview representation of an internal enterprise digital ticketing queue and project workflow interface",
      headlineMetric: "200+ projects · 10,000+ users",
      summary:
        "End-to-end frontend ownership of a centralized internal ticketing platform supporting 200+ projects and 10,000+ users, engineered with reusable React components, Redux/Context state, and optimized large dataset rendering.",
      stack: [
        "React.js",
        "JavaScript (ES6+)",
        "Redux",
        "Context API",
        "REST APIs",
        "Unit Testing",
      ],
      repoUrl: "https://github.com/InsouciantPrithvi",
      challenge:
        "Multiple internal teams relied on complex ticket lifecycles and large dataset queues across 200+ projects. Unnecessary re-renders, fragmented state updates, and slow UI responsiveness made day-to-day ticket triage harder as usage grew past 10,000 users.",
      approach: [
        "Built reusable React.js components with memoization and cleaner component boundaries to cut unnecessary re-renders across dynamic ticket workflows.",
        "Managed complex cross-view state predictably using Redux and Context API so filters, assignments, and updates stayed synchronized.",
        "Integrated REST APIs end-to-end for data retrieval, ticket updates, and multi-team workflows alongside unit tests covering core UI behavior.",
        "Investigated and resolved production defects in collaboration with backend, QA, and product teams—contributing to a 25% reduction in downtime.",
      ],
      architectureNotes: [
        "Decoupled presentational UI components from data-fetching and Redux selector layers to simplify unit testing and reuse across modules.",
        "Applied targeted memoization and optimized rendering patterns on large dataset views to keep filtering and status updates responsive.",
        "Partnered continuously with QA and backend engineers to diagnose edge-case API states before and after production releases.",
      ],
      metrics: [
        {
          label: "Users Supported",
          value: "10,000+",
          detail: "Reliable, responsive React.js workflows in production",
        },
        {
          label: "Active Projects",
          value: "200+",
          detail: "Cross-team adoption on one centralized ticketing system",
        },
        {
          label: "Downtime Impact",
          value: "-25%",
          detail: "Faster investigation and resolution of production issues",
        },
        {
          label: "Code Quality",
          value: "Unit Tested",
          detail: "Reusable component architecture backed by test coverage",
        },
      ],
      accessibilityScore: "Responsive & Reliable Workflows",
      performanceScore: "Memoized Large Dataset Rendering",
      tradeoffs:
        "Used Redux selectively for shared, high-complexity workflow state while keeping localized UI controls inside React state and Context API to avoid boilerplate overhead.",
      codeSnippet: {
        title: "Memoized ticket row preventing cascade re-renders",
        language: "tsx",
        caption: "Illustrative pattern matching the component optimization approach used in large dataset views.",
        code: `const TicketRow = memo(function TicketRow({
  ticket,
  onSelect,
}: TicketRowProps) {
  return (
    <tr onClick={() => onSelect(ticket.id)}>
      <td>{ticket.id}</td>
      <td>{ticket.subject}</td>
      <td>{ticket.status}</td>
      <td>{ticket.assignedTeam}</td>
    </tr>
  );
});`,
      },
    },
    {
      slug: "uniform-junction",
      title: "Uniform Junction",
      subtitle: "Production-oriented SSR e-commerce platform built with Next.js & React.js",
      category: "Web Apps",
      year: "2024",
      role: "Frontend Developer",
      duration: "Personal / Portfolio Project",
      company: "Next.js Project",
      image: "/images/uniform-junction.jpg",
      imageAlt:
        "Uniform Junction minimalist e-commerce storefront showing workwear cards, size selectors, and shopping bag UI",
      headlineMetric: "Next.js SSR · Scalable Architecture",
      summary:
        "Developed a production-oriented e-commerce platform focusing on scalable architecture, reusable component composition, and server-side rendering (SSR) for fast initial page loads.",
      stack: [
        "Next.js",
        "React.js",
        "JavaScript (ES6+)",
        "CSS3",
        "Responsive Design",
      ],
      repoUrl: "https://github.com/InsouciantPrithvi",
      challenge:
        "E-commerce storefronts demand crisp first-load rendering, clean responsive product grids across mobile and desktop viewports, and reusable UI primitives that scale smoothly as catalog categories grow.",
      approach: [
        "Leveraged Next.js server-side rendering (SSR) so product catalog pages arrive ready to read and crawl on first request.",
        "Structured the frontend into reusable product cards, category filters, size selectors, and navigation controls to avoid duplicated markup.",
        "Focused on responsive grid geometry and clean CSS3 layout patterns so browsing stays smooth across screen sizes.",
      ],
      architectureNotes: [
        "Organized feature modules clearly to separate catalog presentation, reusable UI components, and page-level SSR data loaders.",
        "Kept component props explicit and predictable so new product collections can be added with minimal code changes.",
      ],
      metrics: [
        {
          label: "Rendering",
          value: "SSR",
          detail: "Server-side rendered storefront pages with Next.js",
        },
        {
          label: "Architecture",
          value: "Modular",
          detail: "Reusable catalog, filter, and layout React components",
        },
        {
          label: "Layout",
          value: "Responsive",
          detail: "Fluid desktop-to-mobile shopping experience",
        },
        {
          label: "Stack",
          value: "Next.js",
          detail: "Built with modern React.js & scalable folder patterns",
        },
      ],
      accessibilityScore: "Semantic HTML5 Storefront Structure",
      performanceScore: "Next.js Server-Side Rendering",
      tradeoffs:
        "Chose server-side rendering on primary storefront views to balance fast initial paint and SEO discoverability while keeping interactive bag/filter controls client-side.",
      codeSnippet: {
        title: "Reusable product card contract",
        language: "tsx",
        caption: "Illustrative modular card component designed for catalog reuse across collections.",
        code: `export function ProductCard({ item, onAddToBag }: ProductCardProps) {
  const [selectedSize, setSelectedSize] = useState(item.sizes[0]);

  return (
    <article className="product-card">
      <img src={item.image} alt={item.name} />
      <h3>{item.name}</h3>
      <SizeSelector sizes={item.sizes} value={selectedSize} onChange={setSelectedSize} />
      <button onClick={() => onAddToBag(item.id, selectedSize)}>
        Add to Bag
      </button>
    </article>
  );
}`,
      },
    },
    {
      slug: "bookstore-web-app",
      title: "Bookstore Web Application",
      subtitle: "Dual customer & admin portals powered by React.js and REST APIs",
      category: "Web Apps",
      year: "2023",
      role: "Frontend Developer",
      duration: "Personal / Portfolio Project",
      company: "React.js Project",
      image: "/images/bookstore-app.jpg",
      imageAlt:
        "Bookstore web application showing catalog grid alongside admin inventory management table",
      headlineMetric: "Customer & Admin Portals · REST APIs",
      summary:
        "Built separate customer browsing and admin inventory portals in React.js with full REST API integration for dynamic catalog management, ordering workflows, and data consistency.",
      stack: [
        "React.js",
        "REST APIs",
        "JavaScript (ES6+)",
        "State Management",
        "HTML5 / CSS3",
      ],
      repoUrl: "https://github.com/InsouciantPrithvi",
      challenge:
        "Supporting both shoppers and store administrators in one web app requires distinct user workflows—fast catalog browsing on one side and reliable CRUD inventory updates synced via REST APIs on the other.",
      approach: [
        "Designed dedicated customer and admin portal views with tailored navigation and state handling for each workflow.",
        "Integrated REST API endpoints for fetching, creating, updating, and deleting catalog items dynamically without full-page reloads.",
        "Added clean client-side validation and feedback states to keep inventory edits accurate and predictable.",
      ],
      architectureNotes: [
        "Centralized API request helpers so customer and admin views share consistent error handling and response parsing.",
        "Structured UI state around explicit loading, success, and error transitions to prevent stale catalog displays.",
      ],
      metrics: [
        {
          label: "Portals",
          value: "2 Views",
          detail: "Separate customer storefront and admin management portals",
        },
        {
          label: "Data Layer",
          value: "REST API",
          detail: "Dynamic catalog CRUD and live workflow synchronization",
        },
        {
          label: "UX Flow",
          value: "Validated",
          detail: "Clear client-side checks for inventory & order forms",
        },
        {
          label: "Core Tech",
          value: "React.js",
          detail: "Component-driven UI with reusable forms & tables",
        },
      ],
      accessibilityScore: "Clear Form Labels & Error Feedback",
      performanceScore: "Asynchronous REST Data Workflows",
      tradeoffs:
        "Separated admin management logic from customer catalog components so permissions, forms, and table state stay easy to reason about and maintain.",
      codeSnippet: {
        title: "REST API catalog update helper",
        language: "ts",
        caption: "Illustrative async helper keeping API error handling centralized across portals.",
        code: `export async function updateBookInventory(bookId: string, stock: number) {
  const res = await fetch(\`/api/books/\${bookId}\`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ stock }),
  });

  if (!res.ok) {
    throw new Error("Unable to update book inventory");
  }
  return res.json();
}`,
      },
    },
    {
      slug: "algoview",
      title: "AlgoView",
      subtitle: "Interactive React.js pathfinding visualizer for BFS, DFS, Dijkstra’s & A*",
      category: "Interactive UI",
      year: "2023",
      role: "Creator & Frontend Developer",
      duration: "Personal / Portfolio Project",
      company: "React.js Project",
      image: "/images/algoview.jpg",
      imageAlt:
        "AlgoView interactive pathfinding visualizer grid tracing an A* shortest path in cobalt blue around walls",
      headlineMetric: "4 Pathfinding Algorithms · Interactive Grid",
      summary:
        "Developed an interactive algorithm visualizer in React.js that brings Breadth-First Search (BFS), Depth-First Search (DFS), Dijkstra’s, and A* search to life step by step on a configurable grid.",
      stack: [
        "React.js",
        "JavaScript (ES6+)",
        "Data Structures & Algorithms",
        "CSS3 Grid",
      ],
      repoUrl: "https://github.com/InsouciantPrithvi/Algo-Vizzz",
      challenge:
        "Understanding graph traversal trade-offs—visited order, unweighted vs. weighted shortest paths, and heuristic pruning in A*—is far clearer visually than from pseudocode alone.",
      approach: [
        "Implemented clean traversal engines for BFS, DFS, Dijkstra’s algorithm, and A* search decoupled from the React grid rendering layer.",
        "Built an interactive grid where users can draw walls, select algorithms, trigger step-by-step visualization, and compare explored nodes clearly.",
        "Styled visited states, walls, start/target markers, and reconstructed shortest paths with sharp contrast for instant readability.",
      ],
      architectureNotes: [
        "Separated pure graph-algorithm computations from timed DOM animation playback so algorithms stay easy to verify and extend.",
        "Modeled grid cells concisely to minimize state churn while drawing obstacles interactively.",
      ],
      metrics: [
        {
          label: "Algorithms",
          value: "4 Core",
          detail: "BFS, DFS, Dijkstra’s, and A* shortest-path search",
        },
        {
          label: "Interactivity",
          value: "Live Grid",
          detail: "Interactive wall drawing and step-by-step playback",
        },
        {
          label: "Foundations",
          value: "DSA",
          detail: "Combines graph theory with clean React UI state",
        },
        {
          label: "Stack",
          value: "React.js",
          detail: "Modular separation of algorithm logic & UI grid",
        },
      ],
      accessibilityScore: "High-Contrast Path & State Markers",
      performanceScore: "Decoupled Traversal & Playback Loop",
      tradeoffs:
        "Computed the full traversal sequence before playing back node highlights cleanly in steps, making animations deterministic and allowing instant board resets.",
      codeSnippet: {
        title: "Decoupled shortest-path backtracking helper",
        language: "ts",
        caption: "Illustrative helper reconstructing the shortest path from algorithm parent pointers.",
        code: `export function traceShortestPath(finishNode: GridNode): GridNode[] {
  const path: GridNode[] = [];
  let current: GridNode | null = finishNode;
  while (current !== null) {
    path.unshift(current);
    current = current.previousNode;
  }
  return path;
}`,
      },
    },
  ] satisfies ProjectItem[],

  /** Career Experience Timeline — verbatim accuracy from Prithvi's resume */
  experience: [
    {
      role: "Software Engineer",
      company: "Digit Insurance",
      location: "Bengaluru, India",
      period: "Jul 2024 — Present",
      type: "Full-time",
      summary:
        "Frontend owner delivering scalable, responsive React.js features for a centralized internal digital ticketing platform across multiple teams.",
      highlights: [
        "Own and deliver end-to-end frontend features for a centralized internal digital ticketing platform supporting 200+ projects across multiple teams.",
        "Build and maintain scalable React.js user interfaces supporting 10,000+ users, focusing on responsive and reliable workflows.",
        "Develop reusable React components and optimize rendering using memoization and improved component patterns to reduce unnecessary re-renders.",
        "Manage complex application state using Redux and Context API, enabling predictable data flow across frontend workflows.",
        "Integrate REST APIs for data retrieval, updates, and end-to-end user workflows.",
        "Optimize large dataset rendering and dynamic workflows to improve application responsiveness and reduce latency.",
        "Investigate and resolve production issues, contributing to a 25% reduction in downtime.",
        "Write unit tests and collaborate with backend, QA, and product teams throughout feature development and delivery.",
      ],
      stack: [
        "React.js",
        "JavaScript (ES6+)",
        "Redux",
        "Context API",
        "REST APIs",
        "Unit Testing",
      ],
    },
    {
      role: "Web Developer",
      company: "Exposys Data Labs",
      location: "Remote",
      period: "May 2023 — Jul 2023",
      type: "Internship",
      summary:
        "Engineered high-efficiency frontend workflows and form validation improvements for an automated bulk email platform.",
      highlights: [
        "Developed frontend workflows for a bulk email system, contributing to a 50% reduction in dispatch time.",
        "Improved validation processes and UI workflows, contributing to a 35% improvement in data accuracy.",
      ],
      stack: ["JavaScript", "HTML5", "CSS3", "UI Validation", "Workflows"],
    },
  ] satisfies ExperienceItem[],

  /** Technical Skills directly from Prithvi's resume, organized for recruiter scanning */
  skills: [
    {
      category: "Frontend",
      description: "Daily production stack for scalable, responsive web interfaces.",
      items: [
        { name: "React.js", level: "Core" },
        { name: "Next.js", level: "Core" },
        { name: "Redux & Context API", level: "Core" },
        { name: "Reusable Component Architecture", level: "Core" },
        { name: "Responsive Design", level: "Core" },
      ],
    },
    {
      category: "Languages",
      description: "Core programming and markup foundations.",
      items: [
        { name: "JavaScript (ES6+)", level: "Core" },
        { name: "TypeScript", level: "Production" },
        { name: "HTML5 & CSS3", level: "Core" },
        { name: "SQL", level: "Production" },
        { name: "C++", level: "Production" },
      ],
    },
    {
      category: "Engineering Practices",
      description: "Shipping maintainable, debuggable, accessible frontend code.",
      items: [
        { name: "REST APIs & State Management", level: "Core" },
        { name: "Performance Optimization", level: "Core" },
        { name: "Debugging & Issue Resolution", level: "Core" },
        { name: "Unit Testing", level: "Production" },
        { name: "Accessibility & Architecture", level: "Production" },
      ],
    },
    {
      category: "Tools & Foundations",
      description: "Collaboration tooling backed by strong CS fundamentals.",
      items: [
        { name: "Data Structures & Algorithms", level: "Core" },
        { name: "System Design & Scalability", level: "Production" },
        { name: "Git", level: "Core" },
        { name: "Postman", level: "Production" },
        { name: "JIRA", level: "Production" },
      ],
    },
  ] satisfies SkillGroup[],

  /** Education directly from Prithvi's resume */
  education: [
    {
      degree: "Bachelor of Technology (ECE)",
      institution: "National Institute of Technology, Silchar",
      period: "2020 — 2024",
      location: "Silchar, India",
      details: "CGPA: 8.52",
    },
  ] satisfies EducationItem[],
};

export const PROJECT_CATEGORIES: Array<"All" | ProjectCategory> = [
  "All",
  "Production UI",
  "Web Apps",
  "Interactive UI",
];
