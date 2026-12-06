import React, { useState } from 'react';
import { 
  ArrowUpRight, 
  CheckCircle2, 
  Clock, 
  AlertTriangle, 
  TrendingUp, 
  Layers, 
  Activity, 
  Sliders, 
  Copy, 
  ShieldCheck,
  Check
} from 'lucide-react';

interface InteractiveDevicePreviewProps {
  projectId: string;
  theme?: 'dark' | 'light';
  variant?: 'compact' | 'expanded';
}

export const InteractiveDevicePreview: React.FC<InteractiveDevicePreviewProps> = ({
  projectId,
  theme = 'light',
  variant = 'compact'
}) => {
  const isLight = theme === 'light';

  // Payflow state
  const [fxRate, setFxRate] = useState(1485.50);
  const [countdown, setCountdown] = useState(14);
  const [selectedCurrency, setSelectedCurrency] = useState<'USD' | 'EUR' | 'GBP'>('USD');
  const [approvedCount, setApprovedCount] = useState(2);

  // OptiCore state
  const [selectedHub, setSelectedHub] = useState<'Ikeja' | 'Lekki' | 'Ibadan'>('Ikeja');
  const [showConflict, setShowConflict] = useState(true);

  // AuraSync state
  const [patientLogAdded, setPatientLogAdded] = useState(false);

  // Archiv state
  const [tokenFormat, setTokenFormat] = useState<'tailwind' | 'css' | 'figma'>('tailwind');
  const [copiedToken, setCopiedToken] = useState(false);

  // 1. PAYFLOW FINTECH PREVIEW
  if (projectId === 'payflow') {
    return (
      <div className={`relative w-full rounded-2xl border shadow-xl overflow-hidden font-sans select-none transition-colors duration-200 ${
        isLight 
          ? 'bg-white border-zinc-200/90 text-zinc-700 shadow-zinc-900/5' 
          : 'bg-[#0d0f14] border-zinc-800 text-zinc-300 shadow-2xl'
      }`}>
        {/* Laptop chassis top bar */}
        <div className={`flex items-center justify-between px-4 py-2.5 border-b text-xs ${
          isLight 
            ? 'bg-zinc-100/90 border-zinc-200 text-zinc-600' 
            : 'bg-[#14161d] border-zinc-800/80 text-zinc-400'
        }`}>
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5">
              <div className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
              <div className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
              <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
            </div>
            <span className={`ml-2 font-mono text-[11px] ${isLight ? 'text-zinc-600' : 'text-zinc-400'}`}>
              payflow.enterprise/treasury/settlements
            </span>
          </div>
          <div className="flex items-center gap-2 text-[11px]">
            <span className={`font-mono font-medium ${isLight ? 'text-emerald-700' : 'text-emerald-400'}`}>
              Live FX Feed
            </span>
            <span className={isLight ? 'text-zinc-300' : 'text-zinc-600'}>|</span>
            <span className={isLight ? 'text-zinc-500' : 'text-zinc-400'}>2-of-3 Authorized</span>
          </div>
        </div>

        {/* Console Header */}
        <div className={`p-4 md:p-6 ${isLight ? 'bg-white' : 'bg-[#0d0f14]'}`}>
          <div className={`flex flex-wrap items-center justify-between gap-4 pb-4 border-b ${
            isLight ? 'border-zinc-200' : 'border-zinc-800'
          }`}>
            <div>
              <div className="flex items-center gap-2">
                <span className={`text-xs uppercase tracking-wider font-mono ${
                  isLight ? 'text-zinc-500' : 'text-zinc-400'
                }`}>Treasury Account · Batch #8492</span>
                <span className={`text-[10px] px-1.5 py-0.5 rounded font-mono border ${
                  isLight 
                    ? 'bg-emerald-50 text-emerald-800 border-emerald-200 font-semibold' 
                    : 'bg-emerald-950/60 text-emerald-400 border border-emerald-800/60'
                }`}>
                  Guaranteed Rate
                </span>
              </div>
              <div className="flex items-baseline gap-2 mt-1">
                <span className={`text-2xl md:text-3xl font-bold tracking-tight font-mono ${
                  isLight ? 'text-zinc-950' : 'text-white'
                }`}>$124,580.00</span>
                <span className={`text-xs font-mono ${isLight ? 'text-zinc-500' : 'text-zinc-400'}`}>
                  USD Payout Balance
                </span>
              </div>
            </div>

            {/* Currency selector & FX quote */}
            <div className={`flex items-center gap-2 p-1.5 rounded-lg border ${
              isLight ? 'bg-zinc-50 border-zinc-200' : 'bg-zinc-900 border-zinc-800'
            }`}>
              {(['USD', 'EUR', 'GBP'] as const).map((curr) => (
                <button
                  key={curr}
                  type="button"
                  onClick={() => {
                    setSelectedCurrency(curr);
                    setFxRate(curr === 'USD' ? 1485.50 : curr === 'EUR' ? 1598.20 : 1880.10);
                  }}
                  className={`px-2.5 py-1 text-xs rounded font-mono transition-colors cursor-pointer ${
                    selectedCurrency === curr 
                      ? isLight 
                        ? 'bg-white text-zinc-950 shadow-2xs font-semibold' 
                        : 'bg-zinc-800 text-white shadow-sm' 
                      : isLight 
                        ? 'text-zinc-600 hover:text-zinc-950' 
                        : 'text-zinc-400 hover:text-zinc-200'
                  }`}
                >
                  {curr}/NGN
                </button>
              ))}
              <div className={`px-2 text-right border-l ${isLight ? 'border-zinc-200' : 'border-zinc-800'}`}>
                <span className={`block text-[10px] ${isLight ? 'text-zinc-500' : 'text-zinc-400'}`}>Locked Rate</span>
                <span className={`font-mono text-xs font-bold ${isLight ? 'text-emerald-700' : 'text-emerald-400'}`}>
                  ₦{fxRate.toFixed(2)}
                </span>
              </div>
            </div>
          </div>

          {/* Interactive Batch Summary Cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 my-4">
            <div className={`p-3 rounded-lg border ${
              isLight ? 'bg-zinc-50/70 border-zinc-200/80' : 'bg-zinc-900/70 border-zinc-800/80'
            }`}>
              <span className={`block text-[11px] ${isLight ? 'text-zinc-500' : 'text-zinc-400'}`}>
                Selected Beneficiaries
              </span>
              <span className={`text-base font-semibold font-mono ${isLight ? 'text-zinc-900' : 'text-white'}`}>
                42 Entities
              </span>
            </div>
            <div className={`p-3 rounded-lg border ${
              isLight ? 'bg-zinc-50/70 border-zinc-200/80' : 'bg-zinc-900/70 border-zinc-800/80'
            }`}>
              <span className={`block text-[11px] ${isLight ? 'text-zinc-500' : 'text-zinc-400'}`}>
                Total Net Settlement
              </span>
              <span className={`text-base font-semibold font-mono ${isLight ? 'text-zinc-900' : 'text-white'}`}>
                ₦62,391,000
              </span>
            </div>
            <div className={`p-3 rounded-lg border ${
              isLight ? 'bg-zinc-50/70 border-zinc-200/80' : 'bg-zinc-900/70 border-zinc-800/80'
            }`}>
              <span className={`block text-[11px] ${isLight ? 'text-zinc-500' : 'text-zinc-400'}`}>
                Rate Lock Countdown
              </span>
              <div className="flex items-center gap-1.5 mt-0.5">
                <Clock className={`w-3.5 h-3.5 ${isLight ? 'text-amber-600' : 'text-amber-400'}`} />
                <span className={`text-base font-semibold font-mono ${isLight ? 'text-amber-700' : 'text-amber-400'}`}>
                  00:{countdown.toString().padStart(2, '0')}
                </span>
              </div>
            </div>
            <div className={`p-3 rounded-lg border ${
              isLight ? 'bg-zinc-50/70 border-zinc-200/80' : 'bg-zinc-900/70 border-zinc-800/80'
            }`}>
              <span className={`block text-[11px] ${isLight ? 'text-zinc-500' : 'text-zinc-400'}`}>
                Signatures
              </span>
              <div className="flex items-center gap-1.5 mt-0.5">
                <ShieldCheck className={`w-3.5 h-3.5 ${isLight ? 'text-emerald-600' : 'text-emerald-400'}`} />
                <span className={`text-base font-semibold font-mono ${isLight ? 'text-zinc-900' : 'text-white'}`}>
                  {approvedCount} of 3 Required
                </span>
              </div>
            </div>
          </div>

          {/* Mini Data Grid */}
          <div className={`border rounded-lg overflow-hidden text-xs ${
            isLight ? 'border-zinc-200 bg-white' : 'border-zinc-800 bg-zinc-950/40'
          }`}>
            <div className={`grid grid-cols-12 px-3 py-2 border-b font-mono text-[11px] ${
              isLight ? 'bg-zinc-100/70 border-zinc-200 text-zinc-600' : 'bg-zinc-900/50 border-zinc-800 text-zinc-400'
            }`}>
              <div className="col-span-4">Beneficiary Entity</div>
              <div className="col-span-3">Destination Bank</div>
              <div className="col-span-3 text-right">Amount (NGN)</div>
              <div className="col-span-2 text-right">Status</div>
            </div>
            
            <div className={`divide-y font-mono text-[11px] ${
              isLight ? 'divide-zinc-100' : 'divide-zinc-800/50'
            }`}>
              <div className={`grid grid-cols-12 px-3 py-2 items-center ${
                isLight ? 'hover:bg-zinc-50' : 'hover:bg-zinc-900/30'
              }`}>
                <div className={`col-span-4 font-sans truncate font-medium ${isLight ? 'text-zinc-900' : 'text-zinc-200'}`}>
                  SwiftLogistics West Africa Ltd
                </div>
                <div className={`col-span-3 truncate ${isLight ? 'text-zinc-500' : 'text-zinc-400'}`}>
                  Access Bank · 0244***
                </div>
                <div className={`col-span-3 text-right ${isLight ? 'text-zinc-900' : 'text-zinc-200'}`}>
                  ₦18,400,000
                </div>
                <div className="col-span-2 text-right">
                  <span className={`text-[10px] px-1.5 py-0.5 rounded border ${
                    isLight 
                      ? 'text-emerald-800 bg-emerald-50 border-emerald-200 font-semibold' 
                      : 'text-emerald-400 bg-emerald-950/60 border-emerald-900/50'
                  }`}>
                    Verified
                  </span>
                </div>
              </div>

              <div className={`grid grid-cols-12 px-3 py-2 items-center ${
                isLight ? 'hover:bg-zinc-50' : 'hover:bg-zinc-900/30'
              }`}>
                <div className={`col-span-4 font-sans truncate font-medium ${isLight ? 'text-zinc-900' : 'text-zinc-200'}`}>
                  GrainCorp Agro Commodities
                </div>
                <div className={`col-span-3 truncate ${isLight ? 'text-zinc-500' : 'text-zinc-400'}`}>
                  Stanbic IBTC · 9011***
                </div>
                <div className={`col-span-3 text-right ${isLight ? 'text-zinc-900' : 'text-zinc-200'}`}>
                  ₦24,850,000
                </div>
                <div className="col-span-2 text-right">
                  <span className={`text-[10px] px-1.5 py-0.5 rounded border ${
                    isLight 
                      ? 'text-emerald-800 bg-emerald-50 border-emerald-200 font-semibold' 
                      : 'text-emerald-400 bg-emerald-950/60 border-emerald-900/50'
                  }`}>
                    Verified
                  </span>
                </div>
              </div>

              <div className={`grid grid-cols-12 px-3 py-2 items-center ${
                isLight ? 'hover:bg-zinc-50' : 'hover:bg-zinc-900/30'
              }`}>
                <div className={`col-span-4 font-sans truncate font-medium ${isLight ? 'text-zinc-900' : 'text-zinc-200'}`}>
                  PrimePack Packaging Hub
                </div>
                <div className={`col-span-3 truncate ${isLight ? 'text-zinc-500' : 'text-zinc-400'}`}>
                  Zenith Bank · 1018***
                </div>
                <div className={`col-span-3 text-right ${isLight ? 'text-zinc-900' : 'text-zinc-200'}`}>
                  ₦19,141,000
                </div>
                <div className="col-span-2 text-right">
                  <span className={`text-[10px] px-1.5 py-0.5 rounded border ${
                    isLight 
                      ? 'text-amber-800 bg-amber-50 border-amber-200 font-semibold' 
                      : 'text-amber-400 bg-amber-950/60 border-amber-900/50'
                  }`}>
                    Hold: Dual Auth
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive footer action bar */}
          <div className={`flex items-center justify-between mt-4 pt-3 border-t text-xs ${
            isLight ? 'border-zinc-200' : 'border-zinc-800'
          }`}>
            <button
              type="button"
              onClick={() => {
                setApprovedCount(prev => prev === 2 ? 3 : 2);
              }}
              className={`px-3 py-1.5 rounded font-mono transition-colors flex items-center gap-1.5 cursor-pointer border ${
                isLight 
                  ? 'bg-zinc-100 hover:bg-zinc-200 border-zinc-200 text-zinc-800' 
                  : 'bg-zinc-800 hover:bg-zinc-700 border-zinc-700 text-zinc-200'
              }`}
            >
              <CheckCircle2 className={`w-3.5 h-3.5 ${
                approvedCount === 3 
                  ? isLight ? 'text-emerald-600' : 'text-emerald-400'
                  : isLight ? 'text-zinc-400' : 'text-zinc-500'
              }`} />
              <span>{approvedCount === 3 ? 'Revoke Signatory' : 'Simulate 3rd Signatory'}</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  // 2. OPTICORE LOGISTICS PREVIEW
  if (projectId === 'opticore') {
    return (
      <div className={`relative w-full rounded-2xl border shadow-xl overflow-hidden font-sans select-none transition-colors duration-200 ${
        isLight 
          ? 'bg-white border-zinc-200/90 text-zinc-700 shadow-zinc-900/5' 
          : 'bg-[#111317] border-zinc-800 text-zinc-300 shadow-2xl'
      }`}>
        {/* Hub Navigation */}
        <div className={`flex items-center justify-between px-4 py-2.5 border-b text-xs ${
          isLight ? 'bg-zinc-100/90 border-zinc-200' : 'bg-[#171a21] border-zinc-800'
        }`}>
          <div className="flex items-center gap-2">
            <span className={`font-semibold tracking-wide ${isLight ? 'text-zinc-900' : 'text-white'}`}>
              OptiCore Operations
            </span>
            <span className={isLight ? 'text-zinc-300' : 'text-zinc-600'}>/</span>
            <span className={isLight ? 'text-zinc-600' : 'text-zinc-400'}>Regional Fleet Scheduler</span>
          </div>
          <div className="flex items-center gap-1.5">
            {(['Ikeja', 'Lekki', 'Ibadan'] as const).map((hub) => (
              <button
                key={hub}
                type="button"
                onClick={() => setSelectedHub(hub)}
                className={`px-2 py-0.5 rounded text-[11px] font-mono transition-colors cursor-pointer border ${
                  selectedHub === hub 
                    ? isLight
                      ? 'bg-amber-100 text-amber-900 border-amber-300 font-semibold'
                      : 'bg-amber-500/20 text-amber-300 border-amber-500/40' 
                    : isLight
                      ? 'bg-transparent border-transparent text-zinc-600 hover:text-zinc-950'
                      : 'bg-transparent border-transparent text-zinc-400 hover:text-zinc-200'
                }`}
              >
                Hub {hub}
              </button>
            ))}
          </div>
        </div>

        {/* Dispatch Console View */}
        <div className={`p-4 md:p-6 ${isLight ? 'bg-white' : 'bg-[#111317]'}`}>
          {/* Telemetry Strip */}
          <div className="grid grid-cols-3 gap-3 mb-4">
            <div className={`p-3 rounded-lg border ${
              isLight ? 'bg-zinc-50 border-zinc-200' : 'bg-zinc-900/60 border-zinc-800'
            }`}>
              <span className={`text-[11px] block ${isLight ? 'text-zinc-500' : 'text-zinc-400'}`}>
                Active Vehicles En Route
              </span>
              <span className={`text-xl font-bold font-mono ${isLight ? 'text-zinc-900' : 'text-white'}`}>
                18 / 22 Trucks
              </span>
            </div>
            <div className={`p-3 rounded-lg border ${
              isLight ? 'bg-zinc-50 border-zinc-200' : 'bg-zinc-900/60 border-zinc-800'
            }`}>
              <span className={`text-[11px] block ${isLight ? 'text-zinc-500' : 'text-zinc-400'}`}>
                On-Time Dispatch SLA
              </span>
              <span className={`text-xl font-bold font-mono ${isLight ? 'text-emerald-700' : 'text-emerald-400'}`}>
                96.4%
              </span>
            </div>
            <div className={`p-3 rounded-lg border ${
              isLight ? 'bg-zinc-50 border-zinc-200' : 'bg-zinc-900/60 border-zinc-800'
            }`}>
              <span className={`text-[11px] block ${isLight ? 'text-zinc-500' : 'text-zinc-400'}`}>
                Shift Rest Compliance
              </span>
              <span className={`text-xl font-bold font-mono ${isLight ? 'text-amber-700' : 'text-amber-400'}`}>
                {showConflict ? '1 Violation' : '100% Clear'}
              </span>
            </div>
          </div>

          {/* Interactive Dispatch Timeline Mockup */}
          <div className={`border rounded-lg p-3 ${
            isLight ? 'border-zinc-200 bg-zinc-50/50' : 'border-zinc-800 bg-zinc-950/50'
          }`}>
            <div className={`flex items-center justify-between pb-2 mb-2 border-b text-[11px] font-mono ${
              isLight ? 'border-zinc-200 text-zinc-500' : 'border-zinc-800 text-zinc-400'
            }`}>
              <span>Driver & Unit</span>
              <div className="flex gap-8">
                <span>06:00</span>
                <span>09:00</span>
                <span>12:00</span>
                <span>15:00</span>
                <span>18:00</span>
              </div>
            </div>

            <div className="space-y-2.5 text-xs">
              {/* Row 1 */}
              <div className="flex items-center gap-2">
                <div className={`w-28 shrink-0 font-mono text-[11px] ${isLight ? 'text-zinc-800' : 'text-zinc-300'}`}>
                  <span>TRK-09 (T. Adeleke)</span>
                </div>
                <div className={`flex-1 h-7 rounded relative overflow-hidden flex items-center px-2 ${
                  isLight ? 'bg-zinc-200/80' : 'bg-zinc-900'
                }`}>
                  <div className="absolute left-[10%] w-[55%] h-5 bg-blue-600/30 border border-blue-500/60 rounded flex items-center px-2 text-[10px] text-blue-900 font-medium truncate">
                    Trip #109: Lagos → Sagamu Industrial
                  </div>
                </div>
              </div>

              {/* Row 2 - with conflict toggle */}
              <div className="flex items-center gap-2">
                <div className={`w-28 shrink-0 font-mono text-[11px] ${isLight ? 'text-zinc-800' : 'text-zinc-300'}`}>
                  <span>TRK-14 (K. Bello)</span>
                </div>
                <div className={`flex-1 h-7 rounded relative overflow-hidden flex items-center px-2 ${
                  isLight ? 'bg-zinc-200/80' : 'bg-zinc-900'
                }`}>
                  <div className="absolute left-[25%] w-[40%] h-5 bg-emerald-600/30 border border-emerald-500/60 rounded flex items-center px-2 text-[10px] text-emerald-950 font-medium truncate">
                    Trip #112: Ikeja → Apapa Port
                  </div>
                  {showConflict && (
                    <div className="absolute left-[62%] w-[32%] h-5 bg-amber-500/40 border border-amber-600 rounded flex items-center px-1.5 text-[10px] text-amber-950 font-bold animate-pulse">
                      <AlertTriangle className="w-3 h-3 mr-1 shrink-0 text-amber-700" />
                      <span className="truncate">Rest Period Conflict</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Row 3 */}
              <div className="flex items-center gap-2">
                <div className={`w-28 shrink-0 font-mono text-[11px] ${isLight ? 'text-zinc-800' : 'text-zinc-300'}`}>
                  <span>TRK-22 (E. Okon)</span>
                </div>
                <div className={`flex-1 h-7 rounded relative overflow-hidden flex items-center px-2 ${
                  isLight ? 'bg-zinc-200/80' : 'bg-zinc-900'
                }`}>
                  <div className="absolute left-[40%] w-[50%] h-5 bg-purple-600/30 border border-purple-500/60 rounded flex items-center px-2 text-[10px] text-purple-900 font-medium truncate">
                    Trip #118: Lekki → Benin Corridor
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive footer action bar */}
          <div className={`flex items-center justify-between mt-4 pt-3 border-t text-xs ${
            isLight ? 'border-zinc-200' : 'border-zinc-800'
          }`}>
            <button
              type="button"
              onClick={() => setShowConflict(!showConflict)}
              className={`px-3 py-1.5 rounded font-mono transition-colors flex items-center gap-1.5 cursor-pointer border ${
                isLight 
                  ? 'bg-zinc-100 hover:bg-zinc-200 border-zinc-200 text-zinc-800' 
                  : 'bg-zinc-800 hover:bg-zinc-700 border-zinc-700 text-zinc-200'
              }`}
            >
              <Sliders className={`w-3.5 h-3.5 ${isLight ? 'text-amber-700' : 'text-amber-400'}`} />
              <span>{showConflict ? 'Resolve Conflict' : 'Simulate Route Conflict'}</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  // 3. AURASYNC HEALTHTECH PREVIEW
  if (projectId === 'aurasync') {
    return (
      <div className={`relative w-full rounded-2xl border shadow-xl overflow-hidden font-sans select-none transition-colors duration-200 ${
        isLight 
          ? 'bg-white border-zinc-200/90 text-zinc-700 shadow-zinc-900/5' 
          : 'bg-[#0f1118] border-zinc-800 text-zinc-300 shadow-2xl'
      }`}>
        {/* Device frame header */}
        <div className={`flex items-center justify-between px-4 py-2.5 border-b text-xs ${
          isLight ? 'bg-zinc-100/90 border-zinc-200' : 'bg-[#161924] border-zinc-800'
        }`}>
          <div className="flex items-center gap-2">
            <span className={`font-semibold ${isLight ? 'text-zinc-900' : 'text-white'}`}>
              AuraSync Clinical Suite
            </span>
            <span className={isLight ? 'text-zinc-300' : 'text-zinc-600'}>|</span>
            <span className={`font-mono ${isLight ? 'text-indigo-700' : 'text-indigo-400'}`}>
              Patient App + Clinician Console
            </span>
          </div>
          <div className={`flex items-center gap-1.5 text-[11px] font-mono ${
            isLight ? 'text-emerald-700 font-medium' : 'text-emerald-400'
          }`}>
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>WCAG AAA Compliant</span>
          </div>
        </div>

        {/* Dual Screen Display */}
        <div className={`p-4 md:p-6 ${isLight ? 'bg-white' : 'bg-[#0f1118]'}`}>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-stretch">
            {/* Left: Patient Mobile Phone Mockup */}
            <div className={`md:col-span-5 rounded-xl border p-4 shadow-sm flex flex-col justify-between ${
              isLight ? 'bg-zinc-50 border-zinc-200' : 'bg-zinc-900 border-zinc-700'
            }`}>
              <div>
                <div className={`flex items-center justify-between text-xs pb-2 border-b ${
                  isLight ? 'border-zinc-200 text-zinc-500' : 'border-zinc-800 text-zinc-400'
                }`}>
                  <span>9:41 AM</span>
                  <span className={`font-mono ${isLight ? 'text-indigo-700' : 'text-indigo-300'}`}>
                    Mrs. Adewale (62y)
                  </span>
                </div>
                <div className="mt-3">
                  <span className={`text-[11px] uppercase tracking-wider ${isLight ? 'text-zinc-500' : 'text-zinc-400'}`}>
                    Morning Reading
                  </span>
                  <div className="flex items-baseline gap-2 mt-1">
                    <span className={`text-3xl font-extrabold font-mono ${isLight ? 'text-zinc-950' : 'text-white'}`}>
                      {patientLogAdded ? '126 / 82' : '134 / 88'}
                    </span>
                    <span className={`text-xs font-mono ${isLight ? 'text-zinc-500' : 'text-zinc-400'}`}>
                      mmHg
                    </span>
                  </div>
                  <div className={`mt-2 inline-flex items-center gap-1.5 text-xs px-2 py-0.5 rounded border ${
                    isLight 
                      ? 'bg-emerald-50 text-emerald-800 border-emerald-200 font-semibold' 
                      : 'bg-emerald-950/60 text-emerald-400 border-emerald-800/50'
                  }`}>
                    <Check className="w-3 h-3" />
                    <span>Within Target Boundary</span>
                  </div>
                </div>

                {/* 7-day sparkline representation */}
                <div className={`mt-4 pt-3 border-t ${isLight ? 'border-zinc-200' : 'border-zinc-800'}`}>
                  <span className={`text-[11px] block mb-2 ${isLight ? 'text-zinc-500' : 'text-zinc-400'}`}>
                    7-Day Systolic Trend
                  </span>
                  <div className={`flex items-end gap-1.5 h-12 p-2 rounded ${
                    isLight ? 'bg-zinc-200/60' : 'bg-zinc-950/50'
                  }`}>
                    {[138, 132, 128, 135, 130, 134, patientLogAdded ? 126 : 134].map((val, idx) => (
                      <div key={idx} className="flex-1 flex flex-col items-center gap-1">
                        <div 
                          className={`w-full rounded-t ${idx === 6 ? 'bg-indigo-600' : isLight ? 'bg-zinc-400' : 'bg-zinc-700'}`}
                          style={{ height: `${(val - 110) * 1.5}px` }}
                        />
                        <span className={`text-[8px] ${isLight ? 'text-zinc-600' : 'text-zinc-500'}`}>D{idx+1}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setPatientLogAdded(!patientLogAdded)}
                className="mt-4 w-full py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-semibold font-sans transition-colors flex items-center justify-center gap-1.5 shadow-sm cursor-pointer"
              >
                <Activity className="w-3.5 h-3.5" />
                <span>{patientLogAdded ? 'Reset Simulated Entry' : 'Log New Reading (1-Tap)'}</span>
              </button>
            </div>

            {/* Right: Clinician Triage Queue */}
            <div className={`md:col-span-7 rounded-xl border p-4 flex flex-col justify-between ${
              isLight ? 'bg-zinc-50/70 border-zinc-200' : 'bg-zinc-900/60 border-zinc-800'
            }`}>
              <div>
                <div className={`flex items-center justify-between pb-2 border-b text-xs ${
                  isLight ? 'border-zinc-200' : 'border-zinc-800'
                }`}>
                  <span className={`font-semibold ${isLight ? 'text-zinc-900' : 'text-white'}`}>
                    Community Health Triage Queue
                  </span>
                  <span className={`text-[11px] font-mono ${isLight ? 'text-zinc-500' : 'text-zinc-400'}`}>
                    14 Monitored Patients
                  </span>
                </div>

                <div className="mt-3 space-y-2 text-xs">
                  <div className={`p-2.5 rounded border flex items-center justify-between ${
                    isLight ? 'bg-white border-zinc-200' : 'bg-zinc-950/60 border-zinc-800'
                  }`}>
                    <div>
                      <div className={`font-semibold ${isLight ? 'text-zinc-900' : 'text-white'}`}>
                        Adewale, Folake (62)
                      </div>
                      <div className={`text-[11px] ${isLight ? 'text-zinc-500' : 'text-zinc-400'}`}>
                        Hypertension Stage 1 · Last log: 12m ago
                      </div>
                    </div>
                    <div className="text-right">
                      <div className={`font-mono font-semibold ${isLight ? 'text-emerald-700' : 'text-emerald-400'}`}>
                        {patientLogAdded ? '126/82' : '134/88'}
                      </div>
                      <span className={`text-[10px] ${isLight ? 'text-zinc-500' : 'text-zinc-400'}`}>
                        Stable
                      </span>
                    </div>
                  </div>

                  <div className={`p-2.5 rounded border flex items-center justify-between ${
                    isLight ? 'bg-amber-50/60 border-amber-200' : 'bg-zinc-950/60 border-amber-900/40'
                  }`}>
                    <div>
                      <div className={`font-semibold ${isLight ? 'text-zinc-900' : 'text-white'}`}>
                        Musa, Ibrahim (58)
                      </div>
                      <div className={`text-[11px] ${isLight ? 'text-zinc-500' : 'text-zinc-400'}`}>
                        Missed 3 consecutive readings · Medication refill?
                      </div>
                    </div>
                    <div className="text-right">
                      <span className={`text-[10px] px-1.5 py-0.5 rounded border ${
                        isLight 
                          ? 'bg-amber-100 text-amber-900 border-amber-300 font-semibold' 
                          : 'bg-amber-950/80 text-amber-300 border-amber-800/50'
                      }`}>
                        Follow-up Call
                      </span>
                    </div>
                  </div>

                  <div className={`p-2.5 rounded border flex items-center justify-between ${
                    isLight ? 'bg-white border-zinc-200' : 'bg-zinc-950/60 border-zinc-800'
                  }`}>
                    <div>
                      <div className={`font-semibold ${isLight ? 'text-zinc-900' : 'text-white'}`}>
                        Eze, Chinyere (49)
                      </div>
                      <div className={`text-[11px] ${isLight ? 'text-zinc-500' : 'text-zinc-400'}`}>
                        Post-partum hypertension · Trend declining
                      </div>
                    </div>
                    <div className="text-right">
                      <div className={`font-mono font-semibold ${isLight ? 'text-emerald-700' : 'text-emerald-400'}`}>
                        120/78
                      </div>
                      <span className={`text-[10px] ${isLight ? 'text-zinc-500' : 'text-zinc-400'}`}>
                        Normal
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 4. ARCHIV DESIGN SYSTEM PREVIEW
  return (
    <div className={`relative w-full rounded-2xl border shadow-xl overflow-hidden font-sans select-none transition-colors duration-200 ${
      isLight 
        ? 'bg-white border-zinc-200/90 text-zinc-700 shadow-zinc-900/5' 
        : 'bg-[#0b101b] border-zinc-800 text-zinc-300 shadow-2xl'
    }`}>
      {/* Bar */}
      <div className={`flex items-center justify-between px-4 py-2.5 border-b text-xs ${
        isLight ? 'bg-zinc-100/90 border-zinc-200' : 'bg-[#121929] border-zinc-800'
      }`}>
        <div className="flex items-center gap-2">
          <Layers className={`w-3.5 h-3.5 ${isLight ? 'text-cyan-700' : 'text-cyan-400'}`} />
          <span className={`font-semibold ${isLight ? 'text-zinc-900' : 'text-white'}`}>
            Archiv Token Engine
          </span>
          <span className={isLight ? 'text-zinc-300' : 'text-zinc-600'}>/</span>
          <span className={`font-mono ${isLight ? 'text-cyan-800 font-medium' : 'text-cyan-300'}`}>
            Figma-to-Code Pipeline
          </span>
        </div>
        <div className={`flex items-center gap-1 p-0.5 rounded border text-[11px] font-mono ${
          isLight ? 'bg-zinc-200/80 border-zinc-300' : 'bg-zinc-900 border-zinc-800'
        }`}>
          {(['tailwind', 'css', 'figma'] as const).map(fmt => (
            <button
              key={fmt}
              type="button"
              onClick={() => setTokenFormat(fmt)}
              className={`px-2 py-0.5 rounded capitalize cursor-pointer transition-colors ${
                tokenFormat === fmt 
                  ? isLight
                    ? 'bg-white text-cyan-900 shadow-2xs font-semibold'
                    : 'bg-cyan-500/20 text-cyan-300' 
                  : isLight 
                    ? 'text-zinc-600 hover:text-zinc-950' 
                    : 'text-zinc-400'
              }`}
            >
              {fmt}
            </button>
          ))}
        </div>
      </div>

      {/* Token Grid */}
      <div className={`p-4 md:p-6 ${isLight ? 'bg-white' : 'bg-[#0b101b]'}`}>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
          <div className={`p-3 rounded-lg border ${
            isLight ? 'bg-zinc-50 border-zinc-200' : 'bg-zinc-900/60 border-zinc-800'
          }`}>
            <div className="w-full h-8 rounded bg-cyan-500 mb-2 shadow-xs" />
            <span className={`text-xs font-mono block ${isLight ? 'text-zinc-900 font-medium' : 'text-white'}`}>
              color.accent.primary
            </span>
            <span className={`text-[10px] font-mono ${isLight ? 'text-zinc-500' : 'text-zinc-400'}`}>
              #06b6d4 · AAA 9.8:1
            </span>
          </div>
          <div className={`p-3 rounded-lg border ${
            isLight ? 'bg-zinc-50 border-zinc-200' : 'bg-zinc-900/60 border-zinc-800'
          }`}>
            <div className="w-full h-8 rounded bg-[#10b981] mb-2 shadow-xs" />
            <span className={`text-xs font-mono block ${isLight ? 'text-zinc-900 font-medium' : 'text-white'}`}>
              color.semantic.success
            </span>
            <span className={`text-[10px] font-mono ${isLight ? 'text-zinc-500' : 'text-zinc-400'}`}>
              #10b981 · AAA 12.1:1
            </span>
          </div>
          <div className={`p-3 rounded-lg border ${
            isLight ? 'bg-zinc-50 border-zinc-200' : 'bg-zinc-900/60 border-zinc-800'
          }`}>
            <div className="w-full h-8 rounded bg-[#f59e0b] mb-2 shadow-xs" />
            <span className={`text-xs font-mono block ${isLight ? 'text-zinc-900 font-medium' : 'text-white'}`}>
              color.semantic.warning
            </span>
            <span className={`text-[10px] font-mono ${isLight ? 'text-zinc-500' : 'text-zinc-400'}`}>
              #f59e0b · AA 4.6:1
            </span>
          </div>
          <div className={`p-3 rounded-lg border ${
            isLight ? 'bg-zinc-50 border-zinc-200' : 'bg-zinc-900/60 border-zinc-800'
          }`}>
            <div className={`w-full h-8 rounded mb-2 border shadow-xs ${
              isLight ? 'bg-white border-zinc-300' : 'bg-[#0b101b] border-zinc-700'
            }`} />
            <span className={`text-xs font-mono block ${isLight ? 'text-zinc-900 font-medium' : 'text-white'}`}>
              color.canvas.base
            </span>
            <span className={`text-[10px] font-mono ${isLight ? 'text-zinc-500' : 'text-zinc-400'}`}>
              {isLight ? '#fafaf9 · Base Surface' : '#0b101b · Base Surface'}
            </span>
          </div>
        </div>

        {/* Live Code Preview */}
        <div className={`p-3 rounded-lg border font-mono text-[11px] relative ${
          isLight ? 'bg-zinc-900 text-zinc-200 border-zinc-800' : 'bg-zinc-950 text-zinc-300 border-zinc-800/80'
        }`}>
          <button
            type="button"
            onClick={() => {
              setCopiedToken(true);
              setTimeout(() => setCopiedToken(false), 2000);
            }}
            className="absolute top-2 right-2 px-2 py-1 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 rounded text-[10px] flex items-center gap-1 cursor-pointer transition-colors"
          >
            {copiedToken ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
            <span>{copiedToken ? 'Copied' : 'Copy'}</span>
          </button>
          
          <pre className="text-zinc-300 overflow-x-auto pr-16">
{tokenFormat === 'tailwind' && `// tailwind.config.js - Generated from Archiv
module.exports = {
  theme: {
    extend: {
      colors: {
        canvas: { base: '#fafaf9', surface: '#ffffff' },
        accent: { primary: '#06b6d4', glow: '#0891b2' }
      }
    }
  }
}`}
{tokenFormat === 'css' && `:root {
  --color-canvas-base: #fafaf9;
  --color-canvas-surface: #ffffff;
  --color-accent-primary: #06b6d4;
  --radius-card: 16px;
  --motion-fast: 150ms cubic-bezier(0.16, 1, 0.3, 1);
}`}
{tokenFormat === 'figma' && `{
  "color": {
    "canvas": { "value": "#fafaf9", "type": "color" },
    "accent": { "value": "#06b6d4", "type": "color" }
  }
}`}
          </pre>
        </div>
      </div>
    </div>
  );
};
