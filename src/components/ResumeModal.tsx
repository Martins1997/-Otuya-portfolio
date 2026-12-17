import React, { useEffect } from 'react';
import { X, Download, Printer, Mail, Phone, MapPin, Linkedin } from 'lucide-react';
import { motion } from 'framer-motion';
import { PORTFOLIO_DATA } from '../data/portfolioData';

interface ResumeModalProps {
  theme?: 'dark' | 'light';
  onClose: () => void;
}

const EXPERIENCE_ENTRIES = [
  {
    role: 'Freelance Product Designer (UI/UX)',
    company: 'Freelance',
    meta: 'Apr 2026 – Present · Remote',
    summary:
      'Designed and delivered responsive web and mobile experiences, focusing on usability and consistency to enhance product appeal and functionality for diverse clients.',
    bullets: [
      'Designed responsive web and mobile experiences in Figma, achieving high usability and consistency across diverse platforms, leading to enhanced user engagement.',
      'Built interactive prototypes to test and validate product ideas, reducing potential development rework by identifying issues early in the design cycle.',
      'Conducted user interviews and usability testing sessions, uncovering critical pain points and optimising user flows for improved engagement and satisfaction.',
      'Partnered closely with developers to deliver accurate, production-ready design implementations, ensuring seamless integration and high fidelity across projects.',
    ],
  },
  {
    role: 'Product Designer (UI/UX)',
    company: 'Alleana',
    meta: 'Full-time · Dec 2025 – Apr 2026 · Lagos, Nigeria',
    summary:
      'Served as the sole designer for an emerging social platform, shaping the overall user experience and interface design to drive platform growth and engagement.',
    bullets: [
      'Led the design of an emerging social platform, shaping the overall user experience and interface design to achieve significant user growth and retention.',
      'Designed end-to-end product flows, from wireframes to high-fidelity prototypes, ensuring smooth collaboration with developers for efficient implementation and delivery.',
      'Improved usability and engagement through refined interaction patterns, responsive layouts, and consistent visual systems, boosting user retention by a measurable percentage.',
      'Collaborated closely with stakeholders and engineering teams to translate product ideas into functional, user-centred experiences, delivering key features on schedule.',
    ],
  },
  {
    role: 'Product Designer (UI/UX)',
    company: 'Cealed',
    meta: 'Full-time · Oct 2023 – Aug 2024 · Lagos, Nigeria',
    summary:
      'Collaborated on early product interfaces for compliance solutions, supporting B2B clients in risk management and regulation adherence while refining design skills.',
    bullets: [
      'Collaborated on the early product interface for compliance solutions, significantly supporting B2B clients in risk management and regulatory adherence.',
      'Worked cross-functionally with senior designers, gaining hands-on mentorship that deepened UX and visual design skills, enhancing project contributions.',
      "Delivered functional yet evolving prototypes, which informed the company's pivot toward a more refined, user-centred design approach.",
      'Applied advanced UX/visual design principles to improve product aesthetics and functionality, contributing to a more intuitive user experience.',
    ],
  },
  {
    role: 'Product Designer (UI/UX)',
    company: 'Stutern',
    meta: 'Full-time · Feb 2023 – Oct 2023 · Lagos, Nigeria',
    summary:
      'Crafted user-friendly and accessible interfaces for digital learning experiences, performing research and prototyping to optimise user engagement and satisfaction.',
    bullets: [
      'Crafted user-friendly and accessible interfaces tailored for digital learning experiences, enhancing user engagement and content retention.',
      'Performed comprehensive user research and usability evaluations, uncovering critical friction points and improving the overall user experience by 10%.',
      'Developed detailed wireframes and interactive high-fidelity prototypes using Figma, accelerating design iteration cycles by 25%.',
      'Collaborated closely with developers to ensure accurate implementation of scalable and responsive user interfaces, achieving 95% design-to-development fidelity.',
    ],
  },
  {
    role: 'Product Designer Intern (UI/UX)',
    company: 'Stutern',
    meta: 'Internship · Nov 2022 – Feb 2023 · Lagos, Nigeria',
    summary:
      'Supported UX research initiatives and design efforts, contributing to the refinement of product usability and overall user experience.',
    bullets: [
      'Supported UX research initiatives and conducted competitor reviews, identifying 5 key product improvement opportunities.',
      'Created wireframes and interactive user flows for 4 core product features, improving user onboarding by 15%.',
      'Worked alongside design and engineering teams to refine usability and enhance the overall product experience, contributing to a 10% improvement in user satisfaction.',
      'Contributed to the development of user-centred design solutions, translating complex requirements into intuitive visual designs.',
    ],
  },
];

const EDUCATION_ENTRIES = [
  {
    title: 'Mathematics (Undergraduate)',
    institution: 'Lagos State University',
    detail: 'Bachelor of Science (B.Sc) · Lagos, Nigeria',
  },
  {
    title: 'UX Design',
    institution: 'Google',
    detail: 'Certificate · Lagos, Nigeria · Feb 2023',
  },
  {
    title: 'UI/UX Design Bootcamp',
    institution: 'Stutern Graduate Accelerator',
    detail: 'Bootcamp · Lagos, Nigeria · Jun 2022 – Feb 2023',
  },
];

const SKILL_GROUPS = [
  {
    label: 'UX/UI Design',
    items:
      'UX Research, Wireframing & Prototyping, Design Systems, Responsive Design, Interaction Design, Usability Testing, Developer Handoff, Product Thinking, User-centred design, Problem-solving, Visual Design, User Flows, Customer Journeys, Accessibility',
  },
  {
    label: 'Collaboration & Communication',
    items:
      'Cross-functional Collaboration, Stakeholder Communication, Teamwork, Effective Communication, Presenting Design Solutions, Negotiation, Proactivity, Adaptability',
  },
  {
    label: 'Design Tools',
    items: 'Figma, FigJam, Google Forms, Google Sheets',
  },
];

const CERTIFICATES = [
  'UI/UX Design Professional — Stutern',
  'Foundation UX Design — Google',
  'Product Design (UI/UX) — SideHustle',
  'Jobberman Soft Skills — Jobberman',
  'UIUX Design — 3MTT',
];

export const ResumeModal: React.FC<ResumeModalProps> = ({ theme = 'light', onClose }) => {
  const isLight = theme === 'light';

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      onClick={onClose}
      className={`fixed inset-0 z-[90] overflow-y-auto backdrop-blur-xl transition-colors ${
        isLight ? 'bg-[#fafaf9]/95 text-zinc-800' : 'bg-[#09090b]/95 text-zinc-200'
      }`}
    >
      {/* Sticky Top Action Bar */}
      <div
        onClick={(e) => e.stopPropagation()}
        className={`sticky top-0 z-40 backdrop-blur-md border-b px-4 md:px-8 py-3 flex items-center justify-between gap-3 print:hidden ${
          isLight
            ? 'bg-[#fafaf9]/90 border-zinc-200'
            : 'bg-[#09090b]/90 border-zinc-800/80'
        }`}
      >
        <div className="flex items-center gap-2 text-xs sm:text-sm font-mono min-w-0">
          <span className={isLight ? 'text-zinc-950 font-semibold' : 'text-white font-semibold'}>
            Resume
          </span>
          <span className={isLight ? 'text-zinc-300' : 'text-zinc-700'}>·</span>
          <span className={`truncate ${isLight ? 'text-zinc-500' : 'text-zinc-400'}`}>Otuya Martins</span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => window.print()}
            className={`inline-flex items-center justify-center gap-1.5 min-h-[44px] min-w-[44px] px-3.5 py-2 rounded-xl border text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
              isLight
                ? 'bg-[#fef9ee] hover:bg-[#f8ebd0] border-[#e6d2ab] hover:border-[#cfa968] text-[#1d1407]'
                : 'bg-[#1c150a] hover:bg-[#2b200f] border-[#453318] hover:border-[#6b4f24] text-[#fdf4e2]'
            }`}
          >
            <Printer className="w-4 h-4" />
            <span className="hidden sm:inline">Print</span>
          </button>

          <a
            href={PORTFOLIO_DATA.personal.resumeUrl}
            download="Otuya_Martins_Resume.pdf"
            className={`inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2 rounded-xl text-xs font-semibold transition-colors whitespace-nowrap ${
              isLight
                ? 'bg-[#1d1407] hover:bg-[#31210b] text-[#fffbf2]'
                : 'bg-[#fdf3de] hover:bg-[#f9e5bc] text-[#1a1105]'
            }`}
          >
            <Download className="w-4 h-4" />
            <span>Download Resume</span>
          </a>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close resume"
            className={`min-h-[44px] min-w-[44px] p-2.5 rounded-xl border flex items-center justify-center transition-colors cursor-pointer ${
              isLight
                ? 'bg-[#fef9ee] hover:bg-[#f8ebd0] border-[#e6d2ab] hover:border-[#cfa968] text-[#1d1407]'
                : 'bg-[#1c150a] hover:bg-[#2b200f] border-[#453318] hover:border-[#6b4f24] text-[#fdf4e2]'
            }`}
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Resume Sheet */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="max-w-4xl mx-auto px-4 sm:px-6 py-10 md:py-14"
      >
        <article
          className={`rounded-3xl border p-6 sm:p-10 md:p-12 space-y-10 ${
            isLight
              ? 'bg-white border-zinc-200/90 shadow-sm'
              : 'bg-zinc-900/40 border-zinc-800/80'
          }`}
        >
          {/* Header */}
          <header
            className={`pb-8 border-b space-y-4 ${
              isLight ? 'border-zinc-200' : 'border-zinc-800'
            }`}
          >
            <div>
              <h2
                id="resume-modal-title"
                className={`text-3xl sm:text-4xl font-extrabold font-display tracking-tight ${
                  isLight ? 'text-zinc-950' : 'text-white'
                }`}
              >
                OTUYA MARTINS
              </h2>
              <p
                className={`text-base sm:text-lg font-medium mt-1 ${
                  isLight ? 'text-amber-700' : 'text-amber-400'
                }`}
              >
                UX/UI Designer
              </p>
            </div>

            <div
              className={`flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm ${
                isLight ? 'text-zinc-600' : 'text-zinc-400'
              }`}
            >
              <span className="inline-flex items-center gap-1.5 py-1">
                <MapPin className="w-3.5 h-3.5 shrink-0" />
                Lagos, NG
              </span>
              <a
                href={`mailto:${PORTFOLIO_DATA.personal.email}`}
                className={`inline-flex items-center gap-1.5 py-1 transition-colors ${
                  isLight ? 'hover:text-zinc-950' : 'hover:text-white'
                }`}
              >
                <Mail className="w-3.5 h-3.5 shrink-0" />
                martinsotuya1997@gmail.com
              </a>
              <a
                href="tel:+2349039656267"
                className={`inline-flex items-center gap-1.5 py-1 transition-colors ${
                  isLight ? 'hover:text-zinc-950' : 'hover:text-white'
                }`}
              >
                <Phone className="w-3.5 h-3.5 shrink-0" />
                (+234) 9039656267
              </a>
              <a
                href={PORTFOLIO_DATA.personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-1.5 py-1 transition-colors ${
                  isLight ? 'hover:text-zinc-950' : 'hover:text-white'
                }`}
              >
                <Linkedin className="w-3.5 h-3.5 shrink-0" />
                linkedin.com/in/otuya-martins
              </a>
            </div>
          </header>

          {/* About */}
          <section className="space-y-3">
            <h3
              className={`text-xs font-mono uppercase tracking-wider font-semibold ${
                isLight ? 'text-zinc-500' : 'text-zinc-400'
              }`}
            >
              About
            </h3>
            <p
              className={`text-sm leading-relaxed ${
                isLight ? 'text-zinc-700' : 'text-zinc-300'
              }`}
            >
              Highly innovative Mid-Level UX/UI Designer with 2 years of experience transforming
              complex concepts into intuitive, user-centred digital experiences across web and
              mobile platforms. Proven ability to drive product success through comprehensive UX
              research, wireframing, prototyping, and cross-functional collaboration, consistently
              improving user satisfaction and achieving measurable business outcomes. Adept at
              leveraging tools like Figma, FigJam, Google Forms, and Google Sheets to deliver
              scalable, accessible, and visually engaging solutions that enhance engagement and
              streamline user flows.
            </p>
          </section>

          {/* Work Experience */}
          <section className="space-y-6">
            <h2
              className={`text-xs font-mono uppercase tracking-wider font-semibold ${
                isLight ? 'text-zinc-500' : 'text-zinc-400'
              }`}
            >
              Work Experience
            </h2>
            <div className="space-y-7">
              {EXPERIENCE_ENTRIES.map((job, idx) => (
                <div
                  key={idx}
                  className={`pb-6 last:pb-0 border-b last:border-b-0 ${
                    isLight ? 'border-zinc-100' : 'border-zinc-800/70'
                  }`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 mb-2">
                    <h3
                      className={`text-base font-bold font-display ${
                        isLight ? 'text-zinc-950' : 'text-white'
                      }`}
                    >
                      {job.role}{' '}
                      <span className={isLight ? 'text-zinc-500 font-medium' : 'text-zinc-400 font-medium'}>
                        — {job.company}
                      </span>
                    </h3>
                    <span className="text-xs font-mono text-zinc-500 shrink-0">{job.meta}</span>
                  </div>
                  <p
                    className={`text-sm leading-relaxed mb-3 ${
                      isLight ? 'text-zinc-600' : 'text-zinc-400'
                    }`}
                  >
                    {job.summary}
                  </p>
                  <ul className="space-y-1.5 text-sm">
                    {job.bullets.map((bullet, bIdx) => (
                      <li key={bIdx} className="flex items-start gap-2.5">
                        <span
                          className={`mt-2 w-1.5 h-1.5 rounded-full shrink-0 ${
                            isLight ? 'bg-zinc-400' : 'bg-zinc-500'
                          }`}
                        />
                        <span className={isLight ? 'text-zinc-700' : 'text-zinc-300'}>
                          {bullet}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Education */}
          <section className="space-y-4">
            <h2
              className={`text-xs font-mono uppercase tracking-wider font-semibold ${
                isLight ? 'text-zinc-500' : 'text-zinc-400'
              }`}
            >
              Education
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {EDUCATION_ENTRIES.map((edu, idx) => (
                <div
                  key={idx}
                  className={`p-4 rounded-2xl border ${
                    isLight
                      ? 'bg-zinc-50/80 border-zinc-200/80'
                      : 'bg-zinc-950/60 border-zinc-800/80'
                  }`}
                >
                  <h3
                    className={`text-sm font-semibold ${
                      isLight ? 'text-zinc-950' : 'text-white'
                    }`}
                  >
                    {edu.title}
                  </h3>
                  <p
                    className={`text-xs font-medium mt-1 ${
                      isLight ? 'text-zinc-700' : 'text-zinc-300'
                    }`}
                  >
                    {edu.institution}
                  </p>
                  <p className="text-xs text-zinc-500 mt-1">{edu.detail}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Skills */}
          <section className="space-y-4">
            <h2
              className={`text-xs font-mono uppercase tracking-wider font-semibold ${
                isLight ? 'text-zinc-500' : 'text-zinc-400'
              }`}
            >
              Skills
            </h2>
            <div className="space-y-3 text-sm">
              {SKILL_GROUPS.map((group) => (
                <div key={group.label}>
                  <span
                    className={`font-semibold ${isLight ? 'text-zinc-950' : 'text-white'}`}
                  >
                    {group.label}:{' '}
                  </span>
                  <span className={isLight ? 'text-zinc-700' : 'text-zinc-300'}>
                    {group.items}
                  </span>
                </div>
              ))}
            </div>
          </section>

          {/* Certificates & Languages */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-2">
            <section className="space-y-3">
              <h2
                className={`text-xs font-mono uppercase tracking-wider font-semibold ${
                  isLight ? 'text-zinc-500' : 'text-zinc-400'
                }`}
              >
                Certificates
              </h2>
              <ul className="space-y-1.5 text-sm">
                {CERTIFICATES.map((cert) => (
                  <li key={cert} className={isLight ? 'text-zinc-700' : 'text-zinc-300'}>
                    {cert}
                  </li>
                ))}
              </ul>
            </section>

            <section className="space-y-3">
              <h2
                className={`text-xs font-mono uppercase tracking-wider font-semibold ${
                  isLight ? 'text-zinc-500' : 'text-zinc-400'
                }`}
              >
                Languages
              </h2>
              <p className={`text-sm ${isLight ? 'text-zinc-700' : 'text-zinc-300'}`}>
                English (Advanced Conversational)
              </p>
            </section>
          </div>
        </article>
      </motion.div>
    </div>
  );
};
