import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Calculator,
  CheckCircle2,
  Pause,
  Play,
  RotateCcw,
  Search,
  SkipBack,
  SkipForward,
  X as TimesIcon,
} from 'lucide-react';
import CodeBlock from './CodeBlock';
import TermInputBuilder from './TermInputBuilder';
import {
  MULTIPLICATION_C_LINES,
  formatPolynomial,
  formatTermText,
  generateMultiplicationSteps,
} from '../utils/polyMath';

const MUL_PRESETS = [
  {
    id: 'foil',
    name: 'Classic Binomials',
    preview: '(2x + 3) × (4x + 5)',
    p1: [
      { coeff: 2, exp: 1 },
      { coeff: 3, exp: 0 },
    ],
    p2: [
      { coeff: 4, exp: 1 },
      { coeff: 5, exp: 0 },
    ],
  },
  {
    id: 'diff-squares',
    name: 'Like-Term Cancellation',
    preview: '(x + 4) × (x - 4)',
    p1: [
      { coeff: 1, exp: 1 },
      { coeff: 4, exp: 0 },
    ],
    p2: [
      { coeff: 1, exp: 1 },
      { coeff: -4, exp: 0 },
    ],
  },
  {
    id: 'trinomial',
    name: 'Trinomial × Binomial',
    preview: '(3x² - 2x + 1) × (2x + 5)',
    p1: [
      { coeff: 3, exp: 2 },
      { coeff: -2, exp: 1 },
      { coeff: 1, exp: 0 },
    ],
    p2: [
      { coeff: 2, exp: 1 },
      { coeff: 5, exp: 0 },
    ],
  },
  {
    id: 'sparse-mul',
    name: 'Sparse Powers',
    preview: '(5x¹⁰ + 2) × (3x⁵ - 1)',
    p1: [
      { coeff: 5, exp: 10 },
      { coeff: 2, exp: 0 },
    ],
    p2: [
      { coeff: 3, exp: 5 },
      { coeff: -1, exp: 0 },
    ],
  },
];

const PHASE_BANNER_STYLES = {
  init: 'border-sand-300 bg-white text-cocoa-900',
  multiply: 'border-turquoise-400 bg-turquoise-50 text-cocoa-950',
  'scan-check': 'border-amber-300 bg-amber-50 text-cocoa-950',
  'scan-merge': 'border-turquoise-500 bg-turquoise-100/75 text-cocoa-950',
  'scan-append': 'border-cocoa-400 bg-sand-50 text-cocoa-950',
  done: 'border-turquoise-500 bg-turquoise-100/80 text-cocoa-950',
};

export default function MultiplicationVisualizer() {
  const [activePresetId, setActivePresetId] = useState(MUL_PRESETS[0].id);
  const [p1, setP1] = useState(MUL_PRESETS[0].p1);
  const [p2, setP2] = useState(MUL_PRESETS[0].p2);
  const [stepIdx, setStepIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speedMs, setSpeedMs] = useState(1250);

  const steps = useMemo(() => generateMultiplicationSteps(p1, p2), [p1, p2]);
  const safeStepIdx = Math.min(stepIdx, steps.length - 1);
  const currentStep = steps[safeStepIdx];
  const isActivelyPlaying = isPlaying && safeStepIdx < steps.length - 1;

  useEffect(() => {
    if (!isPlaying || safeStepIdx >= steps.length - 1) return;
    const timer = setTimeout(() => {
      const next = safeStepIdx + 1;
      setStepIdx(next);
      if (next >= steps.length - 1) {
        setIsPlaying(false);
      }
    }, speedMs);
    return () => clearTimeout(timer);
  }, [isPlaying, safeStepIdx, steps.length, speedMs]);

  const handleSelectPreset = (preset) => {
    setIsPlaying(false);
    setActivePresetId(preset.id);
    setP1(preset.p1);
    setP2(preset.p2);
    setStepIdx(0);
  };

  const handleCustomP1 = (next) => {
    setIsPlaying(false);
    setActivePresetId('custom');
    setP1(next);
    setStepIdx(0);
  };

  const handleCustomP2 = (next) => {
    setIsPlaying(false);
    setActivePresetId('custom');
    setP2(next);
    setStepIdx(0);
  };

  const handleReset = () => {
    setIsPlaying(false);
    setStepIdx(0);
  };

  const handlePrev = () => {
    setIsPlaying(false);
    setStepIdx((prev) => Math.max(0, prev - 1));
  };

  const handleNext = () => {
    setIsPlaying(false);
    setStepIdx((prev) => Math.min(steps.length - 1, prev + 1));
  };

  const handlePlayToggle = () => {
    if (safeStepIdx >= steps.length - 1) {
      setStepIdx(0);
      setIsPlaying(true);
    } else {
      setIsPlaying((prev) => !prev);
    }
  };

  const activeT1 = currentStep.i < p1.length ? p1[currentStep.i] : null;
  const activeT2 = currentStep.j < p2.length ? p2[currentStep.j] : null;

  return (
    <section id="multiplication" className="border-b border-sand-200 bg-sand-100/60 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-3xl">
            <span className="text-xs font-bold tracking-wider text-turquoise-700 uppercase">
              Section 4 • Interactive Polynomial Multiplication Visualizer
            </span>
            <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-cocoa-950 sm:text-4xl">
              Nested Loop + Like-Term Scan (<code className="font-mono text-turquoise-700">i, j, m, k</code>)
            </h2>
            <p className="mt-2.5 text-base text-cocoa-700">
              Every term in <code className="font-mono text-cocoa-900">p1[]</code> multiplies every term in{' '}
              <code className="font-mono text-cocoa-900">p2[]</code> (multiplying coefficients, adding exponents). Pointer{' '}
              <code className="font-mono font-bold text-cocoa-800">m</code> then scans{' '}
              <code className="font-mono text-cocoa-900">res[0..k-1]</code> to either <strong className="text-turquoise-700">merge</strong> with a matching exponent or <strong className="text-cocoa-800">append</strong> a new box.
            </p>
          </div>

          <div className="rounded-xl border border-sand-300 bg-white px-4 py-2.5 text-xs font-semibold text-cocoa-800">
            Time Complexity: <span className="font-mono font-bold text-cocoa-900">O(n1 · n2 · k)</span>
          </div>
        </div>

        {/* Presets & Custom Term Builder */}
        <div className="mt-8">
          <TermInputBuilder
            presets={MUL_PRESETS}
            activePresetId={activePresetId}
            onSelectPreset={handleSelectPreset}
            p1={p1}
            p2={p2}
            onChangeP1={handleCustomP1}
            onChangeP2={handleCustomP2}
          />
        </div>

        {/* Step Controls */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-cocoa-800 bg-cocoa-950 px-5 py-3.5 text-white shadow-md">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handlePlayToggle}
              className="inline-flex items-center gap-2 rounded-xl bg-turquoise-400 px-4 py-2 text-xs font-bold text-cocoa-950 transition hover:bg-turquoise-300 active:scale-[0.98]"
            >
              {isActivelyPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
              {isActivelyPlaying ? 'Pause' : safeStepIdx >= steps.length - 1 ? 'Replay' : 'Play'}
            </button>

            <button
              type="button"
              onClick={handlePrev}
              disabled={safeStepIdx === 0}
              className="inline-flex items-center gap-1.5 rounded-xl border border-cocoa-700 bg-cocoa-900 px-3 py-2 text-xs font-semibold text-sand-100 transition hover:bg-cocoa-800 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <SkipBack className="h-3.5 w-3.5" />
              Previous Step
            </button>

            <button
              type="button"
              onClick={handleNext}
              disabled={safeStepIdx >= steps.length - 1}
              className="inline-flex items-center gap-1.5 rounded-xl border border-cocoa-700 bg-cocoa-900 px-3 py-2 text-xs font-semibold text-sand-100 transition hover:bg-cocoa-800 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Next Step
              <SkipForward className="h-3.5 w-3.5" />
            </button>

            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 rounded-xl border border-cocoa-700 bg-cocoa-900 px-3 py-2 text-xs font-semibold text-sand-100 transition hover:bg-cocoa-800"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset
            </button>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5 text-xs">
              <span className="text-sand-300">Speed:</span>
              {[
                { label: '1x', ms: 1250 },
                { label: '2x', ms: 650 },
              ].map((opt) => (
                <button
                  key={opt.label}
                  type="button"
                  onClick={() => setSpeedMs(opt.ms)}
                  className={`rounded-lg px-2 py-1 font-mono text-xs font-bold transition ${
                    speedMs === opt.ms
                      ? 'bg-turquoise-600 text-white'
                      : 'bg-cocoa-900 text-sand-300 hover:text-white'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            <div className="rounded-lg bg-cocoa-900 px-3 py-1.5 font-mono text-xs font-bold text-sand-100">
              Step {safeStepIdx + 1} / {steps.length}
            </div>
          </div>
        </div>

        {/* Live Action Banner */}
        <div
          className={`mt-5 flex flex-col justify-between gap-3 rounded-2xl border-2 px-5 py-4 transition-colors sm:flex-row sm:items-center ${
            PHASE_BANNER_STYLES[currentStep.phase]
          }`}
        >
          <div className="flex items-start gap-3">
            {currentStep.phase === 'done' || currentStep.phase === 'scan-merge' ? (
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-turquoise-700" />
            ) : currentStep.phase === 'scan-check' ? (
              <Search className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" />
            ) : (
              <Calculator className="mt-0.5 h-5 w-5 shrink-0 text-cocoa-700" />
            )}
            <div>
              <h3 className="text-sm font-extrabold sm:text-base">{currentStep.bannerTitle}</h3>
              <p className="mt-0.5 text-xs sm:text-sm opacity-90">{currentStep.bannerDetail}</p>
            </div>
          </div>

          <div className="shrink-0 rounded-xl bg-white/95 px-3.5 py-2 font-mono text-xs font-bold text-cocoa-950 shadow-2xs">
            {currentStep.formulaText}
          </div>
        </div>

        {/* Workspace Grid */}
        <div className="mt-6 grid items-start gap-6 lg:grid-cols-12">
          {/* Left Visual Column */}
          <div className="min-w-0 space-y-4 lg:col-span-7">
            {/* P1 & P2 Paired Multiplier View */}
            <div className="grid gap-4 sm:grid-cols-2">
              {/* P1 */}
              <div className="rounded-xl border border-sand-200 bg-white p-4 shadow-2xs">
                <div className="mb-3 flex items-center justify-between">
                  <span className="font-mono text-sm font-bold text-cocoa-900">p1[]</span>
                  <span className="rounded-full bg-turquoise-600 px-2.5 py-0.5 font-mono text-xs font-bold text-white">
                    i = {currentStep.i}
                  </span>
                </div>
                <div className="flex flex-wrap gap-2.5 pt-5">
                  {p1.map((term, idx) => {
                    const isActive = currentStep.phase !== 'init' && currentStep.phase !== 'done' && currentStep.i === idx;
                    return (
                      <div key={idx} className="relative flex flex-col items-center">
                        {isActive && (
                          <div className="absolute -top-6 rounded-full bg-turquoise-600 px-2 py-0.5 font-mono text-[10px] font-bold text-white">
                            i ↓
                          </div>
                        )}
                        <div
                          className={`overflow-hidden rounded-xl border-2 bg-white transition-all ${
                            isActive
                              ? 'scale-105 border-turquoise-600 shadow-md ring-2 ring-turquoise-200'
                              : 'border-sand-200 opacity-75'
                          }`}
                        >
                          <div className="bg-sand-100 px-2 py-0.5 text-center font-mono text-[10px] font-bold text-cocoa-600">
                            [{idx}]
                          </div>
                          <div className="flex divide-x divide-sand-200 font-mono text-sm font-bold">
                            <span className="px-2.5 py-1.5 text-turquoise-700">{term.coeff}</span>
                            <span className="bg-sand-50 px-2.5 py-1.5 text-cocoa-700">
                              {term.exp}
                            </span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* P2 */}
              <div className="rounded-xl border border-sand-200 bg-white p-4 shadow-2xs">
                <div className="mb-3 flex items-center justify-between">
                  <span className="font-mono text-sm font-bold text-cocoa-900">p2[]</span>
                  <span className="rounded-full bg-cocoa-700 px-2.5 py-0.5 font-mono text-xs font-bold text-sand-50">
                    j = {currentStep.j}
                  </span>
                </div>
                <div className="flex flex-wrap gap-2.5 pt-5">
                  {p2.map((term, idx) => {
                    const isActive = currentStep.phase !== 'init' && currentStep.phase !== 'done' && currentStep.j === idx;
                    return (
                      <div key={idx} className="relative flex flex-col items-center">
                        {isActive && (
                          <div className="absolute -top-6 rounded-full bg-cocoa-700 px-2 py-0.5 font-mono text-[10px] font-bold text-sand-50">
                            j ↓
                          </div>
                        )}
                        <div
                          className={`overflow-hidden rounded-xl border-2 bg-white transition-all ${
                            isActive
                              ? 'scale-105 border-cocoa-600 shadow-md ring-2 ring-sand-300'
                              : 'border-sand-200 opacity-75'
                          }`}
                        >
                          <div className="bg-sand-100 px-2 py-0.5 text-center font-mono text-[10px] font-bold text-cocoa-600">
                            [{idx}]
                          </div>
                          <div className="flex divide-x divide-sand-200 font-mono text-sm font-bold">
                            <span className="px-2.5 py-1.5 text-turquoise-700">{term.coeff}</span>
                            <span className="bg-sand-50 px-2.5 py-1.5 text-cocoa-700">
                              {term.exp}
                            </span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Intermediate Pair Calculation Card */}
            <div className="rounded-2xl border border-sand-200 bg-white p-4 shadow-xs">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-bold tracking-wider text-cocoa-700 uppercase">
                  Intermediate Term Calculation
                </span>
                {currentStep.product && (
                  <span className="rounded-full bg-turquoise-100 px-2.5 py-0.5 font-mono text-xs font-bold text-turquoise-800">
                    Candidate: {formatTermText(currentStep.product.coeff, currentStep.product.exp, true)}
                  </span>
                )}
              </div>

              {currentStep.product && activeT1 && activeT2 ? (
                <div className="mt-3 flex flex-wrap items-center justify-center gap-3 rounded-xl bg-sand-50 p-3.5 font-mono text-xs sm:text-sm">
                  <div className="rounded-lg border border-turquoise-200 bg-white px-3 py-2 text-center">
                    <span className="block text-[10px] font-semibold text-cocoa-500">p1[{currentStep.i}]</span>
                    <span className="font-bold text-turquoise-700">
                      ({activeT1.coeff}, {activeT1.exp})
                    </span>
                  </div>

                  <TimesIcon className="h-4 w-4 text-cocoa-400" />

                  <div className="rounded-lg border border-cocoa-200 bg-white px-3 py-2 text-center">
                    <span className="block text-[10px] font-semibold text-cocoa-500">p2[{currentStep.j}]</span>
                    <span className="font-bold text-cocoa-700">
                      ({activeT2.coeff}, {activeT2.exp})
                    </span>
                  </div>

                  <ArrowRight className="h-4 w-4 text-cocoa-400" />

                  <div className="flex flex-col gap-1 rounded-xl border border-sand-200 bg-white px-3.5 py-2">
                    <div>
                      <span className="text-cocoa-500">c = </span>
                      <span className="font-bold text-turquoise-700">
                        {activeT1.coeff} × {activeT2.coeff} = {currentStep.product.coeff}
                      </span>
                    </div>
                    <div>
                      <span className="text-cocoa-500">e = </span>
                      <span className="font-bold text-cocoa-700">
                        {activeT1.exp} + {activeT2.exp} = {currentStep.product.exp}
                      </span>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="mt-3 rounded-xl bg-sand-50 p-3 text-center font-mono text-xs text-cocoa-500">
                  {currentStep.phase === 'done'
                    ? `All ${p1.length} × ${p2.length} pairs processed!`
                    : 'Press Next Step or Play to multiply p1[0] and p2[0].'}
                </div>
              )}
            </div>

            {/* Result Array res[] with Scan Pointer m */}
            <div className="rounded-2xl border-2 border-turquoise-300 bg-white p-4 shadow-xs">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-sm font-bold text-cocoa-950">res[0..k-1]</span>
                  <span className="rounded bg-turquoise-100 px-2 py-0.5 font-mono text-[11px] font-bold text-turquoise-800">
                    Prod(x) = {formatPolynomial(currentStep.res)}
                  </span>
                </div>

                <div className="flex items-center gap-2 font-mono text-xs font-bold">
                  {currentStep.m !== null && (
                    <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-cocoa-800">
                      m = {currentStep.m}
                    </span>
                  )}
                  <span className="rounded-full bg-turquoise-700 px-2.5 py-0.5 text-white">
                    k = {currentStep.res.length}
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap items-end gap-3 pt-6">
                {currentStep.res.map((term, idx) => {
                  const isScanningHere = currentStep.m === idx && currentStep.phase === 'scan-check';
                  const isMergedHere = currentStep.mergedIndex === idx;
                  const isAppendedHere = currentStep.appendedIndex === idx;

                  return (
                    <div key={`${idx}-${term.exp}`} className="relative flex flex-col items-center">
                      {isScanningHere && (
                        <div
                          className={`absolute -top-6 z-10 rounded-full px-2 py-0.5 font-mono text-[10px] font-extrabold shadow-xs ${
                            currentStep.scanMatch
                              ? 'bg-turquoise-600 text-white'
                              : 'bg-amber-400 text-cocoa-950'
                          }`}
                        >
                          m={idx}: {term.exp}=={currentStep.product?.exp}?
                        </div>
                      )}
                      {isMergedHere && (
                        <div className="absolute -top-6 z-10 rounded-full bg-turquoise-600 px-2 py-0.5 font-mono text-[10px] font-extrabold text-white shadow-xs">
                          MERGED!
                        </div>
                      )}
                      {isAppendedHere && (
                        <div className="absolute -top-6 z-10 rounded-full bg-cocoa-800 px-2 py-0.5 font-mono text-[10px] font-extrabold text-sand-50 shadow-xs">
                          APPENDED!
                        </div>
                      )}

                      <div
                        className={`overflow-hidden rounded-xl border-2 bg-white transition-all duration-200 ${
                          isMergedHere
                            ? 'animate-merge-flash scale-105 border-turquoise-500 shadow-md'
                            : isAppendedHere
                              ? 'scale-105 border-cocoa-600 shadow-md ring-2 ring-sand-300'
                              : isScanningHere
                                ? 'scale-105 border-amber-400 shadow-md ring-2 ring-amber-200'
                                : 'border-sand-300'
                        }`}
                      >
                        <div className="bg-sand-100 px-2.5 py-0.5 text-center font-mono text-[10px] font-bold text-cocoa-600">
                          res[{idx}]
                        </div>
                        <div className="flex divide-x divide-sand-200 font-mono text-sm font-bold">
                          <span className="px-2.5 py-1.5 text-turquoise-700">{term.coeff}</span>
                          <span className="bg-sand-50 px-2.5 py-1.5 text-cocoa-700">
                            {term.exp}
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })}

                <div className="rounded-xl border-2 border-dashed border-sand-300 bg-sand-50 px-3 py-2.5 font-mono text-xs font-semibold text-cocoa-500">
                  res[{currentStep.res.length}] (next k)
                </div>
              </div>
            </div>
          </div>

          {/* Right Synced C Code Column */}
          <div className="min-w-0 lg:col-span-5">
            <CodeBlock
              code={MULTIPLICATION_C_LINES}
              filename="multiplyPoly.c"
              badge="Line-Synced Execution"
              highlightLines={currentStep.highlightLines}
              compact
            />
            <p className="mt-2.5 text-xs text-cocoa-600">
              Note: After all pairs finish, a short descending sort can order{' '}
              <code className="font-mono text-cocoa-800">res[]</code> by exponent if terms were sparse (see Complete C Program Tab 3).
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
