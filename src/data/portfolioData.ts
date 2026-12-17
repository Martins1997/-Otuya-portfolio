import ibrahimAvatar from '../assets/images/persona_ibrahim_male_1796472989107.jpg';
import ngoziAvatar from '../assets/images/persona_ngozi_female_1796472990444.jpg';
import amakaAvatar from '../assets/images/persona_amaka_female_1796472989213.jpg';
import kennyAvatar from '../assets/images/persona_kenny_male_1796472990019.jpg';
import janeAvatar from '../assets/images/persona_jane_female_1796472989830.jpg';
import susanAvatar from '../assets/images/persona_susan_female_1796472989933.jpg';
import tomisinAvatar from '../assets/images/persona_tomisin_female_1796473017993.jpg';
import gabrielAvatar from '../assets/images/persona_gabriel_male_1796473014672.jpg';
import davidAvatar from '../assets/images/persona_david_male_1796473014181.jpg';
import seyiAvatar from '../assets/images/persona_seyi_female_1796473016402.jpg';
import olamideAvatar from '../assets/images/persona_olamide_female_1796473016662.jpg';
import johnAvatar from '../assets/images/persona_john_male_1796473016902.jpg';

export interface PersonaProfile {
  name: string;
  firstName: string;
  initials: string;
  avatar?: string;
  accentBg: string;
  quote: string;
  age: string;
  occupation: string;
  techAffinity: string;
  gender: string;
  brands: string[];
  about: string;
  coreNeeds: string[];
  frustrations: string[];
  motivations: string[];
  goals: string[];
}

export interface UserFlowBranch {
  number: string;
  title: string;
  tint: 'coral' | 'amber' | 'violet' | 'cyan';
  steps: string[];
}

export interface WireframeScreen {
  title: string;
  layout: 'profile' | 'tasks' | 'dashboard' | 'notifications' | 'mobile-grid' | 'map-list' | 'search-hero' | 'gallery';
  labels: string[];
  image?: string;
}

export interface DonutChartItem {
  title: string;
  responses: string;
  slices: { label: string; value: number; color: string }[];
}

export interface SurveyChartsData {
  pieTitle?: string;
  pieResponses?: string;
  pieSlices?: { label: string; value: number; color: string }[];
  barTitle?: string;
  barResponses?: string;
  barData?: { label: string; count: number; pct: string }[];
  donutCharts?: DonutChartItem[];
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  tagline: string;
  category: 'Agritech' | 'Healthtech' | 'EdTech' | 'Proptech' | 'Pet Care' | 'Web Design';
  year: string;
  client: string;
  role: string;
  deliverables: string;
  timeline: string;
  team: string;
  previewImage: string;
  previewFit?: 'cover' | 'contain';
  previewBg?: string;
  previewDarkBg?: string;
  previewDarkBorder?: string;
  hideHeroImage?: boolean;
  heroMockupImage?: string;
  summary: string;
  overview: string;
  overviewParagraphs: string[];
  overviewStructured?: {
    challenge: string;
    solution: string;
    userGoal: string;
    impactLabel?: string;
    clinicImpact: string;
  };
  problem: {
    context: string;
    paragraphs?: string[];
    painPoints: string[];
    userQuote: string;
  };
  define: {
    paragraphs: string[];
  };
  research: {
    methodology: string;
    paragraphs: string[];
    keyFindings: string[];
    surveyCharts?: SurveyChartsData;
    discoveryFocus?: { label: string; focus: string; percent: number }[];
  };
  personasIntro?: string[];
  personas: PersonaProfile[];
  userFlow: {
    intro?: string;
    image?: string;
    entry: string;
    authNodes: string[];
    hub: string;
    branches: UserFlowBranch[];
  };
  informationArchitecture?: {
    intro?: string;
    image: string;
  };
  wireframes: {
    intro: string;
    useIPhoneMockup?: boolean;
    sheetLayout?: boolean;
    screens: WireframeScreen[];
  };
  solution: {
    strategy: string;
    useIPhoneMockup?: boolean;
    features: {
      name: string;
      description: string;
    }[];
    screens?: {
      title: string;
      description: string;
      image: string;
    }[];
  };
  designSystem: {
    intro: string;
    fontName?: string;
    typography: string;
    typeScale?: { name: string; size: string }[];
    colors: { name: string; hex: string; role: string }[];
    stateColors?: { name: string; hex: string }[];
    neutrals?: { name: string; hex: string }[];
    tokensCount: string;
    componentsBuilt: string;
    image?: string;
  };
  prototypeTesting?: {
    paragraphs: string[];
    liveLink?: string;
    links?: { label: string; description?: string; url: string }[];
  };
  results: {
    metrics: string[];
    learnings: string;
    takeaways: string[];
  };
  tags: string[];
  accentColor: string;
  ctaLabel?: string;
  liveSiteUrl?: string;
}

export interface ExperienceLink {
  label: string;
  url?: string;
  projectId?: string;
}

export interface ExperienceItem {
  period: string;
  role: string;
  company: string;
  location?: string;
  type?: string;
  brandColor?: string;
  brandBg?: string;
  brandIcon?: string;
  bullets: string[];
  links?: ExperienceLink[];
  note?: string;
  description?: string;
  highlights?: string[];
  skills?: string[];
}

export interface PlaygroundScreen {
  src: string;
  alt: string;
  fit?: 'cover' | 'fill';
}

export interface PlaygroundItem {
  id: string;
  title: string;
  category: string;
  year: string;
  summary: string;
  image?: string;
  previewImage?: string;
  screens?: PlaygroundScreen[];
  previewScreenIndices?: number[];
  imageFit?: 'cover' | 'contain';
  imagePosition?: 'center' | 'top';
  lightboxMode?: 'fit' | 'pan-x' | 'scroll-y';
  screenCountLabel?: string;
  accentBg?: string;
  liveUrl?: string;
}

export const PORTFOLIO_DATA = {
  personal: {
    fullName: "Otuya Martins",
    preferredName: "Martins",
    title: "Product Designer / UI/UX Designer",
    location: "Lagos, Nigeria",
    email: "martinsotuya1997@gmail.com",
    linkedin: "https://www.linkedin.com/in/otuya-martins",
    whatsapp: "https://wa.me/2349039656267",
    resumeUrl: "/Otuya_Martins_Resume.pdf",
    status: "Open to opportunities · Full-time & Selected Projects",
    heroHeadline: "I design software that feels like it actually understands the person using it.",
    heroGreeting: "Hi, I’m Martins.",
    heroSubtext: "Product designer with a head for Mathematics and a heart for people. I help teams turn complex ideas and cluttered workflows into calm, human-centred products.",
    yearsExperience: "2 years",
    totalExperienceNote: "2 years of experience in UI/UX and product design.",
  },

  principles: [
    {
      number: "01",
      title: "Mathematical Logic & State Space",
      description: "My Mathematics background from Lagos State University trains me to map UI states as a rigorous state space. I treat edge cases, empty states, and error recovery as primary design requirements rather than afterthoughts."
    },
    {
      number: "02",
      title: "Cognitive Load Reduction",
      description: "High-density data doesn't have to mean high confusion. I employ progressive disclosure, strict typographic scale, and deliberate spatial grouping to ensure users always know the next best action."
    },
    {
      number: "03",
      title: "Systematic Token Architecture",
      description: "Design systems are contracts between designers and engineers. I build modular token ramp structures that map directly to code variables, accelerating handoff and eliminating design drift."
    },
    {
      number: "04",
      title: "Evidence-Led Problem Framing",
      description: "Intuition sparks hypotheses, but user behavior defines solutions. I pair qualitative stakeholder interviews with continuous usability testing to validate decisions before they reach engineering."
    }
  ],

  experienceTimeline: [
    {
      period: "Apr 2026 – Present",
      role: "Freelance Product Designer (UI/UX)",
      company: "Freelance",
      location: "Remote",
      type: "Freelance",
      bullets: [
        "Responsive UI Systems: Designed cohesive web and mobile interfaces in Figma to elevate usability and brand consistency across client products.",
        "Interactive Prototyping: Built and validated flows early to surface edge cases and reduce development rework.",
        "User Research & Testing: Conducted interviews and usability sessions to remove friction across critical user journeys.",
        "Developer Handoff: Partnered directly with engineers to ship accurate, production-ready designs with high visual fidelity."
      ],
      highlights: [
        "Responsive UI Systems: Designed cohesive web and mobile interfaces in Figma to elevate usability and brand consistency across client products.",
        "Interactive Prototyping: Built and validated flows early to surface edge cases and reduce development rework.",
        "User Research & Testing: Conducted interviews and usability sessions to remove friction across critical user journeys.",
        "Developer Handoff: Partnered directly with engineers to ship accurate, production-ready designs with high visual fidelity."
      ],
      skills: ["Figma", "Responsive Design", "Interactive Prototyping", "Usability Testing", "Developer Handoff"],
      links: []
    },
    {
      period: "Dec 2025 – Apr 2026",
      role: "Product Designer (UI/UX)",
      company: "Alleana",
      location: "Lagos, Nigeria",
      type: "Full-time",
      bullets: [
        "0-to-1 Product Ownership: Served as sole designer shaping the core UX and visual direction of an emerging social platform.",
        "End-to-End Flows: Translated product concepts from early wireframes into high-fidelity prototypes ready for engineering sprints.",
        "Engagement & Retention: Refined interaction patterns, responsive layouts, and visual hierarchy to improve everyday usability.",
        "Cross-Functional Delivery: Partnered closely with founders and engineers to ship scheduled milestones smoothly."
      ],
      highlights: [
        "0-to-1 Product Ownership: Served as sole designer shaping the core UX and visual direction of an emerging social platform.",
        "End-to-End Flows: Translated product concepts from early wireframes into high-fidelity prototypes ready for engineering sprints.",
        "Engagement & Retention: Refined interaction patterns, responsive layouts, and visual hierarchy to improve everyday usability.",
        "Cross-Functional Delivery: Partnered closely with founders and engineers to ship scheduled milestones smoothly."
      ],
      skills: ["User Flows", "Visual Design", "Interaction Design", "Prototyping", "Cross-functional Collaboration"],
      links: []
    },
    {
      period: "Oct 2023 – Aug 2024",
      role: "Product Designer (UI/UX)",
      company: "Cealed",
      location: "Lagos, Nigeria",
      type: "Full-time",
      bullets: [
        "B2B Compliance Interfaces: Designed early risk-management and regulatory workflow screens tailored to enterprise clients.",
        "Iterative Prototyping: Delivered functional prototypes that informed the team’s pivot toward a more intuitive, user-centred workflow.",
        "Design Craft & Systems: Applied structured UX and visual hierarchy principles to simplify dense operational tables and forms.",
        "Design Mentorship: Collaborated alongside senior designers to elevate visual polish, critiques, and component reuse."
      ],
      highlights: [
        "B2B Compliance Interfaces: Designed early risk-management and regulatory workflow screens tailored to enterprise clients.",
        "Iterative Prototyping: Delivered functional prototypes that informed the team’s pivot toward a more intuitive, user-centred workflow.",
        "Design Craft & Systems: Applied structured UX and visual hierarchy principles to simplify dense operational tables and forms.",
        "Design Mentorship: Collaborated alongside senior designers to elevate visual polish, critiques, and component reuse."
      ],
      skills: ["Product Thinking", "User-centred Design", "Prototyping", "Visual Design", "Stakeholder Communication"],
      links: []
    },
    {
      period: "Feb 2023 – Oct 2023",
      role: "Product Designer (UI/UX)",
      company: "Stutern",
      location: "Lagos, Nigeria",
      type: "Full-time",
      bullets: [
        "Accessible Learning UI: Crafted intuitive interfaces for digital learning journeys focused on clarity and content retention.",
        "Usability Research: Conducted user evaluations that uncovered key friction points and improved overall UX by 10%.",
        "Faster Iteration Cycles: Built detailed wireframes and interactive Figma prototypes, speeding up design iterations by 25%.",
        "High-Fidelity Handoff: Collaborated closely with engineers to achieve 95% design-to-development implementation fidelity."
      ],
      highlights: [
        "Accessible Learning UI: Crafted intuitive interfaces for digital learning journeys focused on clarity and content retention.",
        "Usability Research: Conducted user evaluations that uncovered key friction points and improved overall UX by 10%.",
        "Faster Iteration Cycles: Built detailed wireframes and interactive Figma prototypes, speeding up design iterations by 25%.",
        "High-Fidelity Handoff: Collaborated closely with engineers to achieve 95% design-to-development implementation fidelity."
      ],
      skills: ["UX Research", "Accessibility", "Wireframing & Prototyping", "Usability Testing", "Developer Handoff"],
      links: []
    },
    {
      period: "Nov 2022 – Feb 2023",
      role: "Product Designer Intern (UI/UX)",
      company: "Stutern",
      location: "Lagos, Nigeria",
      type: "Internship",
      bullets: [
        "Competitive Discovery: Supported UX research and competitor audits, uncovering 5 actionable product improvement opportunities.",
        "Onboarding Optimization: Mapped wireframes and interactive flows for 4 core features, lifting user onboarding by 15%.",
        "Usability Refinement: Partnered with designers and engineers to streamline task flows, driving a 10% gain in user satisfaction."
      ],
      highlights: [
        "Competitive Discovery: Supported UX research and competitor audits, uncovering 5 actionable product improvement opportunities.",
        "Onboarding Optimization: Mapped wireframes and interactive flows for 4 core features, lifting user onboarding by 15%.",
        "Usability Refinement: Partnered with designers and engineers to streamline task flows, driving a 10% gain in user satisfaction."
      ],
      skills: ["UX Research", "Wireframing", "User Flows", "Customer Journeys", "Teamwork"],
      links: []
    },
    {
      period: "Jun 2022 – Feb 2023",
      role: "UI/UX Design Bootcamp & Certifications",
      company: "Stutern Graduate Accelerator & Google",
      location: "Lagos, Nigeria",
      type: "Education",
      bullets: [
        "Stutern Graduate Accelerator: Completed intensive UI/UX Design Bootcamp (Jun 2022 – Feb 2023) and earned Professional certification.",
        "Google UX Certificate: Earned the Foundations of User Experience (UX) Design Certificate (Feb 2023).",
        "Continued Training: Completed additional credentials in Product Design (SideHustle), UI/UX Design (3MTT), and Jobberman Soft Skills."
      ],
      highlights: [
        "Stutern Graduate Accelerator: Completed intensive UI/UX Design Bootcamp (Jun 2022 – Feb 2023) and earned Professional certification.",
        "Google UX Certificate: Earned the Foundations of User Experience (UX) Design Certificate (Feb 2023).",
        "Continued Training: Completed additional credentials in Product Design (SideHustle), UI/UX Design (3MTT), and Jobberman Soft Skills."
      ],
      skills: ["Figma", "FigJam", "Google Forms & Sheets", "Design Systems", "UX Fundamentals"],
      links: []
    },
    {
      period: "B.Sc.",
      role: "Mathematics (Undergraduate)",
      company: "Lagos State University",
      location: "Lagos, Nigeria",
      type: "Education",
      bullets: [
        "Analytical Foundation: Earned a B.Sc. in Mathematics from Lagos State University, Lagos, Nigeria.",
        "Systems Thinking: Applied rigorous problem-solving and state-space reasoning directly to complex user flows and information architecture."
      ],
      highlights: [
        "Analytical Foundation: Earned a B.Sc. in Mathematics from Lagos State University, Lagos, Nigeria.",
        "Systems Thinking: Applied rigorous problem-solving and state-space reasoning directly to complex user flows and information architecture."
      ],
      skills: ["Problem-solving", "Analytical Thinking", "Product Thinking", "Systems Logic"],
      links: []
    }
  ] as ExperienceItem[],

  projects: [
    {
      id: "agricsense",
      slug: "agricsense",
      title: "AgricSense",
      tagline: "AI-Powered Crop Health, Weather & Smart Farming Companion",
      category: "Agritech",
      year: "2025",
      client: "Agritech Mobile Product",
      role: "UI/UX Designer",
      deliverables: "Mobile App Design",
      timeline: "6 Weeks",
      team: "Product Design, Engineering & Agronomy Advisors",
      previewImage: "/assets/aistudio/image_a19a11bd.png",
      previewFit: "cover",
      previewBg: "#ebebea",
      hideHeroImage: true,
      summary: "Designing a mobile companion for farmers to scan crops for early disease detection, monitor localized weather alerts, and access tailored AI farming insights from one clear home screen.",
      overview: "Smallholder farmers often make high-stakes planting, irrigation, and pest-control decisions without timely localized weather warnings or accessible agronomy guidance. AgricSense brings real-time local climate forecasts, AI crop disease scanning, farm health tracking, and a conversational farming assistant together in a structured mobile workspace.",
      overviewParagraphs: [
        "The main objective of AgricSense is to empower smallholder and commercial farmers with accessible, real-time agricultural intelligence right on their smartphones—reducing crop loss caused by late disease detection and sudden weather shifts.",
        "By combining localized weather forecasts, AI-powered crop scanning, a structured My Farm tracker, and an on-demand agronomy assistant into one clean mobile interface, AgricSense makes data-backed farming effortless in the field."
      ],
      overviewStructured: {
        challenge: "Smallholder farmers face costly crop loss every season—relying on generic regional forecasts that miss sudden farm rainfall while struggling to diagnose leaf blight and crop diseases early enough to intervene in the field.",
        solution: "AgricSense is an AI-powered mobile farming companion built for outdoor clarity. By unifying localized weather alerts, one-tap AI crop scanning, a My Farm tracker, marketplace access, and a multimodal agronomy assistant, it puts actionable farm intelligence right in the farmer’s hand.",
        userGoal: "Spot crop diseases early and know what to do before rain or pests damage my harvest.",
        impactLabel: "Farm Impact",
        clinicImpact: "Protect seasonal yields, cut avoidable spray and fertilizer waste, and turn daily weather and crop data into clear field decisions."
      },
      problem: {
        context: "From discovery conversations and workflow mapping, we identified the most pressing challenges farmers face when managing daily field operations:",
        painPoints: [
          "Delayed detection of leaf blight and crop diseases leads to avoidable harvest loss across staple crops like maize.",
          "Generic regional weather forecasts rarely highlight actionable farm risks such as imminent heavy rain.",
          "Agronomy advice, weather alerts, and market prices are scattered across separate channels rather than connected to a farmer's actual plot.",
          "Overly dense portals are difficult to read outdoors under bright sunlight and intermittent mobile connectivity."
        ],
        userQuote: "“When rain is coming tomorrow or leaves start changing color, I need to see what to do right away from my phone in the field.”"
      },
      define: {
        paragraphs: [
          "After synthesizing our field observations and farming workflows, we analyzed the key moments where timely information prevents costly mistakes—from morning weather checks to mid-day crop inspections.",
          "With these findings, we defined user personas, core journeys, and a streamlined mobile architecture built around immediate visual clarity and one-tap primary actions."
        ]
      },
      research: {
        methodology: "Mapped core daily farming workflows across weather checks, crop inspection, farm record tracking, and on-demand agronomy questions.",
        paragraphs: [
          "We focused on building genuine empathy for farmers working outdoors with varying levels of digital fluency. Our research examined how farmers currently check forecasts, diagnose crop symptoms, and track farm health across planting cycles.",
          "Rather than overwhelming users with raw agronomic tables, our findings highlighted the need for immediate morning weather alerts, plain-language AI insights, and direct camera scanning right from the home dashboard."
        ],
        keyFindings: [
          "Surfacing local weather and actionable alerts at the very top of the dashboard anchors daily field planning.",
          "Grouping primary actions into clear shortcuts—Scan Crop, Weather, and Ask AgricSense—keeps navigation direct for everyday mobile use.",
          "Pairing a compact My Farm summary card (main crop, crop health, farm size) with personalized AI Insights turns raw data into clear next steps."
        ],
        discoveryFocus: [
          { label: "Field Weather & Alert Timing", focus: "Actionable rain & humidity warnings", percent: 88 },
          { label: "Fast Crop Diagnosis Flow", focus: "One-tap camera scan & clear remedy steps", percent: 94 },
          { label: "Outdoor Screen Legibility", focus: "High-contrast surfaces & crisp metrics", percent: 82 }
        ]
      },
      personas: [
        {
          name: "Ibrahim Adewale",
          firstName: "Ibrahim",
          initials: "IA",
          avatar: ibrahimAvatar,
          accentBg: "#1e3a2f",
          quote: "“I want early warnings before rain or pests damage my maize harvest.”",
          age: "34",
          occupation: "Maize Farmer",
          techAffinity: "Mid",
          gender: "Male",
          brands: ["WhatsApp", "Android", "Google"],
          about: "Ibrahim manages a 2.5-hectare maize plot outside Lagos and relies on his Android smartphone for market updates and weather checks.",
          coreNeeds: [
            "Clear daily rain and humidity forecasts for his exact area",
            "Quick photo-based crop disease detection",
            "Simple health overview of his main crop"
          ],
          frustrations: [
            "Generic city forecasts don't warn about sudden farm rainfall",
            "Hard to reach an agronomist when crop spots appear",
            "Apps with tiny text are hard to read in sunlight"
          ],
          motivations: [
            "Protect seasonal yields and reduce fertilizer waste",
            "Make confident daily planting and spraying decisions"
          ],
          goals: [
            "Catch crop issues early with AI scanning",
            "Check farm status in under 30 seconds each morning"
          ]
        },
        {
          name: "Ngozi Okafor",
          firstName: "Ngozi",
          initials: "NO",
          avatar: ngoziAvatar,
          accentBg: "#27374d",
          quote: "“Having weather, farm records, and farming advice in one app saves hours every week.”",
          age: "29",
          occupation: "Agri-Coop Lead",
          techAffinity: "High",
          gender: "Female",
          brands: ["WhatsApp", "Excel", "Paystack"],
          about: "Ngozi coordinates smallholder growers across Ogun and Lagos, helping them adopt modern practices and monitor crop readiness.",
          coreNeeds: [
            "Personalized AI crop insights grounded in local weather",
            "Direct access to market updates alongside farm monitoring",
            "Clean navigation across scan, weather, and assistant tools"
          ],
          frustrations: [
            "Switching between multiple weather sites and chat groups",
            "Lack of localized, plain-language farming advice",
            "Complicated onboarding flows discourage new farmers"
          ],
          motivations: [
            "Help cooperative members improve crop consistency",
            "Use mobile tools that farmers can learn quickly"
          ],
          goals: [
            "Standardize weekly crop health check-ins",
            "Get reliable AI answers for field questions on demand"
          ]
        }
      ],
      userFlow: {
        intro: "Mapped end-to-end task flows across AgricSense's six core modules—Crop Disease Detection (AI Image Scanner & Symptom Checker), Weather Forecasting & Alerts, Marketplace (Digital, Auction & Cooperative), AI Farming Assistant (Chat & Voice), Farm Insights, and Smart Irrigation & Fertilization.",
        image: "/assets/aistudio/image_4c7f59dd.png",
        entry: "App Launch",
        authNodes: ["Create Farm Profile", "Log In"],
        hub: "Farm Home Dashboard",
        branches: [
          {
            number: "1",
            title: "Scan Crop",
            tint: "coral",
            steps: ["Open Camera", "Capture Leaf Photo", "AI Disease Result"]
          },
          {
            number: "2",
            title: "Weather",
            tint: "amber",
            steps: ["Local Forecast", "Rain Risk Alert", "Spray Timing Advice"]
          },
          {
            number: "3",
            title: "My Farm",
            tint: "violet",
            steps: ["Crop & Acreage", "Health Status", "AI Insights Feed"]
          },
          {
            number: "4",
            title: "Assistant",
            tint: "cyan",
            steps: ["Ask AgricSense", "Context Diagnosis", "Action Checklist"]
          }
        ]
      },
      informationArchitecture: {
        intro: "Structured the full AgricSense sitemap across the Landing Website, Authentication, and Mobile/Web App—organizing main navigation, notifications, weather forecasting, disease detection, marketplace commerce, AI assistant, farm insights, tasks & reminders, profile, and settings.",
        image: "/assets/aistudio/image_d94a8655.png"
      },
      wireframes: {
        intro: "Using Figma, we translated early sketches into low-fidelity wireframes to validate content hierarchy—ensuring weather alerts, crop scanning, marketplace browsing, AI assistance, and farm status felt effortless to scan before moving into high-fidelity UI.",
        screens: [
          {
            title: "Home Dashboard",
            layout: "dashboard",
            labels: ["Weather Hero", "Rain Alert", "Quick Actions", "My Farm"],
            image: "/assets/aistudio/image_3bd4d89f.png"
          },
          {
            title: "Scan Crop",
            layout: "mobile-grid",
            labels: ["Camera", "Upload from gallery", "Symptom Checker", "History"],
            image: "/assets/aistudio/image_5dc5fee8.png"
          },
          {
            title: "Market",
            layout: "gallery",
            labels: ["Search", "Categories", "Recommended", "Trending Now"],
            image: "/assets/aistudio/image_8a9db18e.png"
          },
          {
            title: "Assistant",
            layout: "notifications",
            labels: ["Voice", "Chat", "Image", "Suggested Prompts"],
            image: "/assets/aistudio/image_b285b77f.png"
          },
          {
            title: "Profile",
            layout: "profile",
            labels: ["Edit Profile", "Total Orders", "Saved Items", "My Farm"],
            image: "/assets/aistudio/image_fcb31ea6.png"
          },
          {
            title: "Weather Insights",
            layout: "dashboard",
            labels: ["Today / 7 Days", "Hourly Forecast", "Humidity", "Wind Speed"],
            image: "/assets/aistudio/image_e60e52f5.png"
          }
        ]
      },
      solution: {
        strategy: "Based on our discovery and workflow mapping, we designed a high-contrast forest-green weather header, immediate amber rain alert banner, three primary Quick Actions, a compact My Farm card, and personalized AI Insights anchored by a persistent 5-tab bar.",
        features: [
          {
            name: "Localized Weather & Alert Banner",
            description: "Displays current temperature, humidity, rain probability, and wind speed alongside prominent amber weather warnings."
          },
          {
            name: "AI Crop Scan & Assistant",
            description: "One-tap access to camera-based crop disease detection and conversational farming advice tailored to the user's plot."
          },
          {
            name: "My Farm & AI Insights",
            description: "At-a-glance tracking of main crop, health status, and acreage paired with personalized risk and care recommendations."
          }
        ],
        screens: [
          {
            title: "Scan",
            description: "Lets farmers capture a live crop photo or upload from their gallery for instant AI disease detection, backed by a manual Symptom Checker, previous diagnosis history, and capture tips for clearer scans.",
            image: "/assets/aistudio/image_60b6d6ac.png"
          },
          {
            title: "Market",
            description: "Connects farmers to quality produce and trusted farm input suppliers with crop and category filters, seasonal marketplace deals, bulk crop recommendations (such as maize and yam tubers), and quick-add cart actions.",
            image: "/assets/aistudio/image_8cbb7ddf.png"
          },
          {
            title: "Assistant",
            description: "Provides multimodal AI farming guidance through Voice, Chat, or Image alongside curated quick prompts covering leaf blight treatment, fertilizer choices, maize planting schedules, and local weather.",
            image: "/assets/aistudio/image_d937ae63.png"
          },
          {
            title: "Profile",
            description: "Centralizes the verified farmer account with at-a-glance totals for orders, saved items, and active listings, plus direct access to My Orders, Saved Items, My Listings, Messages, and My Farm.",
            image: "/assets/aistudio/image_73b7a3a0.png"
          },
          {
            title: "Weather Insights",
            description: "Delivers farm-specific weather intelligence with Today and 7-Day forecast tabs, hourly temperature strips, and detailed breakdowns of temperature range, rain probability, humidity, wind speed, and sunshine duration.",
            image: "/assets/aistudio/image_209025fe.png"
          }
        ]
      },
      designSystem: {
        intro: "We built a clear, nature-rooted visual system anchored by Inter Tight typography—prioritizing outdoor legibility, unambiguous alert colors, and generous touch targets across every screen.",
        fontName: "Inter Tight",
        typography: "Inter Tight across Bold, SemiBold, Medium, and Regular weights for compact headlines, crisp numeric hierarchy, and outdoor mobile readability.",
        colors: [
          { name: "Forest Canopy", hex: "#14532d", role: "Hero weather card & primary brand surface" },
          { name: "Leaf Emerald", hex: "#16a34a", role: "Healthy crop indicators & active states" },
          { name: "Harvest Amber", hex: "#d97706", role: "Rain alerts & timely risk notices" },
          { name: "Soft Field Grey", hex: "#f5f5f4", role: "Clean mobile background canvas" }
        ],
        tokensCount: "Mobile Color & Spacing Scale",
        componentsBuilt: "Weather Card, Quick Action Tiles, Farm Summary & Tab Bar"
      },
      results: {
        metrics: [
          "Unified crop scanning, weather alerts, market access, and AI guidance in a 5-tab mobile architecture",
          "High-contrast surface hierarchy tailored for quick field scanning",
          "Clear visual separation between routine monitoring and urgent weather alerts"
        ],
        learnings: "Designing for agricultural users means prioritizing immediate clarity, strong contrast, and actionable guidance over visual clutter.",
        takeaways: [
          "One of the biggest takeaways from AgricSense was designing around real environmental constraints—outdoor glare, busy hands, and urgent weather timing dictate far simpler hierarchies than typical consumer apps.",
          "Structuring AI features as calm, actionable daily insights rather than complex technical screens made the experience genuinely approachable."
        ]
      },
      tags: ["Agritech", "Mobile App", "AI Insights", "UI/UX Design", "Figma"],
      accentColor: "#14532d"
    },
    {
      id: "phc-connect",
      slug: "phc-connect",
      title: "PHC Connect",
      tagline: "Primary Health Centre Appointment Booking & Live Queue Tracker",
      category: "Healthtech",
      year: "2025",
      client: "Public Health Mobile Experience",
      role: "UI/UX Designer",
      deliverables: "Mobile App Design",
      timeline: "6 Weeks",
      team: "Product Design & Health Workflow Research",
      previewImage: "/assets/aistudio/image_fd5913b7.png",
      previewFit: "cover",
      previewBg: "#e4dce6",
      previewDarkBg: "radial-gradient(circle at 50% 35%, rgba(51, 112, 219, 0.44), rgba(20, 40, 82, 0.88) 62%, #0e182d 100%)",
      previewDarkBorder: "rgba(51, 112, 219, 0.34)",
      hideHeroImage: false,
      heroMockupImage: "/assets/aistudio/phc-hifi-3.png",
      summary: "Designing an MVP mobile application that lets patients book appointments at Nigerian Primary Health Centres (PHCs), track live queue status, and reduce hours spent waiting.",
      overview: "PHC Connect is an MVP mobile app designed to bring calm and predictability to community healthcare by letting patients book time slots ahead of time and track live queue progress from home.",
      overviewParagraphs: [
        "For millions of Nigerians, visiting a Primary Health Centre (PHC) means waking up before dawn, joining an unpredictable queue, and losing an entire day’s income just to see a doctor. Meanwhile, clinic staff are left managing chaotic walk-in surges with manual paper registers.",
        "PHC Connect is an MVP mobile app designed to bring calm and predictability to community healthcare. By letting patients book time slots ahead of time and track live queue progress from home, the app replaces hours of anxious waiting with a clear, dignified clinic experience."
      ],
      overviewStructured: {
        challenge: "For millions of Nigerians, visiting a Primary Health Centre (PHC) means waking up before dawn, joining an unpredictable queue, and losing an entire day’s income just to see a doctor. Meanwhile, clinic staff are left managing chaotic walk-in surges with manual paper registers.",
        solution: "PHC Connect is an MVP mobile app designed to bring calm and predictability to community healthcare. By letting patients book time slots ahead of time and track live queue progress from home, the app replaces hours of anxious waiting with a clear, dignified clinic experience.",
        userGoal: "Know exactly when you’ll be attended to—without sacrificing your whole day.",
        impactLabel: "Clinic Impact",
        clinicImpact: "Smooth out daily walk-in spikes and give healthcare workers a predictable, organized schedule."
      },
      problem: {
        context: "Primary Health Centres in Nigeria largely operate on a first-come, first-served system—creating daily friction for both patients and clinic staff:",
        painPoints: [
          "Patients often arrive before dawn, wait several hours, and have no idea how many people are ahead of them.",
          "Poor communication causes missed appointments and wasted transport costs whenever a clinic is overcrowded.",
          "Healthcare workers struggle with unpredictable patient volume, overcrowded waiting areas, and manual appointment registers.",
          "Without digital queue tracking, clinic staff have difficulty managing patient flow across nurses and doctors."
        ],
        userQuote: "“I want to know when I will be attended without spending my whole day waiting.”"
      },
      define: {
        paragraphs: [
          "Mapping the current PHC appointment journey exposed repeated waiting loops: Start → Travel to clinic → Wait in queue → Register manually → Wait again → See nurse → Wait again → See doctor → Go home—with queue congestion, lack of schedules, and wasted time at every stage.",
          "To reframe these pain points into clear design opportunities, we anchored the MVP around four How Might We questions: How might we reduce waiting time? How might we help patients know when to arrive? How might we organise clinic queues digitally? And how might we notify patients before appointments?"
        ]
      },
      research: {
        methodology: "Mapped the current walk-in PHC appointment journey, patient and staff friction points, and core How Might We design opportunities.",
        paragraphs: [
          "We examined the lived experience of patients visiting Nigerian Primary Health Centres alongside the operational challenges faced by clinic staff managing manual paper registers and unscheduled walk-in surges.",
          "Our discovery mapped every step of the existing clinic visit—from traveling early and queuing for manual registration to waiting repeatedly for nurses and doctors—pinpointing exactly where digital booking slots, reminders, and live queue visibility save hours."
        ],
        keyFindings: [
          "Eliminating blind pre-dawn travel starts with letting patients select a PHC, choose a service, and reserve a confirmed date and time slot ahead of time.",
          "Surfacing live Queue Status (Queue Number, Now Serving, and Estimated Wait) answers a patient's biggest anxiety before leaving home or leaving their shop.",
          "Automated reminders prior to appointments reduce no-shows while helping clinic teams manage predictable daily workloads."
        ],
        discoveryFocus: [
          { label: "Reduce Waiting Time", focus: "Reserve date & time slots before arriving", percent: 95 },
          { label: "Know When to Arrive", focus: "Live queue position & wait transparency", percent: 92 },
          { label: "Digital Queue & Reminders", focus: "Organised schedules & appointment alerts", percent: 88 }
        ]
      },
      personas: [
        {
          name: "Amaka",
          firstName: "Amaka",
          initials: "AM",
          avatar: amakaAvatar,
          accentBg: "#1e3a5f",
          quote: "“I want to know when I will be attended without spending my whole day waiting away from my shop.”",
          age: "29",
          occupation: "Trader",
          techAffinity: "Mid",
          gender: "Female",
          brands: ["WhatsApp", "OPay", "Android"],
          about: "Amaka runs her own trading business and visits her local Primary Health Centre for routine care, but cannot afford to close her shop for an entire day.",
          coreNeeds: [
            "Fast mobile appointment booking before leaving her shop",
            "Clear visibility into doctor availability and queue position",
            "Timely reminders ahead of upcoming clinic visits"
          ],
          frustrations: [
            "Long waiting time at the Primary Health Centre",
            "Doesn't know doctor availability before traveling",
            "Cannot leave her shop all day for an uncertain queue"
          ],
          motivations: [
            "Protect her daily business income while staying healthy",
            "Arrive at the clinic right when it is close to her turn"
          ],
          goals: [
            "Book quickly",
            "Receive reminders",
            "Know queue position"
          ]
        },
        {
          name: "Kenny James",
          firstName: "Kenny",
          initials: "KJ",
          avatar: kennyAvatar,
          accentBg: "#14532d",
          quote: "“Organised digital appointments make daily clinic scheduling calmer and far more predictable.”",
          age: "26",
          occupation: "Trader",
          techAffinity: "High",
          gender: "Male",
          brands: ["WhatsApp", "Google Maps", "Android"],
          about: "Kenny values structured scheduling and experiences firsthand how manual registers and uncoordinated walk-ins disrupt appointment predictability.",
          coreNeeds: [
            "Digital slot booking that replaces manual paper registers",
            "Structured patient tracking to cut down walk-in bottlenecks",
            "Predictable daily appointment flow and clear time slots"
          ],
          frustrations: [
            "Manual scheduling",
            "Too many walk-ins",
            "Difficult patient tracking"
          ],
          motivations: [
            "Move away from chaotic first-come, first-served waiting rooms",
            "Keep appointments orderly and time-efficient"
          ],
          goals: [
            "Organised appointments",
            "Predictable workload"
          ]
        }
      ],
      userFlow: {
        intro: "Mapped the end-to-end MVP User Flow from app launch through authentication, appointment booking (Select PHC → Choose Service → Choose Date → Choose Time Slot → Confirm Booking → Success), automated reminders, live Queue Status tracking, and appointment completion.",
        image: "/assets/aistudio/image_7fc91a61.png",
        entry: "Open App",
        authNodes: ["Login", "Sign Up"],
        hub: "Home",
        branches: [
          {
            number: "1",
            title: "Book Appointment",
            tint: "coral",
            steps: ["Select PHC", "Choose Service", "Choose Date & Time Slot"]
          },
          {
            number: "2",
            title: "Confirm & Remind",
            tint: "amber",
            steps: ["Confirm Booking", "Success Screen", "Pre-Visit Reminder"]
          },
          {
            number: "3",
            title: "Queue Status",
            tint: "violet",
            steps: ["Live Queue Position", "Now Serving Status", "Wait Estimate"]
          },
          {
            number: "4",
            title: "Completion",
            tint: "cyan",
            steps: ["Arrive on Time", "See Clinician", "Appointment Completed"]
          }
        ]
      },
      informationArchitecture: {
        intro: "Structured the PHC Connect Information Architecture into a clear mobile hierarchy—guiding patients from Splash → Onboarding → Login → Home into five primary destinations: Book Appointment, Upcoming Appointment, Queue Status, Notifications, and Profile.",
        image: "/assets/aistudio/image_7ab30d21.png"
      },
      wireframes: {
        intro: "Translated early user flows into low-fidelity wireframes in Figma to validate hierarchy and scannability across Welcome, Onboarding, Home, Booking, Live Queue, and Profile before applying visual design.",
        useIPhoneMockup: true,
        screens: [
          {
            title: "Welcome & Auth",
            layout: "search-hero",
            labels: ["PHC Connect", "Create Account", "Log in"],
            image: "/assets/aistudio/phc-lofi-1.png"
          },
          {
            title: "Onboarding",
            layout: "gallery",
            labels: ["Book appointments", "Next", "Skip"],
            image: "/assets/aistudio/phc-lofi-2.png"
          },
          {
            title: "Home",
            layout: "dashboard",
            labels: ["Upcoming Appointment", "Quick Links", "Live Queue Status"],
            image: "/assets/aistudio/phc-lofi-3.png"
          },
          {
            title: "Booking",
            layout: "tasks",
            labels: ["Upcoming", "Completed", "Cancelled", "Queue Cards"],
            image: "/assets/aistudio/phc-lofi-4.png"
          },
          {
            title: "Queue",
            layout: "notifications",
            labels: ["Current Position", "Now Serving", "Estimated Wait", "Recommendation"],
            image: "/assets/aistudio/phc-lofi-5.png"
          },
          {
            title: "Profile",
            layout: "profile",
            labels: ["Health Profile", "Preferred Clinic", "Notification", "Location"],
            image: "/assets/aistudio/phc-lofi-6.png"
          }
        ]
      },
      solution: {
        strategy: "We designed a calm, blue-and-emerald mobile interface anchored by an Upcoming Appointment card, a 2×2 Quick Links grid (Booking, Clinics, Queue, History), and a real-time Live Queue Status tracker supported by a 4-tab pill navigation bar (Home, Booking, Queue, Profile).",
        useIPhoneMockup: true,
        features: [
          {
            name: "Upcoming Appointment Card",
            description: "Summarizes service type (e.g., Immunisation), Primary Health Centre location, time slot, booking reference, and assigned queue number with one-tap details."
          },
          {
            name: "Live Queue Status Tracker",
            description: "Shows the patient's Queue Number alongside Now Serving, Estimated Wait progress, and a timely departure recommendation."
          },
          {
            name: "2×2 Patient Quick Links & Profile",
            description: "Direct shortcuts to Booking, Clinics, Queue, and History paired with a structured Health Profile, clinic preferences, and a 4-tab pill bottom navigation."
          }
        ],
        screens: [
          {
            title: "Welcome & Auth",
            description: "Introduces PHC Connect with the branded clinical calendar emblem and clear Create Account and Log in actions for both first-time and returning patients.",
            image: "/assets/aistudio/phc-hifi-1.png"
          },
          {
            title: "Onboarding",
            description: "Communicates the core promise—“Book appointments without long queues”—with a welcoming healthcare illustration, progress indicator, and Next or Skip navigation.",
            image: "/assets/aistudio/phc-hifi-2.png"
          },
          {
            title: "Home",
            description: "Surfaces everything needed before leaving for the clinic: personalized Ikeja greeting, Upcoming Appointment card (#12 Queue · PHC-2026-00125), 2×2 Quick Links, and Live Queue Status.",
            image: "/assets/aistudio/phc-hifi-3.png"
          },
          {
            title: "Booking",
            description: "Organizes visits across Upcoming, Completed, and Cancelled tabs with date timelines, PHC locations (Agege & Ikeja Primary Health Centres), queue numbers, and a floating button to book a new visit.",
            image: "/assets/aistudio/phc-hifi-4.png"
          },
          {
            title: "Queue",
            description: "Delivers transparent real-time queue tracking with live update timestamps, Confirmed booking summary, Current Position (#12) vs. Now Serving (#8), Estimated Wait progress (18 mins · 67%), and a smart departure prompt.",
            image: "/assets/aistudio/phc-hifi-5.png"
          },
          {
            title: "Profile",
            description: "Centralizes patient details alongside an accessible Health Profile (Blood Group, Allergies, Medical Conditions), Preferred Clinic selection, Notification settings, and Location permissions.",
            image: "/assets/aistudio/phc-hifi-6.png"
          }
        ]
      },
      designSystem: {
        intro: "Built a clean, approachable healthcare design system using Manrope across 12 typographic styles, pairing clinical PHC Blue (#3370DB) and Emerald Green (#22985B / #14AE5F) with Reminder Gold (#F7CE02), clear form validation states, loading indicators, and pill bottom navigation components.",
        fontName: "Manrope",
        typography: "Manrope across Bold, Semibold, Medium, and Regular weights (32px H1 down to 14px Body) for crisp clinical readability and clear numeric hierarchy.",
        typeScale: [
          { name: "Manrope (H1)", size: "32px · Semibold" },
          { name: "Manrope (H2)", size: "24px · Semibold" },
          { name: "Manrope (H3)", size: "24px · Medium" },
          { name: "Manrope (H4)", size: "24px · Bold" },
          { name: "Manrope (Button)", size: "20px · Semibold" },
          { name: "Manrope (Body Lg)", size: "20px · Regular" },
          { name: "Manrope (Header Md)", size: "16px · Semibold" },
          { name: "Manrope (Body Md)", size: "16px · Medium / Regular" },
          { name: "Manrope (Header Sm)", size: "14px · Semibold" },
          { name: "Manrope (Body Sm)", size: "14px · Medium / Regular" }
        ],
        colors: [
          { name: "PHC Blue", hex: "#3370DB", role: "Primary actions, active nav pill & brand identity" },
          { name: "Clinical Green", hex: "#22985B", role: "Secondary brand surface & clinic confirmation" },
          { name: "Confirm Emerald", hex: "#14AE5F", role: "Success checks, valid input & active indicators" },
          { name: "Reminder Gold", hex: "#F7CE02", role: "Appointment due toast & alert highlights" }
        ],
        tokensCount: "Manrope Scale & Multi-State Component Kit",
        componentsBuilt: "Reminder Toast, Loading Bars, Buttons, Validated Inputs & 4-Tab Nav",
        image: "/assets/aistudio/image_271a2510.png"
      },
      prototypeTesting: {
        paragraphs: [
          "Two interactive Figma prototypes were built to validate both end-to-end journeys: returning patients checking live queues or managing upcoming appointments, and first-time patients completing onboarding, account setup, and their initial PHC booking.",
          "Usability refinements improved contrast across queue status badges, clarified departure timing recommendations, and streamlined form validation feedback during account creation."
        ],
        links: [
          {
            label: "Existing Users Prototype",
            description: "Explore Home, Upcoming Bookings, Live Queue & Profile",
            url: "https://www.figma.com/proto/qHOAUiIyEtqHORE8WYXBbm/NextGen-FellowsAssignment?node-id=235-2474&p=f&viewport=489%2C145%2C0.04&t=wIXKzeXtbhbgrLkP-0&scaling=scale-down&content-scaling=fixed&starting-point-node-id=2164%3A7404&show-proto-sidebar=1"
          },
          {
            label: "New Users Prototype",
            description: "Walk through Splash, Onboarding, Account Creation & First Booking",
            url: "https://www.figma.com/proto/qHOAUiIyEtqHORE8WYXBbm/NextGen-FellowsAssignment?node-id=235-2474&p=f&viewport=489%2C145%2C0.04&t=wIXKzeXtbhbgrLkP-0&scaling=scale-down&content-scaling=fixed&starting-point-node-id=2126%3A3592&show-proto-sidebar=1"
          }
        ]
      },
      results: {
        metrics: [
          "Replaced blind walk-in waiting with a structured 5-step PHC appointment booking flow",
          "Surfaced live Queue Number, Now Serving, and Estimated Wait right on the Home screen",
          "Built a reusable Manrope component library covering buttons, validated inputs, reminders, and navigation"
        ],
        learnings: "In Nigerian public healthcare interfaces, reducing waiting-room uncertainty through transparent queue status and timely reminders matters just as much as visual polish.",
        takeaways: [
          "Designing for civic healthcare highlighted how much peace of mind comes from simple, transparent status indicators like 'Now Serving', 'Estimated Wait', and appointment reminders.",
          "Keeping the Home screen focused on three clear modules—Upcoming Appointment, Quick Links, and Live Queue—makes the MVP immediately approachable for busy traders and everyday patients."
        ]
      },
      tags: ["Healthtech", "Mobile UX", "Queue Management", "Civic Design", "Figma"],
      accentColor: "#3370DB"
    },
    {
      id: "citrone",
      slug: "citrone",
      title: "Citrone",
      tagline: "Community-First E-Learning & Student Communication Platform",
      category: "EdTech",
      year: "2023",
      client: "EdTech Web & Mobile Platform",
      role: "UI/UX Designer",
      deliverables: "Web and Mobile Design",
      timeline: "2 Months",
      team: "Product Designers, Educators & Engineering Team",
      previewImage: "/assets/aistudio/image_07d206df.png",
      previewFit: "contain",
      previewBg: "#f5f5f7",
      previewDarkBg: "radial-gradient(circle at 50% 35%, rgba(232, 84, 91, 0.38), rgba(74, 24, 36, 0.88) 62%, #1d0e14 100%)",
      previewDarkBorder: "rgba(232, 84, 91, 0.30)",
      summary: "Redesigning a responsive web and mobile e-learning platform to make course resources, assignment submissions, grading feedback, and reminders effortless for students and tutors.",
      overview: "The main objective of Citrone is to help users move beyond traditional methods of learning and provide an automated, community-first online learning experience for both students and tutors.",
      overviewParagraphs: [
        "The main objective of the E-Learning platform is to help users get over traditional methods of learning and make them accustomed to the internet where the resources for their respective courses are easily available. It provides an automated procedure for studying online.",
        "The implementation of this project helps both students and tutors. Citrone is an online learning platform that delivers a community-first learning experience, making it easy for educators to create learning experiences that positively engage students."
      ],
      overviewStructured: {
        challenge: "Active learners struggled with confusing navigation, hidden grades, and a rigid submission process—with 40% of surveyed users unsure how to use the platform properly and unable to edit submissions or get timely grading alerts.",
        solution: "Citrone was redesigned across web and mobile as a calm, community-first learning hub. With instant module resume cards, visual progress rings, assignment retraction and resubmission, and built-in reminders, students and tutors stay effortlessly in sync.",
        userGoal: "Access course materials on the go, get notified the moment work is graded, and manage submissions without friction.",
        impactLabel: "Learning Impact",
        clinicImpact: "Streamline daily study workflows for students and tutors while boosting assignment completion and engagement across devices."
      },
      problem: {
        context: "From our survey we were able to gather a few core problems, some of which are:",
        painPoints: [
          "Some users have difficulty submitting assignments and viewing grades.",
          "The absence of informative feedback leaves them frustrated.",
          "Not being notified when assignments are graded also posed to be a problem, and some users want to be able to edit submissions.",
          "Some others want to be able to set reminders on the platform."
        ],
        userQuote: "“I want to be notified when my assignment is graded, edit submissions when needed, and quickly access my course materials on the go.”"
      },
      define: {
        paragraphs: [
          "The time came to accumulate the information we gathered during the Empathize stage. We analyzed our observations and synthesized them to define the core problems.",
          "After gathering information from our survey, we were able to identify the major and recurring problems some of the users had with the platform. With this discovery, we were able to come up with Personas, Empathy Maps, and User Journey Maps that helped us further establish the problem and come up with different ways to tackle them."
        ]
      },
      research: {
        methodology: "Sent a structured questionnaire to 15 active Citrone users to evaluate usability and assignment submission friction.",
        paragraphs: [
          "We tried to gain an empathetic understanding of the problem we were trying to solve, typically through user research. Empathy is crucial to a human-centred design process such as design thinking because it allows us to set aside our assumptions about the world and gain real insight into our users and their needs.",
          "This marked the very beginning of our design process. After we received the design brief, the first thing we did was carry out a survey. We came up with questions based on the information contained in the design brief, sent this questionnaire to fifteen (15) active users, and used our research findings throughout the project."
        ],
        keyFindings: [
          "40% of surveyed active users reported they did not know how to use Citrone properly, signaling clear navigation and onboarding friction.",
          "A prominent My Recent Activity card with a direct Resume CTA gets students back into active lessons and assignments immediately.",
          "Circular progress rings for Average Performance, Class Attendance, and Assignments Submitted give students instant clarity on standing."
        ],
        surveyCharts: {
          pieTitle: "Do you know how to use Citrone properly?",
          pieResponses: "15 responses",
          pieSlices: [
            { label: "Yes", value: 60, color: "#3b82f6" },
            { label: "No", value: 40, color: "#ef4444" }
          ],
          barTitle: "On a scale 1-10 (1 = extremely difficult, 10 = extremely easy), how do you find the submission process on Citrone?",
          barResponses: "15 responses",
          barData: [
            { label: "1", count: 0, pct: "0%" },
            { label: "2", count: 2, pct: "13.3%" },
            { label: "3", count: 0, pct: "0%" },
            { label: "4", count: 0, pct: "0%" },
            { label: "5", count: 1, pct: "6.7%" },
            { label: "6", count: 5, pct: "33.3%" },
            { label: "7", count: 2, pct: "13.3%" },
            { label: "8", count: 1, pct: "6.7%" },
            { label: "9", count: 3, pct: "20%" },
            { label: "10", count: 1, pct: "6.7%" }
          ]
        }
      },
      personas: [
        {
          name: "Jane Peters",
          firstName: "Jane",
          initials: "JP",
          avatar: janeAvatar,
          accentBg: "#2e2a4a",
          quote: "“I would love to have a seamless navigation through the platform so that I can find course materials on the go.”",
          age: "25",
          occupation: "Data Scientist",
          techAffinity: "High",
          gender: "Female",
          brands: ["Spotify", "Amazon", "Twitter"],
          about: "Jane lives in Lagos, Nigeria and attends her design class online. She gets information on assignments and classes from Citrone.",
          coreNeeds: [
            "Expects to be notified once an assignment is graded",
            "Wants to set reminders before an assignment is due",
            "Wants to be able to edit assignments after submission",
            "Needs an accessible helpdesk on the platform"
          ],
          frustrations: [
            "Finds it difficult to view grades or resubmit assignments",
            "Hard time navigating through the platform",
            "Sometimes faces issues logging in"
          ],
          motivations: [
            "Expects to be notified once an assignment is graded",
            "Wants to get reminders before an assignment is due",
            "Expects improved navigation across modules"
          ],
          goals: [
            "Spend less time navigating through the platform",
            "Chat with tutors and fellow students on Citrone"
          ]
        },
        {
          name: "Susan Philips",
          firstName: "Susan",
          initials: "SP",
          avatar: susanAvatar,
          accentBg: "#2e2a4a",
          quote: "“I want to access course materials on the go and navigate easily across lessons.”",
          age: "28",
          occupation: "Marketer",
          techAffinity: "High",
          gender: "Female",
          brands: ["Nike", "Twitter", "Instagram"],
          about: "Susan is a marketer who lives in Abuja. She learns digital marketing online and uses platforms such as Udemy and Coursera.",
          coreNeeds: [
            "Wants to access course materials on the go",
            "Would like to see if she is active while on the platform",
            "Wants course materials downloadable automatically",
            "Wants to take notes on the platform and export afterwards"
          ],
          frustrations: [
            "Resources can only be accessed on a PC",
            "Finds it hard to navigate through the platform",
            "Dislikes having too many icons cluttering the screen",
            "Unable to download resources easily"
          ],
          motivations: [
            "Wants to change her career path",
            "Move up the corporate ladder"
          ],
          goals: [
            "Take courses seamlessly on the go",
            "Use the app without interruptions"
          ]
        }
      ],
      userFlow: {
        entry: "Landing Page",
        authNodes: ["Sign Up", "Login"],
        hub: "Learner Dashboard",
        branches: [
          {
            number: "1",
            title: "Learn",
            tint: "coral",
            steps: ["Course List", "Course Outline", "Lesson Video and Notes"]
          },
          {
            number: "2",
            title: "Task",
            tint: "amber",
            steps: ["Assignment Brief", "Submission Dropzone", "Success Receipt"]
          },
          {
            number: "3",
            title: "Collaborate",
            tint: "violet",
            steps: ["Cohort Forum", "Threaded Discussion", "Direct Messages"]
          },
          {
            number: "4",
            title: "Track",
            tint: "cyan",
            steps: ["Progress Analytics", "Grades and Feedback", "Certificate"]
          }
        ]
      },
      wireframes: {
        intro: "Using Figma, we translated sketches into low-fidelity wireframes. Then, we improved them by adding a few relevant stock images. At this stage, the wireframes were defined enough for user testing. Based on 2 tests, we made a few iterations and moved on to creating high-fidelity prototypes.",
        screens: [
          { title: "Student Profile & Settings", layout: "profile", labels: ["User Info", "Settings", "Privacy", "Course Details"] },
          { title: "Assignments Overview", layout: "tasks", labels: ["Pending Tasks", "Graded Scores", "Retracted Work", "Resubmit"] },
          { title: "Learner Dashboard", layout: "dashboard", labels: ["Recent Activity", "Course Progress", "Upcoming Schedule", "Modules"] },
          { title: "Notifications & Reminders", layout: "notifications", labels: ["View All 24", "Unread 22", "Graded Alert", "Due Tomorrow"] }
        ]
      },
      solution: {
        strategy: "Based on our research and interviews, we designed solutions for the most highlighted issues in our problem statement such as: resubmit and retract assignments, set reminders and notifications, and access class resources across both web and mobile.",
        features: [
          {
            name: "Instant Module Resume & Assignment Control",
            description: "Highlights recent coursework (Module 12: Prototype Phase 3) with a direct Resume CTA plus the ability to view tutor feedback, retract, and resubmit assignments."
          },
          {
            name: "Visual Course Progress Rings",
            description: "Scannable progress indicators tracking Average Performance, Class Attendance, and Assignments Submitted at a glance."
          },
          {
            name: "Reminders, Notifications & Class Resources",
            description: "Dedicated notifications panel and upcoming schedule view keeping students informed about grading updates, deadlines, and downloadable course content."
          }
        ]
      },
      designSystem: {
        intro: "Using some of the existing style components from the original design, we came up with a style guide that stayed in line with the brand while presenting a fresh new look. Creating a design system also ensured seamless consistency across all web and mobile screens.",
        typography: "Clean modern sans-serif scale from Title Header 1 down to crisp Label and Body tiers.",
        colors: [
          { name: "Citrone Coral", hex: "#f44e5a", role: "Primary CTA, brand mark & progress rings" },
          { name: "Soft Blush", hex: "#fde8ea", role: "Subtle editorial framing & hover fills" },
          { name: "Deep Charcoal", hex: "#1f2937", role: "High-contrast headlines & body copy" },
          { name: "Pure Canvas", hex: "#ffffff", role: "Clean reading & dashboard surface" }
        ],
        tokensCount: "Responsive Web & Mobile Style Guide",
        componentsBuilt: "Buttons, Inputs, Progress Rings, Notifications & Course Cards"
      },
      prototypeTesting: {
        paragraphs: [
          "The designs were made functional by prototyping to give us a clear sense of the users' experience. Iterations were made during this process to ensure a better flow for students and tutors.",
          "After prototyping, we carried out an in-house usability test. We discovered a few interaction friction points and iterated to make adjustments where necessary."
        ],
        liveLink: "https://citrone-redesign-group-a.vercel.app/"
      },
      results: {
        metrics: [
          "Unified student progress tracking, reminders, and assignment resubmission into one cohesive web and mobile experience",
          "Established consistent brand language and reusable Figma style guide across all screens",
          "Validated flows through usability testing and shipped an interactive web prototype"
        ],
        learnings: "Rethinking the problem statements through real user research and competitive analysis led to a practical solution for both learners and tutors.",
        takeaways: [
          "One of the biggest takeaways from this project was rethinking the problem statements and coming up with a product that solves an actual problem, based on user research and competitive analysis.",
          "We were able to develop our problem-solving and collaboration skills while working with people from different technical backgrounds."
        ]
      },
      tags: ["EdTech", "Web & Mobile", "Learning Dashboard", "UI/UX Design", "Figma"],
      accentColor: "#f44e5a"
    },
    {
      id: "sharelet",
      slug: "sharelet",
      title: "Sharelet",
      tagline: "Safe, Affordable & Flexible Shared Short-Term Accommodation Platform",
      category: "Proptech",
      year: "2024",
      client: "Proptech Web Platform",
      role: "UI/UX Designer",
      deliverables: "Web Design",
      timeline: "2 Months",
      team: "Product Design & Web Development",
      previewImage: "/assets/aistudio/image_9a8e3431.png",
      previewFit: "contain",
      previewBg: "#f5f5f7",
      previewDarkBg: "radial-gradient(circle at 50% 35%, rgba(249, 115, 22, 0.38), rgba(76, 36, 14, 0.88) 62%, #1d1109 100%)",
      previewDarkBorder: "rgba(249, 115, 22, 0.30)",
      summary: "Connecting homeowners with travelers through a safe, affordable, and flexible shared accommodation platform with map search, host verification, and transparent booking.",
      overview: "Sharelet is a squatting platform that connects homeowners with travelers, providing a safe, affordable, and flexible alternative to traditional accommodation options.",
      overviewParagraphs: [
        "Sharelet is a squatting platform that connects homeowners with travelers, providing a safe, affordable, and flexible alternative to traditional accommodation options."
      ],
      overviewStructured: {
        challenge: "Young travelers and city commuters face skyrocketing hotel and rental costs while spare rooms sit empty—yet 42.9% of surveyed homeowners hesitate to host due to a fragile trust gap around guest safety, property care, and clear recourse.",
        solution: "Sharelet bridges budget-conscious seekers and protective homeowners through a transparent shared-stay platform. Combining above-the-fold search, interactive neighborhood map discovery, full photo galleries, and ID-verified profiles, it turns hesitation into confident bookings.",
        userGoal: "Find a safe, affordable shared stay I can inspect clearly before arrival—while giving hosts full peace of mind.",
        impactLabel: "Housing Impact",
        clinicImpact: "Unlock affordable short-term stays in convenient neighborhoods while helping homeowners earn extra income safely on their own terms."
      },
      problem: {
        context: "",
        paragraphs: [
          "Finding a safe, decent place to stay shouldn't feel like an impossible uphill battle. Yet for many young people and travelers navigating city life, skyrocketing rent leaves them with few dignified choices. At the same time, countless spare rooms and apartments sit empty.",
          "Homeowners want to share their spaces, but fear holds them back—worrying about who they're letting in, whether their home will be respected, and what recourse they have if things go wrong. Because trust is so fragile, doors stay locked, and people who simply need a place to rest are left stranded."
        ],
        painPoints: [],
        userQuote: "“Finding a safe, decent place to stay within budget shouldn't feel like an uphill battle while spare rooms sit empty.”"
      },
      define: {
        paragraphs: []
      },
      research: {
        methodology: "Surveyed 49 respondents on short-term travel accommodation habits, hosting willingness, and stay frequency.",
        paragraphs: [
          "To design a truly meaningful solution, we needed to step directly into our users' shoes and understand the lived reality of finding short-term housing. Setting aside our own assumptions allowed us to focus on genuine friction points, emotional strain, and unmet needs people experience while on the move."
        ],
        keyFindings: [
          "73.5% of surveyed travelers typically look for budget hotels when traveling, highlighting strong demand for affordable shared alternatives.",
          "While 26.5% are ready to host and 30.6% say maybe, 42.9% remain hesitant—pointing directly to trust, verification, and safety as core design priorities.",
          "Nearly half of respondents (49%) occasionally need temporary accommodation, with another 10.2% needing stays frequently."
        ],
        surveyCharts: {
          donutCharts: [
            {
              title: "When traveling, what type of accommodation do you usually look for?",
              responses: "49 responses",
              slices: [
                { label: "Budget hotels", value: 73.5, color: "#dc3912" },
                { label: "Luxury", value: 8.2, color: "#3366cc" },
                { label: "Hostels", value: 6.1, color: "#ff9900" },
                { label: "Friend's place", value: 6.1, color: "#109618" },
                { label: "Shared rooms / Other", value: 6.1, color: "#990099" }
              ]
            },
            {
              title: "Would you be willing to host a guest in your home for an agreed period of time and a reasonable price?",
              responses: "49 responses",
              slices: [
                { label: "No", value: 42.9, color: "#dc3912" },
                { label: "Maybe", value: 30.6, color: "#ff9900" },
                { label: "Yes", value: 26.5, color: "#3366cc" }
              ]
            },
            {
              title: "How often do you need temporary accommodation or travel?",
              responses: "49 responses",
              slices: [
                { label: "Occasionally", value: 49.0, color: "#ff9900" },
                { label: "Rarely", value: 30.6, color: "#dc3912" },
                { label: "Frequently", value: 10.2, color: "#109618" },
                { label: "Never", value: 6.1, color: "#3366cc" },
                { label: "Always", value: 4.1, color: "#990099" }
              ]
            }
          ]
        }
      },
      personasIntro: [
        "To build a solution that genuinely bridged the trust gap between protective homeowners and stranded seekers, we needed to look beyond cold statistics and step directly into their shoes. We developed distinct personas representing both sides of the Sharelet ecosystem, grounding them in our survey responses and lived user interviews.",
        "Throughout the design process, these personas evolved alongside our research. Whenever we found ourselves making assumptions during feature brainstorming or wireframing, we returned to them as our grounding anchor to validate every design decision."
      ],
      personas: [
        {
          name: "Tomisin",
          firstName: "Tomisin",
          initials: "TM",
          avatar: tomisinAvatar,
          accentBg: "#3d4654",
          quote: "“I need a clean, safe shared apartment within my budget that I can inspect clearly before booking.”",
          age: "25",
          occupation: "Digital Marketing Specialist",
          techAffinity: "High",
          gender: "Female",
          brands: ["Hardworking", "Smart", "Expressive", "Thoughtful"],
          about: "Tomisin is a digital marketer that lives and works in Lagos, Nigeria. She often travels to different cities for business meetings and conferences, opting for shared accommodation as a cheaper alternative to hotels.",
          coreNeeds: [
            "Transparent interior photos and full listing details before arrival",
            "Budget-friendly shared apartments in safe neighborhoods",
            "Fast search by location, check-in/out dates, and guest count"
          ],
          frustrations: [
            "Apartments are either out of place, very poor quality, or too expensive",
            "Hard to find decent accommodation within her budget",
            "Frustrated since she doesn't get to see or inspect the full space until arrival"
          ],
          motivations: [
            "Save money on frequent work and conference trips",
            "Stay in convenient neighborhoods close to business hubs"
          ],
          goals: [
            "Save money",
            "Find a shared apartment within her budget",
            "Live in a safe and convenient neighborhood"
          ]
        },
        {
          name: "Gabriel",
          firstName: "Gabriel",
          initials: "GB",
          avatar: gabrielAvatar,
          accentBg: "#2c4c5b",
          quote: "“I love welcoming guests into a cozy space as long as I can stay in control and feel my home is safe.”",
          age: "35",
          occupation: "Customer Service Executive",
          techAffinity: "Mid",
          gender: "Male",
          brands: ["Ambitious", "Transparent", "Impatient"],
          about: "Gabriel is a Customer Service Executive in Abuja, Nigeria who became a host to supplement his income and meet new people. He enjoys setting his own schedule and providing a welcoming environment for guests.",
          coreNeeds: [
            "Verified guest profiles and clear house rules",
            "Flexible availability calendar he can manage around work",
            "Direct wallet payouts and transparent booking requests"
          ],
          frustrations: [
            "Ensuring the safety and security of his apartment and personal belongings",
            "Balancing his work schedule with the responsibilities of being a host"
          ],
          motivations: [
            "Earn extra income from his spare bedroom",
            "Share local knowledge of Abuja and create positive host experiences"
          ],
          goals: [
            "Make extra income by renting out a spare bedroom in his apartment",
            "Meet new people and make friends through the rental process",
            "Maintain control over the rental process and ensure a good match with renters"
          ]
        }
      ],
      userFlow: {
        entry: "Landing Page",
        authNodes: ["Sign Up", "Log In"],
        hub: "Find Your Perfect Stay",
        branches: [
          {
            number: "1",
            title: "Search & Map",
            tint: "coral",
            steps: ["Search Location & Dates", "Filter Accommodations", "Interactive Map View"]
          },
          {
            number: "2",
            title: "Inspect Stay",
            tint: "amber",
            steps: ["Select Accommodation", "View Photos & Amenities", "Check Availability"]
          },
          {
            number: "3",
            title: "Book & Pay",
            tint: "violet",
            steps: ["Review Total & Rules", "Select Payment Method", "Booking Confirmed"]
          },
          {
            number: "4",
            title: "Profile & Host",
            tint: "cyan",
            steps: ["ID Verifications", "Wallet & Reviews", "List Your Place"]
          }
        ]
      },
      wireframes: {
        intro: "Using Figma, we translated hand-drawn sketches into low-fidelity wireframes. Then, we improved them by adding relevant stock images. At this stage, the wireframes were defined enough for user testing. Based on 2 tests, we made a few iterations and moved on to creating high-fidelity prototypes.",
        screens: [
          { title: "Home & Search Filters", layout: "search-hero", labels: ["Location", "Check-in / Out", "Guest Count", "Search"] },
          { title: "Add Accommodation Details", layout: "tasks", labels: ["Room Type", "Shared Flat", "Bed & Bath", "Price"] },
          { title: "Interactive Map & Listings", layout: "map-list", labels: ["Maitama Pins", "Price Filter", "Saved Heart", "View Flat"] },
          { title: "Profile, Verifications & Wallet", layout: "profile", labels: ["Personal Info", "Verifications", "Wallet", "Reviews"] }
        ]
      },
      solution: {
        strategy: "Based on our research and interviews, we designed end-to-end web solutions addressing affordability, visual transparency, and mutual host-guest trust—including above-the-fold search, interactive neighborhood map exploration, detailed listing & availability views, and dedicated verification and wallet controls.",
        features: [
          {
            name: "Hero Search & Interactive Map Discovery",
            description: "Lets travelers filter by location, check-in/out dates, and guests right from the homepage or browse exact neighborhood pins (such as Maitama) alongside listing cards."
          },
          {
            name: "Detailed Listing, Availability & Host Trust",
            description: "Combines multi-photo galleries, amenities, live availability calendars, transparent NGN pricing breakdowns, host profiles, and clear 'Things to know' rules."
          },
          {
            name: "Profile, Verifications, Wallet & Reviews",
            description: "Gives both guests and hosts a unified account hub to manage identity verifications, payment methods, reviews, and privacy settings."
          }
        ]
      },
      designSystem: {
        intro: "We built a warm, trustworthy style guide anchored by Sharelet's energetic primary orange (#FC7300), crisp semantic state colors, a 9-step neutral scale, and the clean geometric elegance of Raleway typography.",
        fontName: "Raleway",
        typography: "Raleway across Bold, SemiBold, Medium, and Regular weights from Heading 1 (24px) down to Caption (10px).",
        typeScale: [
          { name: "Heading 1", size: "24 px" },
          { name: "Heading 2", size: "20 px" },
          { name: "Body - Large", size: "18 px" },
          { name: "Body - Regular", size: "16 px" },
          { name: "Body - Small", size: "14 px" },
          { name: "Caption", size: "10 px" },
          { name: "BUTTON", size: "16 px" }
        ],
        colors: [
          { name: "Primary Orange", hex: "#FC7300", role: "Primary CTA, brand logo & active nav" },
          { name: "Success Cyan", hex: "#0CC6F9", role: "Booking & verification confirmations" },
          { name: "Warning Gold", hex: "#FFCB11", role: "Availability & policy notices" },
          { name: "Error Coral", hex: "#F53434", role: "Validation & critical alerts" }
        ],
        stateColors: [
          { name: "Info", hex: "#66E532" },
          { name: "Success", hex: "#0CC6F9" },
          { name: "Warning", hex: "#FFCB11" },
          { name: "Error", hex: "#F53434" }
        ],
        neutrals: [
          { name: "Gray 1", hex: "#1F1F1F" },
          { name: "Gray 2", hex: "#3E3E3E" },
          { name: "Gray 3", hex: "#5D5D5D" },
          { name: "Gray 4", hex: "#7C7C7C" },
          { name: "Gray 5", hex: "#9B9B9B" },
          { name: "Gray 6", hex: "#BABABA" },
          { name: "Gray 7", hex: "#D9D9D9" },
          { name: "White", hex: "#FEFFFC" },
          { name: "Black", hex: "#050709" }
        ],
        tokensCount: "Primary, 4 State Colors & 9-Step Neutral Scale",
        componentsBuilt: "Floating Search Bar, Map Split View, Availability Calendar & Account Hub"
      },
      prototypeTesting: {
        paragraphs: [
          "We prototyped the end-to-end discovery, map exploration, property booking, and account verification flows in Figma to evaluate how effectively the interface addressed both seeker speed and homeowner trust.",
          "Iterations tightened visual spacing across the search bar, clarified booking total breakdowns, and made verification badges unmistakable on host profiles."
        ]
      },
      results: {
        metrics: [
          "Grounded every major feature in insights from 49 survey respondents across travelers and prospective hosts",
          "Bridged the host-guest trust gap through clear ID verifications, reviews, house rules, and transparent pricing",
          "Created a complete Raleway design system covering search, interactive maps, listing details, and user wallet screens"
        ],
        learnings: "Two-sided housing marketplaces live or die on trust—giving both guests and homeowners clear verification, transparency, and control turns hesitation into confident bookings.",
        takeaways: [
          "Listening closely to both sides of the accommodation ecosystem revealed that affordability alone isn't enough—bridging the fragile trust gap between travelers and homeowners is what makes shared stays viable.",
          "Validating sketches through two rounds of low-fidelity testing before scaling into the Raleway design system kept the full web experience cohesive across search, map view, booking details, and account management."
        ]
      },
      tags: ["Proptech", "Web Design", "Marketplace UX", "User Research", "Figma"],
      accentColor: "#FC7300"
    },
    {
      id: "tema-portfolio",
      slug: "tema-portfolio",
      title: "Tema Portfolio",
      tagline: "Minimal Mobile-First Portfolio for Tema Digital Designs",
      category: "Web Design",
      year: "2024",
      client: "Tema Digital Designs",
      role: "UI/UX Designer",
      deliverables: "Responsive Web Design",
      timeline: "3 Weeks",
      team: "Solo Design Engagement",
      previewImage: "/assets/aistudio/image_e25aad9c.png",
      previewFit: "cover",
      previewBg: "#ececed",
      ctaLabel: "Visit Live Site",
      liveSiteUrl: "https://tema-portfolios.netlify.app/",
      summary: "Designing a clean, mobile-first digital design portfolio that showcases studio work through bold framed project cards, theme switching, and restrained typography.",
      overview: "Creative studios and independent digital designers need portfolios that put the work itself in the spotlight without distracting chrome. For Tema Digital Designs, the portfolio experience was crafted around crisp mobile-first responsiveness, a streamlined header with theme switching and menu access, and spacious rounded project showcase cards.",
      overviewParagraphs: [
        "The main objective of Tema Portfolio was to craft an editorial, mobile-first web showcase for Tema Digital Designs where diverse client projects—from fintech apps like MySmeApp to bold dark brand visuals—can shine without interface clutter.",
        "Through generous whitespace, subtle monospace headings, light/dark theme flexibility, and full-width rounded project frames, prospective clients can review studio craft effortlessly on any screen."
      ],
      overviewStructured: {
        challenge: "Creative studio links are usually opened first on mobile from LinkedIn, email, or WhatsApp—yet heavy headers, cramped thumbnails, and clashing card frames distract prospective clients before they can appreciate the work itself.",
        solution: "Tema Portfolio is a restrained, mobile-first web showcase for Tema Digital Designs. Through generous whitespace, a minimal top bar with light/dark theme switching, and full-width rounded project cards, every client piece stands out with gallery-like clarity.",
        userGoal: "Let prospective clients evaluate real studio craft within seconds—on any screen, without visual clutter.",
        impactLabel: "Brand Impact",
        clinicImpact: "Elevate studio positioning across contrasting fintech and brand projects while making mobile inquiries effortless."
      },
      problem: {
        context: "When evaluating how clients and recruiters review creative portfolios on mobile devices, several usability issues stood out:",
        painPoints: [
          "Heavy navigation headers and oversized banners delay visitors from seeing actual project work.",
          "Cramped multi-column mobile thumbnails strip away visual detail from UI and branding pieces.",
          "Inconsistent card containers clash when displaying bright fintech products alongside dark brand concepts.",
          "Lack of comfortable reading modes makes extended portfolio reviews tiring in low-light settings."
        ],
        userQuote: "“Let the projects speak immediately—clean framing, effortless scrolling, and zero visual clutter on mobile.”"
      },
      define: {
        paragraphs: [
          "We distilled the studio portfolio down to its highest-value content: clear studio identity, instant access to featured works, and frictionless navigation.",
          "This guided our visual hierarchy, mobile-first card proportions, and adaptive light/dark presentation system."
        ]
      },
      research: {
        methodology: "Focused on mobile reading ergonomics, thumb-friendly navigation controls, and visual pacing between contrasting project showcases.",
        paragraphs: [
          "Most studio links are first opened directly from LinkedIn, WhatsApp, or email on a smartphone. Our research centered on first-impression pacing and how quickly a visitor can evaluate work quality on mobile.",
          "By stripping away superfluous decorative sections and leading directly into framed Works cards, visitors connect with the studio's craft right away."
        ],
        keyFindings: [
          "A minimal top bar combining the Tema digital Designs wordmark, theme toggle, and hamburger menu maximizes vertical canvas for work.",
          "A centered monospace Works section title adds subtle editorial craft without overwhelming the cards below.",
          "Generously rounded, full-width project showcase cards let diverse client pieces—from fintech apps like MySmeApp to dark creative identities—stand out cleanly."
        ],
        discoveryFocus: [
          { label: "Mobile-First Visual Impact", focus: "Full-width rounded showcase cards", percent: 94 },
          { label: "Restrained Studio Chrome", focus: "Minimal top bar with theme toggle & menu", percent: 89 },
          { label: "Editorial Type Pacing", focus: "Monospace headings paired with crisp sans", percent: 87 }
        ]
      },
      personas: [
        {
          name: "David Osei",
          firstName: "David",
          initials: "DO",
          avatar: davidAvatar,
          accentBg: "#1f2937",
          quote: "“When I open a designer's link on my phone, I want to see real project visuals within seconds.”",
          age: "33",
          occupation: "Startup Founder",
          techAffinity: "High",
          gender: "Male",
          brands: ["Linear", "Figma", "LinkedIn"],
          about: "David is building a fintech product in West Africa and reviews design studio portfolios on mobile while shortlisting partners.",
          coreNeeds: [
            "Immediate access to finished project visuals",
            "Clean, fast-loading mobile layout",
            "Clear way to open menu and reach out"
          ],
          frustrations: [
            "Portfolios overloaded with slow gimmicky animations",
            "Tiny thumbnails that hide real UI craft",
            "Hard-to-find navigation on small screens"
          ],
          motivations: [
            "Judge visual polish and product versatility quickly",
            "Hire a studio with clean, modern design sensibility"
          ],
          goals: [
            "Review 3–4 showcase pieces effortlessly on mobile",
            "Contact the studio directly once impressed"
          ]
        },
        {
          name: "Seyi Balogun",
          firstName: "Seyi",
          initials: "SB",
          avatar: seyiAvatar,
          accentBg: "#27272a",
          quote: "“A portfolio should frame wildly different client brands with calm consistency.”",
          age: "27",
          occupation: "Creative Director",
          techAffinity: "High",
          gender: "Female",
          brands: ["Behance", "Read.cv", "Instagram"],
          about: "Seyi scouts digital designers for collaborative brand and product sprints, paying close attention to typography and layout restraint.",
          coreNeeds: [
            "Neutral framing that respects each project's own brand palette",
            "Thoughtful typographic detail and spacing",
            "Comfortable light and dark viewing options"
          ],
          frustrations: [
            "Cluttered portfolio templates where chrome overpowers the work",
            "Inconsistent padding and broken mobile alignment",
            "Harsh white screens when browsing portfolios at night"
          ],
          motivations: [
            "Spot designers with strong editorial taste and attention to detail",
            "Evaluate both product UI and visual identity range"
          ],
          goals: [
            "Browse projects smoothly without distraction",
            "Bookmark standout designers for upcoming client briefs"
          ]
        }
      ],
      userFlow: {
        entry: "Portfolio URL",
        authNodes: ["Light Mode", "Dark Mode"],
        hub: "Studio Home & Works",
        branches: [
          {
            number: "1",
            title: "Works",
            tint: "coral",
            steps: ["Browse Cards", "Inspect Visuals", "Open Project"]
          },
          {
            number: "2",
            title: "Navigation",
            tint: "amber",
            steps: ["Tap Menu Icon", "Jump Sections", "About Studio"]
          },
          {
            number: "3",
            title: "Theme",
            tint: "violet",
            steps: ["Toggle Theme", "Adaptive Canvas", "Readable Contrast"]
          },
          {
            number: "4",
            title: "Inquiry",
            tint: "cyan",
            steps: ["View Contact", "Select Channel", "Start Project"]
          }
        ]
      },
      wireframes: {
        intro: "We mapped mobile-first wireframes in Figma to dial in header proportions, card aspect ratios, and generous vertical margins before polishing the final editorial gallery.",
        screens: [
          { title: "Mobile Works Feed", layout: "gallery", labels: ["Studio Header", "Works Heading", "Featured Card 1", "Featured Card 2"] },
          { title: "Menu Overlay", layout: "notifications", labels: ["Works", "About", "Services", "Contact"] },
          { title: "Project Detail View", layout: "dashboard", labels: ["Hero Visual", "Overview", "Gallery", "Next Work"] },
          { title: "Contact & Links", layout: "profile", labels: ["Studio Bio", "Email", "Socials", "Inquiry"] }
        ]
      },
      solution: {
        strategy: "We created a calm, gallery-inspired mobile-first portfolio pairing a minimalist studio header, centered monospace Works heading, theme switcher, and generously rounded project cards.",
        features: [
          {
            name: "Minimal Studio Header",
            description: "Pairs the Tema digital Designs identity with an accessible theme switcher and clean menu trigger."
          },
          {
            name: "Editorial Works Gallery",
            description: "Full-width rounded project cards framed with generous breathing room so each client visual commands focus."
          },
          {
            name: "Adaptive Light & Dark Framing",
            description: "Neutral canvas tones designed to showcase both bright product interfaces and dark brand concepts seamlessly."
          }
        ]
      },
      designSystem: {
        intro: "Built on disciplined monochromatic restraint, the design system lets client artwork supply the color while typography and rounded geometry hold the experience together.",
        typography: "Clean geometric sans-serif paired with subtle monospace section headers for an editorial studio feel.",
        colors: [
          { name: "Gallery White", hex: "#ffffff", role: "Primary portfolio canvas" },
          { name: "Studio Ink", hex: "#111827", role: "Wordmark, icons & headings" },
          { name: "Neutral Stone", hex: "#e5e7eb", role: "Subtle framing & card separation" },
          { name: "Slate Muted", hex: "#6b7280", role: "Secondary labels & metadata" }
        ],
        tokensCount: "Minimal Editorial Web System",
        componentsBuilt: "Responsive Studio Header, Theme Toggle, Monospace Headings & Showcase Cards"
      },
      prototypeTesting: {
        paragraphs: [
          "The mobile and responsive views were prototyped in Figma to verify scrolling rhythm, thumb-zone ergonomics for the top menu and theme toggle, and visual pacing between contrasting project cards.",
          "Refinements fine-tuned card corner radii and vertical gaps so every project preview feels framed like an exhibition piece."
        ],
        liveLink: "https://tema-portfolios.netlify.app/"
      },
      results: {
        metrics: [
          "Mobile-first gallery layout giving every featured project full visual clarity",
          "Streamlined top navigation keeping client focus directly on the Works showcase",
          "Built-in theme toggle architecture supporting both light and dark viewing preferences"
        ],
        learnings: "Restraint is a superpower in portfolio design—generous margins, clear framing, and simple navigation let diverse client projects shine together.",
        takeaways: [
          "Designing Tema Portfolio reaffirmed that quiet, disciplined framing elevates client work far more effectively than heavy UI chrome.",
          "Prioritizing mobile ergonomics first ensured the portfolio looks effortless wherever prospective clients open it."
        ]
      },
      tags: ["Web Design", "Portfolio", "Mobile-First", "Editorial UI", "Figma"],
      accentColor: "#18181b"
    },
    {
      id: "peti",
      slug: "peti",
      title: "Peti",
      tagline: "Connecting pet owners with trusted, caring pet sitters",
      category: "Pet Care",
      year: "2023",
      client: "Peti — Pet Caregiver App",
      role: "UI/UX & Product Designer",
      deliverables: "Mobile UX Flows, Colour & Typography System, Onboarding, Booking & Chat UI",
      timeline: "4 Weeks",
      team: "Solo Product Designer",
      previewImage: "/assets/aistudio/image_584af95e.png",
      previewBg: "#f5efe6",
      previewDarkBg: "radial-gradient(circle at 50% 35%, rgba(210, 164, 92, 0.42), rgba(82, 54, 20, 0.88) 62%, #1e150a 100%)",
      previewDarkBorder: "rgba(210, 164, 92, 0.34)",
      previewFit: "contain",
      summary: "A mobile pet caregiver app that connects pet owners with verified local sitters through transparent hourly rates, effortless booking, and real-time messaging.",
      overview: "Peti is a pet caregiver app that connects pet owners with caring pet sitters. By submitting a request, pet owners can easily connect with trusted caregivers who are passionate about providing excellent care for pets.",
      overviewParagraphs: [
        "Peti is a pet caregiver app that connects pet owners with caring pet sitters. By submitting a request, pet owners can easily connect with trusted caregivers who are passionate about providing excellent care for pets.",
        "Designed around warmth, trust, and everyday simplicity, the mobile experience brings sitter discovery, verified caregiver profiles, flexible booking with pick-up/drop-off options, real-time messaging, and dedicated pet profiles into one cohesive product."
      ],
      overviewStructured: {
        challenge: "Busy pet owners often struggle to find trustworthy, vetted caregivers when traveling or working long hours—relying on scattered referrals, unclear pricing, and stressful last-minute arrangements.",
        solution: "Peti is a pet caregiver app that connects pet owners with caring, verified sitters. By browsing nearby caregivers, reviewing experience and ratings, submitting a structured booking request, and chatting directly in-app, pet owners get dependable care with complete peace of mind.",
        userGoal: "Connect easily with trusted, passionate pet sitters nearby and book reliable care without guesswork.",
        impactLabel: "Product Impact",
        clinicImpact: "Streamlines sitter discovery, transparent hourly/daily pricing, real-time communication, and personalized pet profiles inside one warm, approachable mobile app."
      },
      problem: {
        context: "Pet owners treat their pets like family, yet finding dependable short-term care remains fragmented and anxiety-inducing. Owners worry about caregiver trustworthiness, hidden fees, handoff logistics, and communicating special feeding or walking routines.",
        paragraphs: [
          "Leaving a pet with someone new requires a high level of confidence. Traditional word-of-mouth referrals rarely provide upfront pricing, verified credentials, clear availability windows, or structured ways to share a pet's unique care requirements.",
          "Peti was designed to eliminate that friction—making caregiver verification, transparent rates, distance, reviews, and direct chat immediately accessible before a booking is confirmed."
        ],
        painPoints: [
          "Difficulty verifying whether a local pet sitter is experienced and trustworthy",
          "Unclear hourly or daily pricing and unexpected pick-up/drop-off fees",
          "No structured way to share a pet's age, weight, walking schedule, or special instructions",
          "Fragmented communication across phone calls and external messaging apps"
        ],
        userQuote: "“I want to see a sitter's experience, ratings, and rates upfront—and message them directly before trusting them with my dog.”"
      },
      define: {
        paragraphs: [
          "To make Peti feel both dependable and emotionally welcoming, I focused on a warm visual identity anchored by earthy ochre tones (#B47A2E and #D2A45C), friendly Montserrat typography, and photography-led sitter cards.",
          "The architecture centers on five primary bottom-navigation pillars—Home, Search, Booking, Message, and My Profile—so pet owners can move seamlessly from discovering a featured sitter to confirming a scheduled stay and messaging them in real time."
        ]
      },
      research: {
        methodology: "Competitive analysis of pet care marketplaces combined with user journey mapping for urban pet owners in Lagos looking for trusted boarding, daycare, and walking support.",
        paragraphs: [
          "Reviewing how urban pet owners currently arrange care revealed that trust signals—verification badges, years of experience, proximity (distance in km), ratings, and real photos—carry the highest weight during sitter selection.",
          "Owners also emphasized the convenience of toggling pick-up and drop-off services, selecting multiple saved pets during checkout, and keeping active booking details (cancel, reschedule, call, or message) one tap away."
        ],
        keyFindings: [
          "Trust signals (Verified badge, star rating, distance, and years of experience) must appear immediately on sitter cards and detail headers",
          "Pet owners prefer transparent per-hour/per-day rates with a clear Payment Summary before tapping Book Now",
          "Built-in real-time chat with voice and video call options reassures owners before and during a booking",
          "Dedicated Pet Profiles (weight, height, colour, temperament, and walking routines) save owners from repeating care instructions"
        ],
        discoveryFocus: [
          { label: "Sitter Verification & Trust Signals", focus: "Ratings, experience & reviews", percent: 94 },
          { label: "Fast Discovery & Transparent Rates", focus: "Hourly/daily pricing upfront", percent: 88 },
          { label: "Flexible Booking & Pet Profiles", focus: "Pick/drop toggle & pet specs", percent: 84 },
          { label: "Direct Real-Time Communication", focus: "In-app chat, voice & video", percent: 80 }
        ]
      },
      personas: [
        {
          name: "Olamide Folake",
          firstName: "Olamide",
          initials: "OF",
          avatar: olamideAvatar,
          accentBg: "#B47A2E",
          quote: "“My dogs Rex and Roxy are family—I need a verified sitter nearby who knows their routine and keeps me updated.”",
          age: "29",
          occupation: "Marketing Lead & Dog Owner",
          techAffinity: "High",
          gender: "Female",
          brands: ["Instagram", "Uber", "Airbnb"],
          about: "Olamide lives in Lagos with her two dogs, Rex and Roxy. Between work trips and long office days, she needs a dependable, verified caregiver within a few kilometers of her neighborhood.",
          coreNeeds: [
            "Browse verified local sitters with clear hourly/daily rates",
            "Save profiles for both Rex and Roxy so care details attach automatically",
            "Option for sitter pick-up and drop-off on busy workdays"
          ],
          frustrations: [
            "Unverified contacts with no reviews or transparent availability hours",
            "Repeating pet weight, diet, and walking instructions over text every time",
            "No easy way to reschedule if travel plans shift"
          ],
          motivations: [
            "Ensure her pets receive warm, attentive care while she is away",
            "Build a go-to shortlist of trusted local caregivers"
          ],
          goals: [
            "Find and book a vetted sitter within 5 minutes",
            "Message or call the sitter directly from the confirmed booking screen"
          ]
        },
        {
          name: "John Adeyemi",
          firstName: "John",
          initials: "JA",
          avatar: johnAvatar,
          accentBg: "#8B5E22",
          quote: "“I love discovering pet health articles and connecting with a community of fellow animal lovers right where I book sitters.”",
          age: "34",
          occupation: "Software Consultant & First-Time Pet Owner",
          techAffinity: "High",
          gender: "Male",
          brands: ["Spotify", "Bolt", "Medium"],
          about: "John recently adopted a puppy in Lagos and wants both practical guidance on pet health/bonding and trustworthy weekend sitters nearby.",
          coreNeeds: [
            "Curated featured sitters right on the Home screen",
            "Bite-sized Pet Health and Pet Bonding articles",
            "Quick comparison of sitter availability, services, and distance"
          ],
          frustrations: [
            "Cluttered directories that feel transactional instead of pet-friendly",
            "Not knowing what questions to ask a sitter before booking",
            "Hidden service fees appearing only after entering payment details"
          ],
          motivations: [
            "Learn best practices for raising a healthy, happy pet",
            "Connect with experienced sitters who genuinely love animals"
          ],
          goals: [
            "Explore community tips and featured sitters in one place",
            "Schedule short 1–2 hour sessions before booking overnight stays"
          ]
        }
      ],
      userFlow: {
        intro: "The end-to-end Peti flow guides pet owners from photographic onboarding and social/email sign-in into five focused tabs—connecting discovery, sitter inspection, structured booking, real-time messaging, and pet profile management.",
        entry: "Splash & Walkthrough",
        authNodes: ["Get Started / Sign Up", "Log In / Social Auth"],
        hub: "Peti Home Screen",
        branches: [
          {
            number: "1",
            title: "Discover & Filter",
            tint: "amber",
            steps: ["Featured Sitters", "Search / Find Sitter", "View Sitter Details"]
          },
          {
            number: "2",
            title: "Book Care",
            tint: "coral",
            steps: ["Date & Time", "Pick & Drop + Pet", "Confirm Booking"]
          },
          {
            number: "3",
            title: "Message & Call",
            tint: "cyan",
            steps: ["Message Inbox", "Real-Time Chat", "Voice / Video Call"]
          },
          {
            number: "4",
            title: "Owner & Pets",
            tint: "violet",
            steps: ["My Profile", "Add / View Pet", "Account Settings"]
          }
        ]
      },
      wireframes: {
        intro: "Early mobile wireframes mapped out the onboarding flow, sign-in structure, 5-tab navigation architecture, 2-column sitter grid density, sitter details, and pet profile layouts before layering Peti's warm ochre palette and photography.",
        sheetLayout: true,
        screens: [
          {
            title: "Splash & Onboarding Flow",
            layout: "mobile-grid",
            labels: ["Splash Screen", "Onboarding 01", "Onboarding 02"],
            image: "/assets/aistudio/image_e58ebebe.png"
          },
          {
            title: "Sign In, Home & Sitter Grid",
            layout: "dashboard",
            labels: ["Authentication", "Featured Sitters & Banner", "2-Column Sitter Grid"],
            image: "/assets/aistudio/image_323a3747.png"
          },
          {
            title: "Sitter Details & Pet Profile",
            layout: "profile",
            labels: ["Sitter Bio & Services", "Booking CTA", "Pet Profile & Actions"],
            image: "/assets/aistudio/image_4c74c0b6.png"
          }
        ]
      },
      designSystem: {
        intro: "Peti's visual system combines earthy caramel ochre (#B47A2E) and soft sand (#D2A45C) with deep espresso ink (#1D1100) and airy #F8F8F8 surfaces—evoking warmth, trust, and approachability across every screen.",
        fontName: "Montserrat",
        typography: "Montserrat (Regular, Semibold, Bold) provides friendly geometric proportions and strong mobile scannability across sitter names, hourly pricing, booking summaries, and chat threads.",
        typeScale: [
          { name: "Display / Title", size: "28px Bold" },
          { name: "Section Heading", size: "20px Bold" },
          { name: "Card Title & Price", size: "15px Semibold" },
          { name: "Body Copy", size: "14px Regular" },
          { name: "Meta & Tab Labels", size: "11px Semibold" }
        ],
        colors: [
          { name: "Peti Ochre", hex: "#B47A2E", role: "Primary brand mark, primary buttons & active states" },
          { name: "Warm Sand", hex: "#D2A45C", role: "Secondary highlights, banners & soft accents" },
          { name: "Espresso Ink", hex: "#1D1100", role: "Primary headings & high-contrast typography" },
          { name: "Soft Canvas", hex: "#F8F8F8", role: "Clean mobile backgrounds & card surfaces" },
          { name: "Neutral Slate", hex: "#808080", role: "Secondary metadata, timestamps & inactive icons" }
        ],
        tokensCount: "5 Core Brand Swatches · Montserrat Type Scale",
        componentsBuilt: "Sitter Cards, Verified Badges, Booking Summary, Chat Bubbles, Pet Profile Cards & 5-Tab Bar",
        image: "/assets/aistudio/peti/slide_2.png"
      },
      solution: {
        strategy: "Every screen in Peti balances emotional warmth with clear decision-making cues—guiding pet owners smoothly from onboarding and sitter discovery through verified details, customizable bookings, real-time messaging, and personalized pet profiles.",
        features: [
          {
            name: "Trust-First Sitter Discovery",
            description: "Featured sitters on Home and a filterable 2-column Find Sitter grid highlight verified badges, ratings, distance, and hourly rates at a glance."
          },
          {
            name: "Flexible, Transparent Booking",
            description: "Owners pick dates and durations, toggle Pick and Drop pet service, attach saved pet profiles, add special instructions, and review total cost upfront."
          },
          {
            name: "Real-Time Chat & Pet Profiles",
            description: "Built-in messaging with voice/video calls keeps sitters and owners connected, while rich Pet Profiles store weight, height, colour, and personality notes."
          }
        ],
        screens: [
          {
            title: "Walk Through Screens",
            description: "Full-bleed photography onboarding introduces Peti's community and sitter network with clear Skip, Next/Previous, Get Started, and Sign In actions.",
            image: "/assets/aistudio/peti/screen_onboarding.png"
          },
          {
            title: "Log In & Sign Up",
            description: "Clean email/phone and social authentication (Facebook, Twitter, Google) with frictionless switching between existing login and new account creation.",
            image: "/assets/aistudio/peti/screen_auth.png"
          },
          {
            title: "Home Screen",
            description: "Central hub surfacing location-aware Featured Pet Sitters, an animal enthusiasts community callout, Top Articles on Pet Health and Bonding, and quick tab navigation.",
            image: "/assets/aistudio/peti/screen_home.png"
          },
          {
            title: "Search / Find Sitter",
            description: "Filterable 2-column sitter directory displaying caregiver photos, verified badges, 4.5★ ratings, hourly pricing, bookmarking, and direct Book Now buttons.",
            image: "/assets/aistudio/peti/screen_search.png"
          },
          {
            title: "Sitter Details",
            description: "One-stop caregiver profile detailing daily rate, years of experience, distance, open hours, expandable Verified/Services/Reviews sections, location, and direct contact.",
            image: "/assets/aistudio/peti/screen_sitter_details.png"
          },
          {
            title: "Booking & Confirmation",
            description: "Structured booking form with date/time slots, Pick and Drop toggle, special instructions, pet selector, transparent Payment Summary, and Confirmed booking management.",
            image: "/assets/aistudio/peti/screen_booking.png"
          },
          {
            title: "Message / Chat",
            description: "Real-time inbox with unread badges and caregiver tags paired with a direct 1-on-1 chat thread supporting attachments, voice notes, audio, and video calls.",
            image: "/assets/aistudio/peti/screen_chat.png"
          },
          {
            title: "Profile, Settings & Pet Card",
            description: "Editable owner profile with linked pets (+ Add pet), clean Account Settings list, and dedicated Pet Profiles capturing weight, height, colour, and bio.",
            image: "/assets/aistudio/peti/screen_profile.png"
          }
        ]
      },
      prototypeTesting: {
        paragraphs: [
          "The complete Peti mobile concept was crafted in Figma and published as a visual case study on Behance, walking through the colour palette, Montserrat typography system, onboarding walkthrough, authentication flow, and core booking experience.",
          "Iterating on the Sitter Details and Booking screens refined the balance between trust indicators and quick actions—ensuring pet owners can verify credentials, review total pricing, and confirm or reschedule care without visual clutter."
        ],
        links: [
          {
            label: "View Full Behance Case Study",
            description: "Explore the complete Peti visual presentation and screens on Behance.",
            url: "https://www.behance.net/gallery/171470975/PETI"
          }
        ]
      },
      results: {
        metrics: [
          "Complete end-to-end mobile UX covering onboarding, discovery, booking, chat, and pet profiles",
          "Cohesive 5-colour warm ochre palette (#B47A2E / #D2A45C) paired with Montserrat type hierarchy",
          "Published visual case study on Behance showcasing 12+ crafted mobile screens"
        ],
        learnings: "Designing for pet care is ultimately designing for emotional trust—warm color restraint, clear verification cues, and upfront pricing make booking a sitter feel effortless.",
        takeaways: [
          "Surfacing verification badges, experience, and transparent rates right on sitter cards removes hesitation early in the funnel.",
          "Pairing structured booking details (Pick & Drop toggle, saved pets, clear payment summary) with real-time chat closes the trust gap between pet owners and caregivers."
        ]
      },
      tags: ["Pet Care", "Mobile App", "Marketplace UI", "Design System", "Figma"],
      accentColor: "#B47A2E"
    }
  ] as Project[],

  designCapabilities: [
    {
      title: "Product Discovery & Research",
      description: "I uncover real user needs, clarify core product problems, and analyze competing products to identify clear opportunities before designing solutions.",
      tools: ["User Research", "Problem Definition", "Competitive Benchmarking"]
    },
    {
      title: "User Flows & UX Design",
      description: "I structure digital experiences by organizing information, mapping user journeys, and creating wireframes that make products intuitive and easy to navigate.",
      tools: ["User Flows", "Wireframing", "Information Architecture"]
    },
    {
      title: "UI Design & Design Systems",
      description: "I design clean, accessible interfaces in Figma using consistent typography, spacing, and reusable components to build scalable visual systems.",
      tools: ["Visual Design", "Figma", "UI Components"]
    },
    {
      title: "Prototyping & Interaction",
      description: "I turn static screens into realistic Figma prototypes to demonstrate navigation, test interactions, and communicate intended behavior clearly.",
      tools: ["Interactive Prototypes", "Interaction Design", "Figma"]
    },
    {
      title: "Usability & Design Iteration",
      description: "I evaluate design decisions, gather feedback across project stages, identify usability friction, and refine interfaces to improve overall clarity.",
      tools: ["Design Reviews", "Feedback", "Iteration"]
    },
    {
      title: "Developer Collaboration",
      description: "I organize Figma files, document interaction specifications, and work closely with developers to ensure designs are built accurately and smoothly.",
      tools: ["Design Handoff", "UI Specifications", "Team Collaboration"]
    }
  ],

  recruiterQuickSnapshot: {
    targetRoles: [
      "Product Designer",
      "UI/UX Designer",
      "Junior / Mid Product Designer",
      "Design Systems Designer"
    ],
    experienceSummary: "2 years of experience in UI/UX and product design, spanning fintech, healthtech, agritech, edtech, and proptech.",
    keyDifferentiator: "Degree in Mathematics from Lagos State University — brings rare analytical depth, structured combinatorial logic, and relentless edge-case consideration to product teams.",
    locationPreference: "Based in Lagos, Nigeria (WAT / GMT+1). Available for remote roles worldwide, hybrid, and contract engagements.",
    availability: "Available immediately for full-time or contract roles.",
    contactEmail: "martinsotuya1997@gmail.com",
    linkedin: "https://www.linkedin.com/in/otuya-martins"
  },

  playgroundItems: [
    {
      id: "rida-redesign",
      title: "Rida — Rider App Redesign",
      category: "Mobile UI",
      year: "2026",
      summary: "Reimagined the Rida rider experience with faster destination entry, clearer fare previews, and calmer live arrival tracking.",
      previewImage: "/assets/aistudio/rida_preview.png",
      image: "/assets/aistudio/image_f093a808.png",
      screens: [
        { src: "/assets/aistudio/playground/rida_screen_1.png", alt: "Rida splash screen", fit: "cover" },
        { src: "/assets/aistudio/playground/rida_screen_2.png", alt: "Rida push notification onboarding", fit: "cover" },
        { src: "/assets/aistudio/playground/rida_screen_3.png", alt: "Rida location permission prompt", fit: "cover" },
        { src: "/assets/aistudio/playground/rida_screen_4.png", alt: "Rida home services and recent trips", fit: "cover" },
        { src: "/assets/aistudio/playground/rida_screen_5.png", alt: "Rida destination search", fit: "cover" },
        { src: "/assets/aistudio/playground/rida_screen_6.png", alt: "Rida live driver arrival notification", fit: "cover" },
        { src: "/assets/aistudio/playground/rida_screen_7.png", alt: "Rida active trip tracking", fit: "cover" },
        { src: "/assets/aistudio/playground/rida_screen_8.png", alt: "Rida trip details and fare breakdown", fit: "cover" }
      ],
      previewScreenIndices: [3, 4, 5],
      imageFit: "cover",
      imagePosition: "center",
      lightboxMode: "pan-x",
      screenCountLabel: "8-Screen Flow",
      accentBg: "#444444"
    },
    {
      id: "agrisense-website",
      title: "AgriSense Website",
      category: "Web Design",
      year: "2026",
      summary: "Designed the marketing site to explain AI crop diagnostics, local weather alerts, and direct farm-to-buyer trading at a glance.",
      image: "/assets/aistudio/image_734a0158.png",
      imageFit: "cover",
      imagePosition: "top",
      lightboxMode: "scroll-y",
      screenCountLabel: "Full-Page Site"
    },
    {
      id: "fintech-offline-transfer",
      title: "Phone-Number Transfer Flow",
      category: "Fintech UI",
      year: "2026",
      summary: "Send money securely to friends, family, or anyone using just their phone number. Recipients can claim funds instantly without needing an account beforehand.",
      previewImage: "/assets/aistudio/fintech_preview.png",
      image: "/assets/aistudio/image_6822542e.png",
      screens: [
        { src: "/assets/aistudio/playground/fintech_screen_1.png", alt: "Dark mode wallet dashboard", fit: "fill" },
        { src: "/assets/aistudio/playground/fintech_screen_2.png", alt: "Light mode wallet dashboard", fit: "fill" },
        { src: "/assets/aistudio/playground/fintech_screen_3.png", alt: "Choose transfer method", fit: "fill" },
        { src: "/assets/aistudio/playground/fintech_screen_4.png", alt: "Offline phone-number transfer form", fit: "fill" },
        { src: "/assets/aistudio/playground/fintech_screen_5.png", alt: "Review transfer summary", fit: "fill" },
        { src: "/assets/aistudio/playground/fintech_screen_6.png", alt: "Transfer confirmation and claim status", fit: "fill" }
      ],
      previewScreenIndices: [0, 3, 5],
      imageFit: "cover",
      imagePosition: "center",
      lightboxMode: "pan-x",
      screenCountLabel: "6-Screen Flow",
      accentBg: "#444444"
    },
    {
      id: "pay4me-redesign",
      title: "Pay4Me — Website Redesign",
      category: "Web Design",
      year: "2026",
      summary: "Refreshed the Pay4Me landing page to build upfront trust around tuition, SEVIS, WES, and visa payments with a simpler step-by-step flow.",
      image: "/assets/aistudio/image_fffe650c.png",
      imageFit: "cover",
      imagePosition: "top",
      lightboxMode: "scroll-y",
      screenCountLabel: "Full-Page Site"
    }
  ] as PlaygroundItem[]
};
