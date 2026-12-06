import React from 'react';
import { Maximize2 } from 'lucide-react';
import {
  DonutChartItem,
  PersonaProfile,
  Project,
  SurveyChartsData,
  UserFlowBranch,
  WireframeScreen
} from '../data/portfolioData';

/* -------------------------------------------------------------------------- */
/* 1. RESEARCH VISUALS (SURVEY CHARTS OR DISCOVERY SYNTHESIS)                 */
/* -------------------------------------------------------------------------- */

interface ResearchVisualsProps {
  project: Project;
  isLight: boolean;
}

const SurveyDonutChart: React.FC<{ chart: DonutChartItem; isLight: boolean }> = ({
  chart,
  isLight
}) => {
  const total = chart.slices.reduce((sum, s) => sum + s.value, 0) || 100;
  let cumulative = 0;

  const radius = 54;
  const cx = 68;
  const cy = 68;

  const slices = chart.slices.map((slice) => {
    const startAngle = (cumulative / total) * Math.PI * 2 - Math.PI / 2;
    cumulative += slice.value;
    const endAngle = (cumulative / total) * Math.PI * 2 - Math.PI / 2;
    const largeArc = slice.value / total > 0.5 ? 1 : 0;

    const x1 = cx + radius * Math.cos(startAngle);
    const y1 = cy + radius * Math.sin(startAngle);
    const x2 = cx + radius * Math.cos(endAngle);
    const y2 = cy + radius * Math.sin(endAngle);

    const midAngle = (startAngle + endAngle) / 2;
    const lx = cx + radius * 0.62 * Math.cos(midAngle);
    const ly = cy + radius * 0.62 * Math.sin(midAngle);

    const d = `M ${cx} ${cy} L ${x1} ${y1} A ${radius} ${radius} 0 ${largeArc} 1 ${x2} ${y2} Z`;
    return { ...slice, d, lx, ly };
  });

  return (
    <div
      className={`rounded-xl border p-5 sm:p-6 ${
        isLight
          ? 'bg-white border-zinc-200/90 shadow-2xs'
          : 'bg-zinc-900/70 border-zinc-800'
      }`}
    >
      <p className={`text-xs sm:text-sm font-semibold mb-1 leading-snug ${isLight ? 'text-zinc-900' : 'text-zinc-100'}`}>
        {chart.title}
      </p>
      <p className={`text-[11px] mb-4 ${isLight ? 'text-zinc-500' : 'text-zinc-400'}`}>
        {chart.responses}
      </p>

      <div className="flex flex-col xs:flex-row items-center justify-center gap-5 sm:gap-6 py-1">
        <svg viewBox="0 0 136 136" className="w-32 h-32 sm:w-36 sm:h-36 shrink-0" role="img" aria-label={chart.title}>
          {slices.map((s) => (
            <g key={s.label}>
              <path d={s.d} fill={s.color} stroke={isLight ? '#ffffff' : '#18181b'} strokeWidth="1.5" />
              {s.value >= 10 && (
                <text
                  x={s.lx}
                  y={s.ly}
                  textAnchor="middle"
                  dominantBaseline="central"
                  fill="#ffffff"
                  fontSize="9.5"
                  fontWeight="700"
                >
                  {s.value}%
                </text>
              )}
            </g>
          ))}
        </svg>

        <div className="space-y-1.5 text-[11px] min-w-[130px]">
          {chart.slices.map((s) => (
            <div key={s.label} className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <span
                  className="w-2.5 h-2.5 rounded-full shrink-0"
                  style={{ backgroundColor: s.color }}
                />
                <span className={`truncate ${isLight ? 'text-zinc-700 font-medium' : 'text-zinc-300 font-medium'}`}>
                  {s.label}
                </span>
              </div>
              <span className={`font-mono tabular-nums shrink-0 ${isLight ? 'text-zinc-500' : 'text-zinc-400'}`}>
                {s.value}%
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const SurveyPieChart: React.FC<{ data: SurveyChartsData; isLight: boolean }> = ({
  data,
  isLight
}) => {
  const pieSlices = data.pieSlices || [];
  const total = pieSlices.reduce((sum, s) => sum + s.value, 0) || 100;
  let cumulative = 0;

  const radius = 56;
  const cx = 72;
  const cy = 72;

  const slices = pieSlices.map((slice) => {
    const startAngle = (cumulative / total) * Math.PI * 2 - Math.PI / 2;
    cumulative += slice.value;
    const endAngle = (cumulative / total) * Math.PI * 2 - Math.PI / 2;
    const largeArc = slice.value / total > 0.5 ? 1 : 0;

    const x1 = cx + radius * Math.cos(startAngle);
    const y1 = cy + radius * Math.sin(startAngle);
    const x2 = cx + radius * Math.cos(endAngle);
    const y2 = cy + radius * Math.sin(endAngle);

    const midAngle = (startAngle + endAngle) / 2;
    const lx = cx + radius * 0.56 * Math.cos(midAngle);
    const ly = cy + radius * 0.56 * Math.sin(midAngle);

    const d = `M ${cx} ${cy} L ${x1} ${y1} A ${radius} ${radius} 0 ${largeArc} 1 ${x2} ${y2} Z`;
    return { ...slice, d, lx, ly };
  });

  return (
    <div
      className={`rounded-xl border p-5 sm:p-6 ${
        isLight
          ? 'bg-white border-zinc-200/90 shadow-2xs'
          : 'bg-zinc-900/70 border-zinc-800'
      }`}
    >
      <p className={`text-xs sm:text-sm font-semibold mb-1 ${isLight ? 'text-zinc-900' : 'text-zinc-100'}`}>
        {data.pieTitle}
      </p>
      <p className={`text-[11px] mb-4 ${isLight ? 'text-zinc-500' : 'text-zinc-400'}`}>
        {data.pieResponses}
      </p>

      <div className="flex items-center justify-center gap-6 sm:gap-8 py-2">
        <svg viewBox="0 0 144 144" className="w-36 h-36 shrink-0" role="img" aria-label={data.pieTitle}>
          {slices.map((s) => (
            <g key={s.label}>
              <path d={s.d} fill={s.color} stroke={isLight ? '#ffffff' : '#18181b'} strokeWidth="1.5" />
              <text
                x={s.lx}
                y={s.ly}
                textAnchor="middle"
                dominantBaseline="central"
                fill="#ffffff"
                fontSize="11"
                fontWeight="700"
              >
                {s.value}%
              </text>
            </g>
          ))}
        </svg>

        <div className="space-y-2.5 text-xs">
          {pieSlices.map((s) => (
            <div key={s.label} className="flex items-center gap-2">
              <span
                className="w-2.5 h-2.5 rounded-full shrink-0"
                style={{ backgroundColor: s.color }}
              />
              <span className={isLight ? 'text-zinc-700 font-medium' : 'text-zinc-300 font-medium'}>
                {s.label}
              </span>
              <span className={`font-mono tabular-nums ${isLight ? 'text-zinc-500' : 'text-zinc-400'}`}>
                ({s.value}%)
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const SurveyBarChart: React.FC<{ data: SurveyChartsData; accentColor: string; isLight: boolean }> = ({
  data,
  accentColor,
  isLight
}) => {
  const barData = data.barData || [];
  const maxCount = Math.max(...barData.map((d) => d.count), 5);
  const barColor = accentColor === '#f44e5a' ? '#3b82f6' : accentColor;

  return (
    <div
      className={`rounded-xl border p-5 sm:p-6 ${
        isLight
          ? 'bg-white border-zinc-200/90 shadow-2xs'
          : 'bg-zinc-900/70 border-zinc-800'
      }`}
    >
      <p className={`text-xs sm:text-sm font-semibold mb-1 leading-snug ${isLight ? 'text-zinc-900' : 'text-zinc-100'}`}>
        {data.barTitle}
      </p>
      <p className={`text-[11px] mb-4 ${isLight ? 'text-zinc-500' : 'text-zinc-400'}`}>
        {data.barResponses}
      </p>

      <div className="pt-2">
        <div className={`h-36 flex items-end gap-1.5 sm:gap-2 border-b pb-1 px-1 ${
          isLight ? 'border-zinc-200' : 'border-zinc-800'
        }`}>
          {barData.map((item) => {
            const heightPct = item.count > 0 ? Math.max((item.count / maxCount) * 100, 12) : 2;
            return (
              <div key={item.label} className="flex-1 flex flex-col items-center justify-end h-full">
                {item.count > 0 && (
                  <span className={`text-[9px] font-mono tabular-nums mb-1 ${
                    isLight ? 'text-zinc-500' : 'text-zinc-400'
                  }`}>
                    {item.count}
                  </span>
                )}
                <div
                  className="w-full max-w-[24px] rounded-t transition-all"
                  style={{
                    height: `${heightPct}%`,
                    backgroundColor: item.count > 0 ? barColor : (isLight ? '#e4e4e7' : '#27272a')
                  }}
                />
              </div>
            );
          })}
        </div>
        <div className="flex items-center gap-1.5 sm:gap-2 px-1 pt-1.5">
          {barData.map((item) => (
            <span
              key={item.label}
              className={`flex-1 text-center text-[10px] font-mono tabular-nums ${
                isLight ? 'text-zinc-500' : 'text-zinc-400'
              }`}
            >
              {item.label}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export const ResearchVisuals: React.FC<ResearchVisualsProps> = ({ project, isLight }) => {
  if (project.research.surveyCharts?.donutCharts?.length) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-7">
        {project.research.surveyCharts.donutCharts.map((chart) => (
          <SurveyDonutChart key={chart.title} chart={chart} isLight={isLight} />
        ))}
      </div>
    );
  }

  if (project.research.surveyCharts?.pieSlices && project.research.surveyCharts?.barData) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-7">
        <SurveyPieChart data={project.research.surveyCharts} isLight={isLight} />
        <SurveyBarChart
          data={project.research.surveyCharts}
          accentColor={project.accentColor}
          isLight={isLight}
        />
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-7">
      {/* Left Card: Discovery Priority Breakdown */}
      <div
        className={`rounded-xl border p-5 sm:p-6 ${
          isLight
            ? 'bg-white border-zinc-200/90 shadow-2xs'
            : 'bg-zinc-900/70 border-zinc-800'
        }`}
      >
        <p className={`text-xs sm:text-sm font-semibold mb-1 ${isLight ? 'text-zinc-900' : 'text-zinc-100'}`}>
          Core UX Priority Breakdown
        </p>
        <p className={`text-[11px] mb-5 ${isLight ? 'text-zinc-500' : 'text-zinc-400'}`}>
          Key opportunity areas mapped from workflow research
        </p>
        <div className="space-y-4">
          {(project.research.discoveryFocus || []).map((item) => (
            <div key={item.label}>
              <div className="flex items-baseline justify-between gap-2 mb-1.5">
                <span className={`text-xs font-medium ${isLight ? 'text-zinc-800' : 'text-zinc-200'}`}>
                  {item.label}
                </span>
                <span className={`text-[11px] ${isLight ? 'text-zinc-500' : 'text-zinc-400'}`}>
                  {item.focus}
                </span>
              </div>
              <div className={`h-2 rounded-full overflow-hidden ${isLight ? 'bg-zinc-100' : 'bg-zinc-800'}`}>
                <div
                  className="h-full rounded-full"
                  style={{ width: `${item.percent}%`, backgroundColor: project.accentColor }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Right Card: Key Discovery Findings */}
      <div
        className={`rounded-xl border p-5 sm:p-6 ${
          isLight
            ? 'bg-white border-zinc-200/90 shadow-2xs'
            : 'bg-zinc-900/70 border-zinc-800'
        }`}
      >
        <p className={`text-xs sm:text-sm font-semibold mb-1 ${isLight ? 'text-zinc-900' : 'text-zinc-100'}`}>
          Key Research Takeaways
        </p>
        <p className={`text-[11px] mb-4 ${isLight ? 'text-zinc-500' : 'text-zinc-400'}`}>
          {project.research.methodology}
        </p>
        <div className="space-y-3">
          {project.research.keyFindings.map((finding, idx) => (
            <div key={idx} className="flex items-start gap-2.5">
              <span
                className="text-[11px] font-mono font-bold tabular-nums mt-0.5 shrink-0"
                style={{ color: project.accentColor }}
              >
                0{idx + 1}
              </span>
              <p className={`text-xs leading-relaxed ${isLight ? 'text-zinc-700' : 'text-zinc-300'}`}>
                {finding}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 2. PERSONA CARD (MATCHING REFERENCE SPLIT DARK-SIDEBAR + WHITE DETAIL)     */
/* -------------------------------------------------------------------------- */

interface PersonaCardProps {
  persona: PersonaProfile;
  isLight: boolean;
}

export const PersonaCard: React.FC<PersonaCardProps> = ({ persona, isLight }) => {
  return (
    <div
      className={`rounded-2xl overflow-hidden border grid grid-cols-1 sm:grid-cols-12 ${
        isLight
          ? 'bg-white border-zinc-200/90 shadow-xs'
          : 'bg-zinc-900 border-zinc-800'
      }`}
    >
      {/* Left Slate-Indigo Profile Column */}
      <div
        className="sm:col-span-5 p-5 flex flex-col justify-between text-white"
        style={{ backgroundColor: persona.accentBg }}
      >
        <div>
          <h4 className="text-sm font-bold tracking-tight mb-3">{persona.name}</h4>

          {/* Clean Studio Portrait Avatar */}
          <div className="w-24 h-24 rounded-xl bg-white/15 border border-white/25 overflow-hidden flex items-center justify-center mb-3.5 shadow-md">
            {persona.avatar ? (
              <img
                src={persona.avatar}
                alt={`${persona.name} — ${persona.occupation}`}
                loading="lazy"
                className="w-full h-full object-cover object-top"
              />
            ) : (
              <span className="text-xl font-bold tracking-tight text-white/95 font-display">
                {persona.initials}
              </span>
            )}
          </div>

          <p className="text-[11px] leading-relaxed text-white/85 italic mb-4">
            {persona.quote}
          </p>
        </div>

        <div className="space-y-2 border-t border-white/15 pt-3 text-[10px]">
          <div className="grid grid-cols-2 gap-x-2 gap-y-1">
            <span className="text-white/55 uppercase tracking-wider">Age</span>
            <span className="text-white/95 font-medium text-right tabular-nums">{persona.age}</span>
            <span className="text-white/55 uppercase tracking-wider">Occupation</span>
            <span className="text-white/95 font-medium text-right truncate">{persona.occupation}</span>
            <span className="text-white/55 uppercase tracking-wider">Tech Affinity</span>
            <span className="text-white/95 font-medium text-right">{persona.techAffinity}</span>
            <span className="text-white/55 uppercase tracking-wider">Gender</span>
            <span className="text-white/95 font-medium text-right">{persona.gender}</span>
          </div>

          <div className="pt-2 border-t border-white/15">
            <span className="text-[9px] text-white/55 uppercase tracking-wider block mb-1">
              Brands & Tools
            </span>
            <div className="flex flex-wrap gap-x-2.5 gap-y-0.5 text-[10px] font-medium text-white/90">
              {persona.brands.map((brand) => (
                <span key={brand}>{brand}</span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Right Detail Column */}
      <div className="sm:col-span-7 p-5 space-y-4">
        <div>
          <h5 className={`text-[10px] font-bold uppercase tracking-wider mb-1 ${
            isLight ? 'text-zinc-900' : 'text-zinc-100'
          }`}>
            About {persona.firstName}
          </h5>
          <p className={`text-[11px] leading-relaxed ${
            isLight ? 'text-zinc-600' : 'text-zinc-400'
          }`}>
            {persona.about}
          </p>
        </div>

        <div className="grid grid-cols-1 xs:grid-cols-2 gap-4 pt-2 border-t border-zinc-200/60 dark:border-zinc-800">
          <div>
            <h6 className={`text-[10px] font-bold uppercase tracking-wider mb-1.5 ${
              isLight ? 'text-zinc-900' : 'text-zinc-200'
            }`}>
              Core Needs
            </h6>
            <ul className={`space-y-1 text-[11px] leading-snug list-disc pl-3.5 ${
              isLight ? 'text-zinc-600' : 'text-zinc-400'
            }`}>
              {persona.coreNeeds.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </div>

          <div>
            <h6 className={`text-[10px] font-bold uppercase tracking-wider mb-1.5 ${
              isLight ? 'text-zinc-900' : 'text-zinc-200'
            }`}>
              Frustrations
            </h6>
            <ul className={`space-y-1 text-[11px] leading-snug list-disc pl-3.5 ${
              isLight ? 'text-zinc-600' : 'text-zinc-400'
            }`}>
              {persona.frustrations.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </div>

          <div>
            <h6 className={`text-[10px] font-bold uppercase tracking-wider mb-1.5 ${
              isLight ? 'text-zinc-900' : 'text-zinc-200'
            }`}>
              Motivations
            </h6>
            <ul className={`space-y-1 text-[11px] leading-snug list-disc pl-3.5 ${
              isLight ? 'text-zinc-600' : 'text-zinc-400'
            }`}>
              {persona.motivations.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </div>

          <div>
            <h6 className={`text-[10px] font-bold uppercase tracking-wider mb-1.5 ${
              isLight ? 'text-zinc-900' : 'text-zinc-200'
            }`}>
              Goals
            </h6>
            <ul className={`space-y-1 text-[11px] leading-snug list-disc pl-3.5 ${
              isLight ? 'text-zinc-600' : 'text-zinc-400'
            }`}>
              {persona.goals.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 3. USER FLOW DIAGRAM (MATCHING REFERENCE 4-COLUMN COLOR-CODED FLOWCHART)   */
/* -------------------------------------------------------------------------- */

interface UserFlowDiagramProps {
  flow: Project['userFlow'];
  isLight: boolean;
}

const BRANCH_STYLES: Record<
  UserFlowBranch['tint'],
  { light: string; dark: string; numLight: string; numDark: string; nodeLight: string; nodeDark: string }
> = {
  coral: {
    light: 'bg-[#f8b4b4] text-zinc-900 border-[#f29696]',
    dark: 'bg-rose-950/70 text-rose-100 border-rose-800/70',
    numLight: 'text-rose-400',
    numDark: 'text-rose-400',
    nodeLight: 'bg-[#fff7f7] border-[#f2c4c4] text-zinc-800',
    nodeDark: 'bg-zinc-900 border-rose-900/50 text-zinc-200'
  },
  amber: {
    light: 'bg-[#f9cb9c] text-zinc-900 border-[#f0b478]',
    dark: 'bg-amber-950/70 text-amber-100 border-amber-800/70',
    numLight: 'text-amber-500',
    numDark: 'text-amber-400',
    nodeLight: 'bg-[#fffaf5] border-[#f2d4b6] text-zinc-800',
    nodeDark: 'bg-zinc-900 border-amber-900/50 text-zinc-200'
  },
  violet: {
    light: 'bg-[#d5c6f2] text-zinc-900 border-[#beaae8]',
    dark: 'bg-violet-950/70 text-violet-100 border-violet-800/70',
    numLight: 'text-violet-400',
    numDark: 'text-violet-400',
    nodeLight: 'bg-[#faf8ff] border-[#dcd0f5] text-zinc-800',
    nodeDark: 'bg-zinc-900 border-violet-900/50 text-zinc-200'
  },
  cyan: {
    light: 'bg-[#b5e8eb] text-zinc-900 border-[#92d7dc]',
    dark: 'bg-cyan-950/70 text-cyan-100 border-cyan-800/70',
    numLight: 'text-cyan-500',
    numDark: 'text-cyan-400',
    nodeLight: 'bg-[#f5feff] border-[#bde4e8] text-zinc-800',
    nodeDark: 'bg-zinc-900 border-cyan-900/50 text-zinc-200'
  }
};

export const UserFlowDiagram: React.FC<UserFlowDiagramProps> = ({ flow, isLight }) => {
  const lineColor = isLight ? 'bg-rose-300/80' : 'bg-zinc-700';

  return (
    <div
      className={`rounded-2xl border p-6 sm:p-10 ${
        isLight
          ? 'bg-[#fff8f8] border-zinc-200/80'
          : 'bg-zinc-900/60 border-zinc-800'
      }`}
    >
      {/* Entry -> Auth -> Hub */}
      <div className="flex flex-col items-center">
        {/* Entry Node */}
        <div
          className={`px-6 py-2.5 rounded-lg border text-xs sm:text-sm font-medium ${
            isLight
              ? 'bg-white border-rose-300/90 text-zinc-900 shadow-2xs'
              : 'bg-zinc-950 border-zinc-700 text-zinc-100'
          }`}
        >
          {flow.entry}
        </div>

        {/* Connector Stem */}
        <div className={`w-px h-5 ${lineColor}`} />

        {/* Auth Split Branch */}
        <div className="relative flex items-center justify-center gap-6 sm:gap-10">
          <div className={`absolute top-0 left-1/4 right-1/4 h-px ${lineColor}`} />
          {flow.authNodes.map((node) => (
            <div key={node} className="flex flex-col items-center">
              <div className={`w-px h-4 ${lineColor}`} />
              <div
                className={`px-5 py-2 rounded-lg border text-xs font-medium whitespace-nowrap ${
                  isLight
                    ? 'bg-white border-rose-300/90 text-zinc-800 shadow-2xs'
                    : 'bg-zinc-950 border-zinc-700 text-zinc-200'
                }`}
              >
                {node}
              </div>
              <div className={`w-px h-4 ${lineColor}`} />
            </div>
          ))}
        </div>

        {/* Merge Bar into Hub */}
        <div className="w-40 sm:w-52 flex flex-col items-center">
          <div className={`w-full h-px ${lineColor}`} />
          <div className={`w-px h-4 ${lineColor}`} />
        </div>

        {/* Central Hub Node */}
        <div
          className={`px-7 py-2.5 rounded-lg border text-xs sm:text-sm font-semibold ${
            isLight
              ? 'bg-white border-rose-300/90 text-zinc-950 shadow-2xs'
              : 'bg-zinc-950 border-zinc-600 text-white'
          }`}
        >
          {flow.hub}
        </div>

        {/* Vertical Stem to Horizontal Rail */}
        <div className={`w-px h-6 ${lineColor}`} />
      </div>

      {/* Horizontal Branching Rail (Desktop) */}
      <div className="hidden md:block relative mx-auto w-[76%]">
        <div className={`h-px w-full ${lineColor}`} />
      </div>

      {/* 4 Numbered Columns */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-5 mt-4 md:mt-0">
        {flow.branches.map((branch) => {
          const style = BRANCH_STYLES[branch.tint];
          return (
            <div key={branch.number} className="flex flex-col items-center">
              <div className={`hidden md:block w-px h-5 ${lineColor}`} />

              {/* Column Header with Editorial Step Index */}
              <div className="flex items-center gap-2 w-full justify-center">
                <span className={`text-sm font-bold tabular-nums ${isLight ? style.numLight : style.numDark}`}>
                  {branch.number}
                </span>
                <div
                  className={`flex-1 max-w-[155px] text-center py-2 px-3 rounded-lg border text-xs font-semibold ${
                    isLight ? style.light : style.dark
                  }`}
                >
                  {branch.title}
                </div>
              </div>

              {/* Stacked Flow Steps */}
              <div className="flex flex-col items-center w-full mt-1">
                {branch.steps.map((step, sIdx) => (
                  <React.Fragment key={step}>
                    <div className={`w-px h-4 ${lineColor}`} />
                    <div
                      className={`w-full max-w-[165px] text-center py-2.5 px-3 rounded-lg border text-[11px] font-medium leading-tight ${
                        isLight ? style.nodeLight : style.nodeDark
                      }`}
                    >
                      {step}
                    </div>
                    {sIdx === branch.steps.length - 1 && <div className="h-1" />}
                  </React.Fragment>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 4. LOW-FIDELITY WIREFRAME 2×2 BOARD                                        */
/* -------------------------------------------------------------------------- */

interface WireframeBoardProps {
  screens: WireframeScreen[];
  isLight: boolean;
  useIPhoneMockup?: boolean;
  sheetLayout?: boolean;
  onInspectImage?: (item: { title: string; image: string }) => void;
}

interface IPhoneMockupProps {
  src: string;
  alt: string;
  size?: 'card' | 'lightbox';
  className?: string;
}

export const IPhoneMockup: React.FC<IPhoneMockupProps> = ({
  src,
  alt,
  size = 'card',
  className = ''
}) => {
  const isLightbox = size === 'lightbox';

  return (
    <div
      className={`relative inline-flex items-center justify-center shrink-0 select-none ${
        isLightbox
          ? 'rounded-[44px] p-[9px] shadow-[0_28px_60px_-15px_rgba(0,0,0,0.55),inset_0_1px_1px_rgba(255,255,255,0.28)]'
          : 'rounded-[34px] p-[6.5px] shadow-[0_18px_36px_-12px_rgba(0,0,0,0.38),inset_0_1px_1px_rgba(255,255,255,0.26)]'
      } bg-gradient-to-b from-zinc-700 via-zinc-900 to-zinc-800 ring-1 ring-black/70 ${className}`}
    >
      {/* Left Side Hardware Buttons (Action + Volume Up / Down) */}
      <span
        aria-hidden="true"
        className={`absolute -left-[2.5px] top-[15%] w-[2.5px] rounded-l-xs bg-zinc-600 ${
          isLightbox ? 'h-5' : 'h-3.5'
        }`}
      />
      <span
        aria-hidden="true"
        className={`absolute -left-[2.5px] top-[23%] w-[2.5px] rounded-l-xs bg-zinc-600 ${
          isLightbox ? 'h-10' : 'h-7'
        }`}
      />
      <span
        aria-hidden="true"
        className={`absolute -left-[2.5px] top-[35%] w-[2.5px] rounded-l-xs bg-zinc-600 ${
          isLightbox ? 'h-10' : 'h-7'
        }`}
      />

      {/* Right Side Hardware Power Button */}
      <span
        aria-hidden="true"
        className={`absolute -right-[2.5px] top-[26%] w-[2.5px] rounded-r-xs bg-zinc-600 ${
          isLightbox ? 'h-14' : 'h-10'
        }`}
      />

      {/* Inner Black Glass Bezel & Screen */}
      <div
        className={`bg-black p-[2.5px] overflow-hidden ${
          isLightbox ? 'rounded-[36px]' : 'rounded-[28px]'
        }`}
      >
        <div
          className={`relative overflow-hidden bg-white ${
            isLightbox ? 'rounded-[33.5px]' : 'rounded-[25.5px]'
          }`}
        >
          <img
            src={src}
            alt={alt}
            loading={isLightbox ? 'eager' : 'lazy'}
            className={`block w-auto object-contain ${
              isLightbox ? 'max-h-[68vh]' : 'h-[330px] sm:h-[352px]'
            }`}
          />
          {/* Subtle iOS Home Indicator */}
          <span
            aria-hidden="true"
            className={`pointer-events-none absolute left-1/2 -translate-x-1/2 bottom-1.5 rounded-full bg-zinc-900/35 ${
              isLightbox ? 'w-24 h-1' : 'w-16 h-[3px]'
            }`}
          />
        </div>
      </div>
    </div>
  );
};

const WireframeTile: React.FC<{ screen: WireframeScreen; isLight: boolean }> = ({
  screen,
  isLight
}) => {
  const frameBg = isLight ? 'bg-white border-zinc-200/90' : 'bg-zinc-900 border-zinc-800';
  const sidebarBg = isLight ? 'bg-zinc-200/80' : 'bg-zinc-800';
  const blockBg = isLight ? 'bg-zinc-200/90' : 'bg-zinc-800';
  const subtleBg = isLight ? 'bg-zinc-100 border-zinc-200/80' : 'bg-zinc-950/60 border-zinc-800';
  const lineBg = isLight ? 'bg-zinc-300/90' : 'bg-zinc-700';

  return (
    <div className={`rounded-xl border overflow-hidden ${frameBg}`}>
      {/* Wireframe Browser / Screen Top Bar */}
      <div className={`px-3.5 py-2 border-b flex items-center justify-between text-[10px] ${
        isLight ? 'bg-zinc-50 border-zinc-200/80 text-zinc-500' : 'bg-zinc-950 border-zinc-800 text-zinc-400'
      }`}>
        <span className="font-medium truncate">{screen.title}</span>
        <div className="flex items-center gap-1">
          <span className={`w-1.5 h-1.5 rounded-full ${lineBg}`} />
          <span className={`w-1.5 h-1.5 rounded-full ${lineBg}`} />
          <span className={`w-1.5 h-1.5 rounded-full ${lineBg}`} />
        </div>
      </div>

      {/* Schematic Wireframe Interior */}
      <div className="p-3.5 aspect-[16/10] flex gap-3">
        {screen.layout !== 'search-hero' && screen.layout !== 'gallery' && (
          <div className={`w-12 sm:w-14 rounded-lg p-2 flex flex-col gap-2 shrink-0 ${sidebarBg}`}>
            <div className={`h-2.5 w-full rounded ${lineBg}`} />
            <div className={`h-1.5 w-4/5 rounded ${lineBg} opacity-70`} />
            <div className={`h-1.5 w-3/4 rounded ${lineBg} opacity-70`} />
            <div className={`h-1.5 w-full rounded ${lineBg} opacity-70`} />
            <div className={`h-1.5 w-2/3 rounded ${lineBg} opacity-70`} />
          </div>
        )}

        <div className="flex-1 flex flex-col justify-between gap-2.5 min-w-0">
          {screen.layout === 'profile' && (
            <>
              <div className="flex items-center gap-3">
                <div className={`w-14 h-12 rounded-lg border relative overflow-hidden shrink-0 ${subtleBg}`}>
                  <svg className="w-full h-full stroke-zinc-300 dark:stroke-zinc-700" viewBox="0 0 60 50">
                    <line x1="0" y1="0" x2="60" y2="50" strokeWidth="1" />
                    <line x1="60" y1="0" x2="0" y2="50" strokeWidth="1" />
                  </svg>
                </div>
                <div className="space-y-1.5 flex-1">
                  <div className={`h-2.5 w-2/3 rounded ${lineBg}`} />
                  <div className={`h-1.5 w-1/2 rounded ${blockBg}`} />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2 flex-1">
                {screen.labels.map((lbl) => (
                  <div key={lbl} className={`rounded-md border p-2 flex flex-col justify-between ${subtleBg}`}>
                    <span className="text-[9px] text-zinc-400 truncate">{lbl}</span>
                    <div className={`h-2 w-full rounded ${blockBg}`} />
                  </div>
                ))}
              </div>
            </>
          )}

          {screen.layout === 'tasks' && (
            <>
              <div className="flex items-center justify-between">
                <div className={`h-2.5 w-1/3 rounded ${lineBg}`} />
                <div className={`h-5 w-14 rounded ${blockBg}`} />
              </div>
              <div className="grid grid-cols-3 gap-2 flex-1">
                <div className={`col-span-2 rounded-lg border p-2.5 space-y-2 ${subtleBg}`}>
                  <div className={`h-2 w-1/2 rounded ${lineBg}`} />
                  <div className={`h-8 w-full rounded ${blockBg}`} />
                  <div className={`h-8 w-full rounded ${blockBg}`} />
                </div>
                <div className={`rounded-lg border p-2 space-y-2 ${subtleBg}`}>
                  {screen.labels.slice(0, 3).map((lbl) => (
                    <div key={lbl} className="space-y-1">
                      <span className="text-[8px] text-zinc-400 block truncate">{lbl}</span>
                      <div className={`h-3 w-full rounded ${blockBg}`} />
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}

          {screen.layout === 'dashboard' && (
            <>
              <div className={`rounded-lg p-2.5 flex items-center justify-between ${blockBg}`}>
                <div className="space-y-1.5 w-1/2">
                  <div className={`h-2.5 w-3/4 rounded ${lineBg}`} />
                  <div className={`h-1.5 w-1/2 rounded ${isLight ? 'bg-zinc-300/70' : 'bg-zinc-700/70'}`} />
                </div>
                <div className={`h-6 w-14 rounded ${lineBg}`} />
              </div>
              <div className="grid grid-cols-2 gap-2 flex-1">
                {screen.labels.map((lbl) => (
                  <div key={lbl} className={`rounded-lg border p-2 flex flex-col justify-between ${subtleBg}`}>
                    <span className="text-[9px] font-medium text-zinc-400 truncate">{lbl}</span>
                    <div className="space-y-1">
                      <div className={`h-2 w-4/5 rounded ${blockBg}`} />
                      <div className={`h-1.5 w-1/2 rounded ${blockBg}`} />
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}

          {screen.layout === 'notifications' && (
            <>
              <div className="flex items-center justify-between">
                <div className={`h-2.5 w-1/3 rounded ${lineBg}`} />
                <div className={`h-2 w-1/5 rounded ${blockBg}`} />
              </div>
              <div className="space-y-2 flex-1 flex flex-col justify-center">
                {screen.labels.map((lbl) => (
                  <div key={lbl} className={`rounded-md border px-2.5 py-1.5 flex items-center justify-between gap-2 ${subtleBg}`}>
                    <div className="flex items-center gap-2 min-w-0">
                      <div className={`w-3.5 h-3.5 rounded-full shrink-0 ${blockBg}`} />
                      <span className="text-[9px] text-zinc-500 dark:text-zinc-400 truncate">{lbl}</span>
                    </div>
                    <div className={`w-3 h-3 rounded-xs shrink-0 ${lineBg}`} />
                  </div>
                ))}
              </div>
            </>
          )}

          {screen.layout === 'mobile-grid' && (
            <>
              <div className={`flex-1 rounded-lg border relative overflow-hidden flex items-center justify-center ${subtleBg}`}>
                <svg className="w-full h-full stroke-zinc-300 dark:stroke-zinc-700 absolute inset-0" viewBox="0 0 160 80">
                  <line x1="0" y1="0" x2="160" y2="80" strokeWidth="1" />
                  <line x1="160" y1="0" x2="0" y2="80" strokeWidth="1" />
                </svg>
                <span className={`relative z-10 text-[9px] font-medium px-2 py-0.5 rounded ${
                  isLight ? 'bg-white/90 text-zinc-600' : 'bg-zinc-900/90 text-zinc-300'
                }`}>
                  {screen.labels[0]}
                </span>
              </div>
              <div className="grid grid-cols-3 gap-1.5">
                {screen.labels.slice(1).map((lbl) => (
                  <div key={lbl} className={`rounded-md border p-1.5 text-center ${subtleBg}`}>
                    <span className="text-[8px] text-zinc-400 block truncate">{lbl}</span>
                  </div>
                ))}
              </div>
            </>
          )}

          {screen.layout === 'map-list' && (
            <>
              <div className={`h-14 rounded-lg border flex items-center justify-center ${subtleBg}`}>
                <span className="text-[9px] text-zinc-400">Map / Area Pin View</span>
              </div>
              <div className="space-y-1.5 flex-1">
                {screen.labels.slice(0, 3).map((lbl) => (
                  <div key={lbl} className={`rounded-md border px-2 py-1.5 flex items-center justify-between ${subtleBg}`}>
                    <span className="text-[9px] text-zinc-500 dark:text-zinc-400">{lbl}</span>
                    <div className={`h-3 w-10 rounded ${lineBg}`} />
                  </div>
                ))}
              </div>
            </>
          )}

          {screen.layout === 'search-hero' && (
            <>
              <div className="flex items-center justify-between px-1">
                <div className={`h-2.5 w-14 rounded ${lineBg}`} />
                <div className="flex gap-2">
                  <div className={`h-2 w-8 rounded ${blockBg}`} />
                  <div className={`h-2 w-8 rounded ${blockBg}`} />
                  <div className={`h-3.5 w-12 rounded ${lineBg}`} />
                </div>
              </div>
              <div className={`h-16 rounded-lg border flex flex-col items-center justify-center gap-1.5 px-3 ${subtleBg}`}>
                <div className={`h-2.5 w-2/5 rounded ${lineBg}`} />
                <div className={`h-5 w-4/5 rounded border ${isLight ? 'bg-white border-zinc-300' : 'bg-zinc-900 border-zinc-700'}`} />
              </div>
              <div className="grid grid-cols-4 gap-1.5">
                {screen.labels.map((lbl) => (
                  <div key={lbl} className={`rounded border p-1.5 space-y-1 ${subtleBg}`}>
                    <div className={`h-6 w-full rounded-xs ${blockBg}`} />
                    <span className="text-[7px] text-zinc-400 block truncate">{lbl}</span>
                  </div>
                ))}
              </div>
            </>
          )}

          {screen.layout === 'gallery' && (
            <>
              <div className="flex items-center justify-between px-1">
                <div className={`h-2.5 w-20 rounded ${lineBg}`} />
                <div className={`h-2.5 w-8 rounded ${blockBg}`} />
              </div>
              <div className="grid grid-cols-2 gap-2.5 flex-1">
                {screen.labels.map((lbl) => (
                  <div key={lbl} className={`rounded-lg border p-2 flex flex-col justify-between ${subtleBg}`}>
                    <div className={`flex-1 rounded mb-1.5 ${blockBg}`} />
                    <span className="text-[8px] text-zinc-400 truncate">{lbl}</span>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export const LowFidelityWireframes: React.FC<WireframeBoardProps> = ({
  screens,
  isLight,
  useIPhoneMockup = false,
  sheetLayout = false,
  onInspectImage
}) => {
  const hasRealImages = screens.some((s) => Boolean(s.image));

  if (hasRealImages && sheetLayout) {
    return (
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
        {screens.map((screen, idx) => (
          <figure
            key={screen.title}
            className={`group rounded-2xl border overflow-hidden flex flex-col transition-colors ${
              isLight
                ? 'bg-white border-zinc-200/90 shadow-2xs hover:border-zinc-300'
                : 'bg-zinc-900/60 border-zinc-800 hover:border-zinc-700'
            }`}
          >
            {screen.image && (
              <button
                type="button"
                onClick={() =>
                  onInspectImage?.({
                    title: `${screen.title} — Low-Fidelity Wireframe`,
                    image: screen.image!
                  })
                }
                aria-label={`Inspect ${screen.title} low-fidelity wireframe`}
                className={`relative block w-full overflow-hidden bg-[#f9f9f9] ${
                  onInspectImage ? 'cursor-pointer' : 'cursor-default'
                }`}
              >
                <img
                  src={screen.image}
                  alt={`${screen.title} low-fidelity wireframe`}
                  loading="lazy"
                  className="w-full h-auto block object-contain transition-transform duration-300 ease-out group-hover:scale-[1.02]"
                />
                {onInspectImage && (
                  <span
                    aria-hidden="true"
                    className={`absolute top-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-[11px] font-medium shadow-sm opacity-0 group-hover:opacity-100 transition-opacity ${
                      isLight
                        ? 'bg-white/95 border-zinc-200 text-zinc-800'
                        : 'bg-zinc-900/90 border-zinc-700 text-zinc-100'
                    }`}
                  >
                    <Maximize2 className="w-3 h-3" />
                    <span>Inspect</span>
                  </span>
                )}
              </button>
            )}
            <figcaption
              className={`px-5 py-3.5 border-t flex items-center justify-between gap-2 text-xs ${
                isLight
                  ? 'border-zinc-100 text-zinc-800'
                  : 'border-zinc-800/80 text-zinc-200'
              }`}
            >
              <span className="font-semibold tracking-tight">{screen.title}</span>
              <span
                className={`font-mono text-[11px] tabular-nums ${
                  isLight ? 'text-zinc-400' : 'text-zinc-500'
                }`}
              >
                0{idx + 1}
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
    );
  }

  if (hasRealImages) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
        {screens.map((screen, idx) => (
          <figure
            key={screen.title}
            className={`rounded-2xl border overflow-hidden flex flex-col ${
              isLight
                ? 'bg-white border-zinc-200/90 shadow-2xs'
                : 'bg-zinc-900/60 border-zinc-800'
            }`}
          >
            <div
              className={`px-6 pt-7 pb-6 flex items-center justify-center ${
                isLight ? 'bg-[#f4f5f4]' : 'bg-zinc-950/70'
              }`}
            >
              {screen.image &&
                (useIPhoneMockup ? (
                  <IPhoneMockup
                    src={screen.image}
                    alt={`${screen.title} low-fidelity wireframe`}
                  />
                ) : (
                  <img
                    src={screen.image}
                    alt={`${screen.title} low-fidelity wireframe`}
                    loading="lazy"
                    className="h-[340px] sm:h-[370px] w-auto object-contain rounded-[24px] shadow-md border border-zinc-300/60 dark:border-zinc-700/70"
                  />
                ))}
            </div>
            <figcaption
              className={`px-5 py-3.5 border-t flex items-center justify-between gap-2 text-xs ${
                isLight
                  ? 'border-zinc-100 text-zinc-800'
                  : 'border-zinc-800/80 text-zinc-200'
              }`}
            >
              <span className="font-semibold tracking-tight">{screen.title}</span>
              <span
                className={`font-mono text-[11px] tabular-nums ${
                  isLight ? 'text-zinc-400' : 'text-zinc-500'
                }`}
              >
                0{idx + 1}
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-6">
      {screens.map((screen) => (
        <WireframeTile key={screen.title} screen={screen} isLight={isLight} />
      ))}
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 5. STYLE GUIDE & DESIGN SYSTEM BOARD                                       */
/* -------------------------------------------------------------------------- */

interface StyleGuideBoardProps {
  project: Project;
  isLight: boolean;
}

export const StyleGuideBoard: React.FC<StyleGuideBoardProps> = ({ project, isLight }) => {
  const accent = project.accentColor;
  const ds = project.designSystem;

  // Extended Style Guide layout (Primary + State Colors + Neutrals + Font Family & Type Scale table)
  if (ds.stateColors && ds.neutrals && ds.typeScale) {
    return (
      <div
        className={`rounded-2xl border p-6 sm:p-8 mt-6 space-y-10 ${
          isLight
            ? 'bg-white border-zinc-200/90 shadow-2xs'
            : 'bg-zinc-900/70 border-zinc-800'
        }`}
      >
        {/* Color Palette */}
        <div className="space-y-6">
          <h3 className={`text-base font-bold ${isLight ? 'text-zinc-900' : 'text-white'}`}>
            Color Palette
          </h3>

          {/* Primary Color */}
          <div>
            <p className={`text-xs font-medium mb-2.5 ${isLight ? 'text-zinc-600' : 'text-zinc-400'}`}>
              Primary Color
            </p>
            <div className="max-w-[200px]">
              <div
                className="h-14 rounded-lg shadow-2xs mb-2"
                style={{ backgroundColor: accent }}
              />
              <p className={`text-xs font-semibold ${isLight ? 'text-zinc-900' : 'text-zinc-100'}`}>
                Primary
              </p>
              <p className={`text-[10px] font-mono uppercase ${isLight ? 'text-zinc-500' : 'text-zinc-400'}`}>
                {accent}
              </p>
            </div>
          </div>

          {/* State Colors */}
          <div>
            <p className={`text-xs font-medium mb-2.5 ${isLight ? 'text-zinc-600' : 'text-zinc-400'}`}>
              State Colors
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-xl">
              {ds.stateColors.map((sc) => (
                <div key={sc.name}>
                  <div
                    className="h-12 rounded-lg shadow-2xs mb-1.5"
                    style={{ backgroundColor: sc.hex }}
                  />
                  <p className={`text-xs font-semibold ${isLight ? 'text-zinc-900' : 'text-zinc-100'}`}>
                    {sc.name}
                  </p>
                  <p className={`text-[10px] font-mono uppercase ${isLight ? 'text-zinc-500' : 'text-zinc-400'}`}>
                    {sc.hex}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Neutrals */}
          <div>
            <p className={`text-xs font-medium mb-2.5 ${isLight ? 'text-zinc-600' : 'text-zinc-400'}`}>
              Neutrals
            </p>
            <div className="grid grid-cols-3 sm:grid-cols-9 gap-2.5">
              {ds.neutrals.map((neutral) => (
                <div key={neutral.name}>
                  <div
                    className="h-11 rounded-md border border-zinc-200/80 dark:border-zinc-700 mb-1.5"
                    style={{ backgroundColor: neutral.hex }}
                  />
                  <p className={`text-[11px] font-medium truncate ${isLight ? 'text-zinc-800' : 'text-zinc-200'}`}>
                    {neutral.name}
                  </p>
                  <p className={`text-[9px] font-mono uppercase ${isLight ? 'text-zinc-500' : 'text-zinc-400'}`}>
                    {neutral.hex}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Typography */}
        <div className={`pt-8 border-t space-y-6 ${isLight ? 'border-zinc-200/80' : 'border-zinc-800'}`}>
          <h3 className={`text-base font-bold ${isLight ? 'text-zinc-900' : 'text-white'}`}>
            Typography
          </h3>

          {/* Aa Font Lockup + Weights */}
          <div className="flex flex-wrap items-center gap-6 sm:gap-10">
            <div className="flex items-center gap-4">
              <span
                className="text-4xl sm:text-5xl font-bold font-display leading-none"
                style={{ color: accent }}
              >
                Aa
              </span>
              <div>
                <span className={`text-xs font-semibold block ${isLight ? 'text-zinc-900' : 'text-zinc-100'}`}>
                  Font
                </span>
                <span className="text-sm font-medium" style={{ color: accent }}>
                  {ds.fontName}
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-5 text-xs">
              {[
                { weight: 'font-bold', label: 'Bold' },
                { weight: 'font-semibold', label: 'SemiBold' },
                { weight: 'font-medium', label: 'Medium' },
                { weight: 'font-normal', label: 'Regular' }
              ].map((w) => (
                <div key={w.label} className="flex items-center gap-2">
                  <span className={`text-base ${w.weight} ${isLight ? 'text-zinc-900' : 'text-zinc-100'}`}>
                    Aa
                  </span>
                  <div className="leading-tight">
                    <span className={`block text-[11px] ${w.weight}`} style={{ color: accent }}>
                      {ds.fontName}
                    </span>
                    <span className={`text-[10px] ${isLight ? 'text-zinc-500' : 'text-zinc-400'}`}>
                      {w.label}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Type Scale Table */}
          <div className="max-w-md overflow-hidden rounded-xl border border-zinc-200/80 dark:border-zinc-800">
            <div className={`grid grid-cols-2 px-4 py-2.5 text-xs font-semibold ${
              isLight ? 'bg-zinc-100 text-zinc-700' : 'bg-zinc-800/80 text-zinc-200'
            }`}>
              <span>Name</span>
              <span className="text-right">Font Size</span>
            </div>
            <div className={`divide-y ${isLight ? 'divide-zinc-100' : 'divide-zinc-800'}`}>
              {ds.typeScale.map((row) => (
                <div
                  key={row.name}
                  className="grid grid-cols-2 items-center px-4 py-2.5 text-xs"
                >
                  <span className={`font-medium ${isLight ? 'text-zinc-800' : 'text-zinc-200'}`}>
                    {row.name}
                  </span>
                  <span className={`text-right font-mono tabular-nums ${isLight ? 'text-zinc-600' : 'text-zinc-400'}`}>
                    {row.size}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`rounded-2xl border p-6 sm:p-8 mt-6 ${
        isLight
          ? 'bg-white border-zinc-200/90 shadow-2xs'
          : 'bg-zinc-900/70 border-zinc-800'
      }`}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Color Ramps, Button States & Inputs */}
        <div className="lg:col-span-7 space-y-7">
          {/* Swatch Palette */}
          <div>
            <p className={`text-[11px] font-mono uppercase tracking-wider mb-3 ${
              isLight ? 'text-zinc-500' : 'text-zinc-400'
            }`}>
              Color Palette
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {project.designSystem.colors.map((color) => (
                <div key={color.name} className="space-y-1.5">
                  <div className="grid grid-rows-3 h-20 rounded-lg overflow-hidden border border-zinc-200/80 dark:border-zinc-800">
                    <div style={{ backgroundColor: color.hex }} />
                    <div style={{ backgroundColor: color.hex, opacity: 0.7 }} />
                    <div style={{ backgroundColor: color.hex, opacity: 0.35 }} />
                  </div>
                  <p className={`text-xs font-semibold truncate ${isLight ? 'text-zinc-900' : 'text-zinc-100'}`}>
                    {color.name}
                  </p>
                  <p className={`text-[10px] font-mono uppercase ${isLight ? 'text-zinc-500' : 'text-zinc-400'}`}>
                    {color.hex}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Button States */}
          <div>
            <p className={`text-[11px] font-mono uppercase tracking-wider mb-3 ${
              isLight ? 'text-zinc-500' : 'text-zinc-400'
            }`}>
              Button Components
            </p>
            <div className="space-y-2.5">
              {/* Filled Row */}
              <div className="grid grid-cols-4 gap-2">
                <div
                  className="py-1.5 px-2 rounded-md text-center text-[10px] font-medium text-white"
                  style={{ backgroundColor: accent }}
                >
                  Enabled
                </div>
                <div
                  className="py-1.5 px-2 rounded-md text-center text-[10px] font-medium text-white opacity-85"
                  style={{ backgroundColor: accent }}
                >
                  Hover
                </div>
                <div
                  className="py-1.5 px-2 rounded-md text-center text-[10px] font-medium text-white opacity-70"
                  style={{ backgroundColor: accent }}
                >
                  Pressed
                </div>
                <div className={`py-1.5 px-2 rounded-md text-center text-[10px] font-medium ${
                  isLight ? 'bg-zinc-200 text-zinc-400' : 'bg-zinc-800 text-zinc-500'
                }`}>
                  Disabled
                </div>
              </div>

              {/* Outlined Row */}
              <div className="grid grid-cols-4 gap-2">
                <div
                  className="py-1.5 px-2 rounded-md text-center text-[10px] font-medium border"
                  style={{ borderColor: accent, color: accent }}
                >
                  Enabled
                </div>
                <div
                  className="py-1.5 px-2 rounded-md text-center text-[10px] font-medium border opacity-80"
                  style={{ borderColor: accent, color: accent }}
                >
                  Hover
                </div>
                <div
                  className="py-1.5 px-2 rounded-md text-center text-[10px] font-medium border opacity-60"
                  style={{ borderColor: accent, color: accent }}
                >
                  Pressed
                </div>
                <div className={`py-1.5 px-2 rounded-md text-center text-[10px] font-medium border ${
                  isLight ? 'border-zinc-200 text-zinc-400' : 'border-zinc-800 text-zinc-500'
                }`}>
                  Disabled
                </div>
              </div>
            </div>
          </div>

          {/* Input Field States */}
          <div>
            <p className={`text-[11px] font-mono uppercase tracking-wider mb-3 ${
              isLight ? 'text-zinc-500' : 'text-zinc-400'
            }`}>
              Input Fields
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              <div className={`px-2.5 py-2 rounded-md border text-[10px] ${
                isLight ? 'bg-white border-zinc-300 text-zinc-500' : 'bg-zinc-950 border-zinc-700 text-zinc-400'
              }`}>
                Default
              </div>
              <div
                className={`px-2.5 py-2 rounded-md border text-[10px] font-medium ${
                  isLight ? 'bg-white text-zinc-900' : 'bg-zinc-950 text-zinc-100'
                }`}
                style={{ borderColor: accent }}
              >
                Active
              </div>
              <div className={`px-2.5 py-2 rounded-md border text-[10px] text-rose-500 border-rose-400 ${
                isLight ? 'bg-rose-50/40' : 'bg-rose-950/20'
              }`}>
                Error
              </div>
              <div className={`px-2.5 py-2 rounded-md border text-[10px] ${
                isLight ? 'bg-zinc-100 border-zinc-200 text-zinc-400' : 'bg-zinc-900 border-zinc-800 text-zinc-500'
              }`}>
                Disabled
              </div>
            </div>
          </div>
        </div>

        {/* Right: Typography Scale Specimen */}
        <div className={`lg:col-span-5 lg:border-l lg:pl-8 space-y-2 ${
          isLight ? 'lg:border-zinc-200/80' : 'lg:border-zinc-800'
        }`}>
          <p className={`text-[11px] font-mono uppercase tracking-wider mb-3 ${
            isLight ? 'text-zinc-500' : 'text-zinc-400'
          }`}>
            Typography Scale
          </p>

          {ds.fontName && (
            <div className={`flex items-center gap-3.5 pb-3.5 mb-2 border-b ${
              isLight ? 'border-zinc-200/80' : 'border-zinc-800'
            }`}>
              <span
                className="text-3xl sm:text-4xl font-bold font-display leading-none tracking-tight"
                style={{ color: accent }}
              >
                Aa
              </span>
              <div>
                <span className={`text-[10px] font-mono uppercase tracking-wider block ${
                  isLight ? 'text-zinc-500' : 'text-zinc-400'
                }`}>
                  Typeface
                </span>
                <span className={`text-base font-bold tracking-tight ${
                  isLight ? 'text-zinc-950' : 'text-white'
                }`}>
                  {ds.fontName}
                </span>
              </div>
            </div>
          )}

          {ds.typeScale && ds.typeScale.length > 0 ? (
            <div className={`divide-y ${isLight ? 'divide-zinc-100' : 'divide-zinc-800/80'}`}>
              {ds.typeScale.map((row) => (
                <div
                  key={row.name}
                  className="flex items-baseline justify-between gap-3 py-1.5 text-xs"
                >
                  <span className={`font-medium ${isLight ? 'text-zinc-800' : 'text-zinc-200'}`}>
                    {row.name}
                  </span>
                  <span
                    className={`font-mono text-[11px] tabular-nums shrink-0 ${
                      isLight ? 'text-zinc-500' : 'text-zinc-400'
                    }`}
                  >
                    {row.size}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <>
              <div className={`space-y-1.5 ${isLight ? 'text-zinc-900' : 'text-zinc-100'}`}>
                <p className="text-2xl sm:text-3xl font-bold font-display tracking-tight leading-tight">
                  Title Header 1
                </p>
                <p className="text-xl sm:text-2xl font-semibold font-display tracking-tight leading-tight">
                  Title Header 2
                </p>
                <p className="text-lg font-medium font-display leading-snug">
                  Title Header 3
                </p>
              </div>

              <div className={`pt-3 space-y-1 ${isLight ? 'text-zinc-800' : 'text-zinc-200'}`}>
                <p className="text-base font-bold">Heading 1</p>
                <p className="text-sm font-semibold">Heading 2</p>
                <p className="text-xs font-semibold">Heading 3</p>
                <p className="text-xs font-medium">Heading 4</p>
              </div>

              <div className={`pt-3 space-y-1 ${isLight ? 'text-zinc-600' : 'text-zinc-400'}`}>
                <p className="text-xs font-semibold">Label 1</p>
                <p className="text-[11px] font-medium">Label 2</p>
                <p className="text-xs">Body 1 — Primary interface copy</p>
                <p className="text-[11px]">Body 2 — Supporting descriptions</p>
                <p className="text-[10px]">Body 3 — Metadata & captions</p>
              </div>
            </>
          )}

          <div className={`pt-4 mt-4 border-t text-[11px] leading-relaxed ${
            isLight ? 'border-zinc-200/80 text-zinc-500' : 'border-zinc-800 text-zinc-400'
          }`}>
            {project.designSystem.typography}
          </div>
        </div>
      </div>
    </div>
  );
};
