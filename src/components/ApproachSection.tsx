import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Search, 
  GitFork, 
  Layers, 
  Play, 
  RefreshCw, 
  Code2, 
  ChevronDown, 
  CheckCircle2 
} from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

interface ApproachSectionProps {
  theme?: 'dark' | 'light';
}

const capabilityData = [
  {
    number: "01",
    title: "Product Discovery & Research",
    subtitle: "Discovery & Strategy",
    description: "I uncover real user needs, clarify core product problems, and analyze competing products to identify clear opportunities before designing solutions.",
    icon: Search,
    accent: "#10b981",
    bullets: [
      "Uncovering core user pain points and operational constraints before design starts",
      "Benchmarking competitor patterns to spot gaps and feature opportunities",
      "Framing clear problem statements to guide scoping and prioritization"
    ],
    tags: ["User Research", "Problem Definition", "Competitive Benchmarking"]
  },
  {
    number: "02",
    title: "User Flows & UX Design",
    subtitle: "Information Architecture",
    description: "I structure digital experiences by organizing information, mapping user journeys, and creating wireframes that make products intuitive and easy to navigate.",
    icon: GitFork,
    accent: "#f59e0b",
    bullets: [
      "Structuring end-to-end user journeys and multi-step transaction funnels",
      "Creating low-fidelity wireframes to explore and validate layouts rapidly",
      "Designing clear navigation paths that reduce cognitive load"
    ],
    tags: ["User Flows", "Wireframing", "Information Architecture"]
  },
  {
    number: "03",
    title: "UI Design & Design Systems",
    subtitle: "Interface & Tokens",
    description: "I design clean, accessible interfaces in Figma using consistent typography, spacing, and reusable components to build scalable visual systems.",
    icon: Layers,
    accent: "#06b6d4",
    bullets: [
      "Crafting accessible, high-contrast layouts in Figma using strict typographic scale",
      "Building scalable component libraries with auto-layout and semantic variants",
      "Maintaining consistency across spacing, colors, and responsive screen states"
    ],
    tags: ["Visual Design", "Figma", "UI Components"]
  },
  {
    number: "04",
    title: "Prototyping & Interaction",
    subtitle: "Interactive Prototyping",
    description: "I turn static screens into realistic Figma prototypes to demonstrate navigation, test interactions, and communicate intended behavior clearly.",
    icon: Play,
    accent: "#8b5cf6",
    bullets: [
      "Connecting Figma artboards into realistic clickable user flows",
      "Simulating micro-interactions, hover states, and input feedback",
      "Communicating dynamic behavior to stakeholders and engineers before development"
    ],
    tags: ["Interactive Prototypes", "Interaction Design", "Figma"]
  },
  {
    number: "05",
    title: "Usability & Design Iteration",
    subtitle: "Review & Feedback",
    description: "I evaluate design decisions, gather feedback across project stages, identify usability friction, and refine interfaces to improve overall clarity.",
    icon: RefreshCw,
    accent: "#f43f5e",
    bullets: [
      "Conducting heuristic reviews to identify friction points and ambiguities",
      "Gathering and synthesizing cross-functional feedback across design stages",
      "Iteratively refining components and copy to improve interface clarity"
    ],
    tags: ["Design Reviews", "Feedback", "Iteration"]
  },
  {
    number: "06",
    title: "Developer Collaboration",
    subtitle: "Handoff & Specifications",
    description: "I organize Figma files, document interaction specifications, and work closely with developers to ensure designs are built accurately and smoothly.",
    icon: Code2,
    accent: "#3b82f6",
    bullets: [
      "Organizing Figma canvases with clear component states, spacing, and redlines",
      "Aligning token names directly with CSS variables and Tailwind utilities",
      "Partnering with engineers during build sprints for design QA and rapid resolution"
    ],
    tags: ["Design Handoff", "UI Specifications", "Team Collaboration"]
  }
];

export const ApproachSection: React.FC<ApproachSectionProps> = ({ theme = 'light' }) => {
  const isLight = theme === 'light';
  const [expandedCapability, setExpandedCapability] = useState<number | null>(0);

  const toggleCapability = (idx: number) => {
    setExpandedCapability(expandedCapability === idx ? null : idx);
  };

  return (
    <section id="approach" className={`py-20 md:py-28 border-t transition-colors duration-200 ${
      isLight ? 'border-zinc-200/80 bg-[#f5f5f4]' : 'border-zinc-800/80 bg-[#0c0d11]'
    }`}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section Header: Philosophy */}
        <div className="max-w-2xl mb-16">
          <div className={`flex items-center gap-2 text-xs font-mono uppercase tracking-wider mb-2 ${
            isLight ? 'text-zinc-500' : 'text-zinc-400'
          }`}>
            <span>02</span>
            <span>/</span>
            <span>Design Philosophy</span>
          </div>
          <h2 className={`text-3xl sm:text-5xl font-extrabold font-display tracking-tight ${
            isLight ? 'text-zinc-950' : 'text-white'
          }`}>
            How Mathematics & Logic Shape My Product Craft
          </h2>
          <p className={`text-sm sm:text-base mt-3 leading-relaxed ${
            isLight ? 'text-zinc-600' : 'text-zinc-400'
          }`}>
            Many designers approach interfaces purely through aesthetics. My background in Mathematics at Lagos State University taught me that great software is fundamentally a coherent system of rules, states, and human incentives.
          </p>
        </div>

        {/* 4 Core Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          {PORTFOLIO_DATA.principles.map((principle, idx) => (
            <motion.div 
              key={principle.number}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{ duration: 0.45, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -3 }}
              className={`p-8 rounded-2xl border transition-all duration-150 flex flex-col justify-between ${
                isLight 
                  ? 'bg-white border-zinc-200/90 shadow-sm hover:border-zinc-300' 
                  : 'bg-zinc-900/40 border-zinc-800/80 hover:border-zinc-700'
              }`}
            >
              <div>
                <span className={`font-mono text-xs font-bold block mb-3 ${
                  isLight ? 'text-amber-700' : 'text-amber-400/90'
                }`}>
                  // {principle.number}
                </span>
                <h3 className={`text-xl font-bold font-display mb-3 ${
                  isLight ? 'text-zinc-950' : 'text-white'
                }`}>
                  {principle.title}
                </h3>
                <p className={`text-sm leading-relaxed ${
                  isLight ? 'text-zinc-600' : 'text-zinc-400'
                }`}>
                  {principle.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* How I Design Digital Products (Diego VZ Experience-Style Accordion) */}
        <div className={`pt-12 md:pt-16 border-t ${isLight ? 'border-zinc-200' : 'border-zinc-800/80'}`}>
          <div className="max-w-2xl mb-10">
            <h3 className={`text-2xl sm:text-3xl font-bold font-display tracking-tight ${
              isLight ? 'text-zinc-950' : 'text-white'
            }`}>
              How I Design Digital Products
            </h3>
            <p className={`text-sm sm:text-base mt-2 leading-relaxed ${
              isLight ? 'text-zinc-600' : 'text-zinc-400'
            }`}>
              From understanding real user needs to designing intuitive interfaces and preparing them for development.
            </p>
          </div>

          {/* Accordion Stack with Fluid Motion */}
          <div className="space-y-3.5">
            {capabilityData.map((cap, idx) => {
              const Icon = cap.icon;
              const isExpanded = expandedCapability === idx;

              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.45, delay: idx * 0.07, ease: [0.16, 1, 0.3, 1] }}
                  className={`rounded-2xl border transition-all duration-200 overflow-hidden ${
                    isExpanded 
                      ? isLight
                        ? 'bg-white border-zinc-300 shadow-md ring-1 ring-zinc-300/40'
                        : 'bg-zinc-900/60 border-zinc-700/80 shadow-lg ring-1 ring-zinc-700/40' 
                      : isLight
                        ? 'bg-white border-zinc-200/90 hover:border-zinc-300 shadow-2xs'
                        : 'bg-zinc-900/25 border-zinc-800/80 hover:border-zinc-700/60'
                  }`}
                >
                  {/* Accordion Header Row */}
                  <button
                    type="button"
                    onClick={() => toggleCapability(idx)}
                    className="w-full p-5 sm:p-6 text-left flex items-start sm:items-center justify-between gap-4 cursor-pointer"
                  >
                    <div className="flex items-start sm:items-center gap-4">
                      {/* Colored Brand/Stage Emblem with Icon */}
                      <div 
                        className="w-11 h-11 rounded-xl shrink-0 flex items-center justify-center border transition-all duration-200"
                        style={{
                          backgroundColor: isLight ? `${cap.accent}12` : `${cap.accent}20`,
                          borderColor: isLight ? `${cap.accent}30` : `${cap.accent}40`,
                          color: cap.accent
                        }}
                      >
                        <Icon className="w-5 h-5" />
                      </div>

                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className={`font-mono text-xs font-semibold ${
                            isLight ? 'text-zinc-500' : 'text-zinc-400'
                          }`}>
                            {cap.number}
                          </span>
                          <h4 className={`text-base sm:text-lg font-bold font-display ${
                            isLight ? 'text-zinc-950' : 'text-white'
                          }`}>
                            {cap.title}
                          </h4>
                          <span className={`text-[11px] font-mono px-2 py-0.5 rounded-full border ${
                            isLight 
                              ? 'bg-zinc-100 text-zinc-700 border-zinc-200' 
                              : 'bg-zinc-800/80 text-zinc-300 border-zinc-700/60'
                          }`}>
                            {cap.subtitle}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      <motion.div
                        animate={{ rotate: isExpanded ? 180 : 0 }}
                        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                        className={`p-1.5 rounded-lg border ${
                          isLight 
                            ? 'bg-zinc-100 border-zinc-200 text-zinc-600' 
                            : 'bg-zinc-800/80 border-zinc-700 text-zinc-300'
                        }`}
                      >
                        <ChevronDown className="w-4 h-4" />
                      </motion.div>
                    </div>
                  </button>

                  {/* Accordion Expandable Content with AnimatePresence */}
                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        key="content"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <div className={`px-5 pb-6 sm:px-6 pt-2 border-t text-xs sm:text-sm ${
                          isLight 
                            ? 'border-zinc-100 text-zinc-700' 
                            : 'border-zinc-800/70 text-zinc-300'
                        }`}>
                          <p className={`leading-relaxed mb-4 text-xs sm:text-sm ${
                            isLight ? 'text-zinc-600' : 'text-zinc-300'
                          }`}>
                            {cap.description}
                          </p>

                          {/* Bullet points: Execution and Deliverables */}
                          <div className="space-y-2 mb-5">
                            <span className={`text-xs font-mono uppercase tracking-wider block mb-1.5 ${
                              isLight ? 'text-zinc-500' : 'text-zinc-400'
                            }`}>
                              Execution & Focus Areas
                            </span>
                            {cap.bullets.map((bullet, i) => (
                              <div key={i} className="flex items-start gap-2.5">
                                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                                <span className={`text-xs sm:text-sm ${
                                  isLight ? 'text-zinc-700' : 'text-zinc-300'
                                }`}>
                                  {bullet}
                                </span>
                              </div>
                            ))}
                          </div>

                          {/* Suggested Tags */}
                          <div className={`flex flex-wrap items-center gap-1.5 pt-3.5 border-t ${
                            isLight ? 'border-zinc-100' : 'border-zinc-800/60'
                          }`}>
                            <span className={`text-[11px] font-mono mr-1 ${
                              isLight ? 'text-zinc-500' : 'text-zinc-400'
                            }`}>
                              Skills:
                            </span>
                            {cap.tags.map((tag, i) => (
                              <span
                                key={i}
                                className={`px-2 py-0.5 rounded text-[11px] font-mono border ${
                                  isLight 
                                    ? 'bg-zinc-100 text-zinc-700 border-zinc-200' 
                                    : 'bg-zinc-950 text-zinc-300 border-zinc-800'
                                }`}
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
