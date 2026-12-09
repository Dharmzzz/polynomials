import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  GitMerge,
  Pause,
  Play,
  RotateCcw,
  SkipBack,
  SkipForward,
} from 'lucide-react';
import CodeBlock from './CodeBlock';
import TermInputBuilder from './TermInputBuilder';
import {
  ADDITION_C_LINES,
  formatPolynomial,
  generateAdditionSteps,
} from '../utils/polyMath';

const ADD_PRESETS = [
  {
    id: 'standard',
    name: 'Classic Example',
    preview: '(5x³ + 2x + 4) + (3x² + 6x + 1)',
    p1: [
      { coeff: 5, exp: 3 },
      { coeff: 2, exp: 1 },
      { coeff: 4, exp: 0 },
    ],
    p2: [
      { coeff: 3, exp: 2 },
      { coeff: 6, exp: 1 },
      { coeff: 1, exp: 0 },
    ],
  },
  {
    id: 'cancel',
    name: 'Zero Cancellation',
    preview: '(4x³ - 3x² + 5) + (-4x³ + 3x² + 2x)',
    p1: [
      { coeff: 4, exp: 3 },
      { coeff: -3, exp: 2 },
      { coeff: 5, exp: 0 },
    ],
    p2: [
      { coeff: -4, exp: 3 },
      { coeff: 3, exp: 2 },
      { coeff: 2, exp: 1 },
    ],
  },
  {
    id: 'sparse',
    name: 'Sparse Giants',
    preview: '(7x¹⁰⁰ + 3x⁵⁰ - 1) + (2x⁵⁰ + 9)',
    p1: [
      { coeff: 7, exp: 100 },
      { coeff: 3, exp: 50 },
      { coeff: -1, exp: 0 },
    ],
    p2: [
      { coeff: 2, exp: 50 },
      { coeff: 9, exp: 0 },
    ],
  },
  {
    id: 'tail',
    name: 'Uneven Tail Copy',
    preview: '(6x⁴ + 2x²) + (4x³ + 5x + 8)',
    p1: [
      { coeff: 6, exp: 4 },
      { coeff: 2, exp: 2 },
    ],
    p2: [
      { coeff: 4, exp: 3 },
      { coeff: 5, exp: 1 },
      { coeff: 8, exp: 0 },
    ],
  },
];

const RULE_BANNER_STYLES = {
  init: 'border-sand-300 bg-sand-50 text-cocoa-900',
  equal: 'border-amber-400 bg-amber-50 text-cocoa-950',
  'equal-zero': 'border-amber-400 bg-amber-50 text-cocoa-950',
  'p1-greater': 'border-turquoise-400 bg-turquoise-50 text-cocoa-950',
  'p2-greater': 'border-cocoa-400 bg-sand-100 text-cocoa-950',
  'tail-p1': 'border-turquoise-300 bg-turquoise-50/70 text-cocoa-950',
  'tail-p2': 'border-cocoa-300 bg-sand-100/80 text-cocoa-950',
  done: 'border-turquoise-500 bg-turquoise-100/70 text-cocoa-950',
};

const SOURCE_BADGE = {
  merged: { text: 'P1+P2', cls: 'bg-amber-100 text-cocoa-800' },
  p1: { text: 'From P1', cls: 'bg-turquoise-100 text-turquoise-800' },
  p2: { text: 'From P2', cls: 'bg-cocoa-100 text-cocoa-800' },
};

function TermMemoryTrack({ label, pointerName, pointerValue, terms, activeIndex, pointerColor }) {
  return (
    <div className="rounded-xl border border-sand-200 bg-sand-50/75 p-4">
      <div className="mb-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="font-mono text-sm font-bold text-cocoa-900">{label}</span>
          <span className="rounded bg-sand-200/75 px-2 py-0.5 font-mono text-[11px] font-semibold text-cocoa-700">
            n = {terms.length}
          </span>
        </div>
        <span className={`rounded-full px-2.5 py-0.5 font-mono text-xs font-bold ${pointerColor}`}>
          {pointerName} = {pointerValue}
        </span>
      </div>

      <div className="flex flex-wrap items-end gap-2.5 pt-5">
        {terms.map((term, idx) => {
          const isPointerHere = pointerValue === idx;
          const isActive = activeIndex === idx;
          const isProcessed = idx < pointerValue && !isActive;

          return (
            <div key={`${idx}-${term.exp}`} className="relative flex flex-col items-center">
              {isPointerHere && (
                <div
                  className={`absolute -top-6 z-10 flex items-center gap-1 rounded-full px-2 py-0.5 font-mono text-[11px] font-extrabold shadow-xs transition-all ${pointerColor}`}
                >
                  <span>{pointerName}</span>
                  <span>↓</span>
                </div>
              )}

              <div
                className={`overflow-hidden rounded-xl border-2 bg-white transition-all duration-200 ${
                  isActive
                    ? 'scale-105 border-turquoise-600 shadow-md ring-2 ring-turquoise-200'
                    : isProcessed
                      ? 'border-sand-200 opacity-50'
                      : 'border-sand-300'
                }`}
              >
                <div className="bg-sand-100 px-2.5 py-0.5 text-center font-mono text-[10px] font-bold text-cocoa-600">
                  [{idx}]
                </div>
                <div className="flex items-center divide-x divide-sand-200 font-mono text-sm font-bold">
                  <span className="px-2.5 py-1.5 text-turquoise-700" title="coeff">
                    {term.coeff}
                  </span>
                  <span className="bg-sand-50 px-2.5 py-1.5 text-cocoa-700" title="exp">
                    {term.exp}
                  </span>
                </div>
              </div>
            </div>
          );
        })}

        {/* END sentinel */}
        <div className="relative flex flex-col items-center">
          {pointerValue >= terms.length && (
            <div
              className={`absolute -top-6 z-10 flex items-center gap-1 rounded-full px-2 py-0.5 font-mono text-[11px] font-extrabold shadow-xs ${pointerColor}`}
            >
              <span>{pointerName}</span>
              <span>↓</span>
            </div>
          )}
          <div
            className={`rounded-xl border-2 border-dashed px-3 py-2.5 font-mono text-xs font-bold transition ${
              pointerValue >= terms.length
                ? 'border-cocoa-400 bg-sand-200 text-cocoa-800'
                : 'border-sand-300 bg-transparent text-cocoa-400'
            }`}
          >
            END
          </div>
        </div>
      </div>
    </div>
  );
}

export default function AdditionVisualizer() {
  const [activePresetId, setActivePresetId] = useState(ADD_PRESETS[0].id);
  const [p1, setP1] = useState(ADD_PRESETS[0].p1);
  const [p2, setP2] = useState(ADD_PRESETS[0].p2);
  const [stepIdx, setStepIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speedMs, setSpeedMs] = useState(1400);

  const steps = useMemo(() => generateAdditionSteps(p1, p2), [p1, p2]);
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

  return (
    <section id="addition" className="border-b border-sand-200 bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-3xl">
            <span className="text-xs font-bold tracking-wider text-turquoise-700 uppercase">
              Section 3 • Interactive Polynomial Addition Visualizer
            </span>
            <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-cocoa-950 sm:text-4xl">
              Two-Pointer Merge (<code className="font-mono text-turquoise-700">i, j, k</code>)
            </h2>
            <p className="mt-2.5 text-base text-cocoa-700">
              Because both <code className="font-mono text-cocoa-900">p1[]</code> and{' '}
              <code className="font-mono text-cocoa-900">p2[]</code> are sorted by descending exponent, C adds them in a single pass using three simple pointer rules—just like merging two sorted train tracks!
            </p>
          </div>

          <div className="rounded-xl border border-turquoise-200 bg-turquoise-50 px-4 py-2.5 text-xs font-semibold text-cocoa-900">
            Time Complexity: <span className="font-mono font-bold text-turquoise-700">O(n1 + n2)</span>
          </div>
        </div>

        {/* Presets & Custom Builder */}
        <div className="mt-8">
          <TermInputBuilder
            presets={ADD_PRESETS}
            activePresetId={activePresetId}
            onSelectPreset={handleSelectPreset}
            p1={p1}
            p2={p2}
            onChangeP1={handleCustomP1}
            onChangeP2={handleCustomP2}
          />
        </div>

        {/* Controls Bar */}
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
                { label: '1x', ms: 1400 },
                { label: '2x', ms: 700 },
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

        {/* 3 Merge Rules Indicator Strip */}
        <div className="mt-5 grid gap-3 sm:grid-cols-3">
          {[
            {
              key: 'equal',
              active: currentStep.rule === 'equal' || currentStep.rule === 'equal-zero',
              title: '1. p1[i].exp == p2[j].exp',
              desc: 'Add coefficients, keep exp, advance i, j, k',
              activeCls: 'border-amber-500 bg-amber-50 ring-2 ring-amber-200',
              tagCls: 'text-amber-800',
            },
            {
              key: 'p1-greater',
              active: currentStep.rule === 'p1-greater',
              title: '2. p1[i].exp > p2[j].exp',
              desc: 'Copy p1[i] to res[k], advance i, k',
              activeCls: 'border-turquoise-500 bg-turquoise-50 ring-2 ring-turquoise-200',
              tagCls: 'text-turquoise-800',
            },
            {
              key: 'p2-greater',
              active: currentStep.rule === 'p2-greater',
              title: '3. p1[i].exp < p2[j].exp',
              desc: 'Copy p2[j] to res[k], advance j, k',
              activeCls: 'border-cocoa-500 bg-sand-100 ring-2 ring-cocoa-200',
              tagCls: 'text-cocoa-800',
            },
          ].map((ruleCard) => (
            <div
              key={ruleCard.key}
              className={`rounded-xl border px-4 py-3 transition-all ${
                ruleCard.active
                  ? ruleCard.activeCls
                  : 'border-sand-200 bg-sand-50/50 opacity-70'
              }`}
            >
              <code className={`block font-mono text-xs font-bold ${ruleCard.tagCls}`}>
                {ruleCard.title}
              </code>
              <span className="mt-1 block text-xs text-cocoa-800">{ruleCard.desc}</span>
            </div>
          ))}
        </div>

        {/* Live Decision Banner */}
        <div
          className={`mt-5 flex flex-col justify-between gap-3 rounded-2xl border-2 px-5 py-4 transition-colors sm:flex-row sm:items-center ${
            RULE_BANNER_STYLES[currentStep.rule]
          }`}
        >
          <div className="flex items-start gap-3">
            {currentStep.rule === 'done' ? (
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-turquoise-700" />
            ) : (
              <GitMerge className="mt-0.5 h-5 w-5 shrink-0 text-cocoa-700" />
            )}
            <div>
              <h3 className="text-sm font-extrabold sm:text-base">{currentStep.bannerTitle}</h3>
              <p className="mt-0.5 text-xs sm:text-sm opacity-90">{currentStep.bannerDetail}</p>
            </div>
          </div>

          <div className="flex shrink-0 flex-col items-start gap-1 rounded-xl bg-white/90 px-3.5 py-2 font-mono text-xs shadow-2xs sm:items-end">
            <span className="font-bold text-cocoa-950">{currentStep.calculation}</span>
            <span className="text-[11px] font-semibold text-cocoa-600">
              Pointers: {currentStep.pointerAction}
            </span>
          </div>
        </div>

        {/* Main Workspace: Memory Tracks + Synced C Snippet */}
        <div className="mt-6 grid items-start gap-6 lg:grid-cols-12">
          {/* Memory Tracks */}
          <div className="min-w-0 space-y-4 lg:col-span-7">
            <TermMemoryTrack
              label="p1[]"
              pointerName="i"
              pointerValue={currentStep.i}
              terms={p1}
              activeIndex={currentStep.activeP1Index}
              pointerColor="bg-turquoise-600 text-white"
            />

            <TermMemoryTrack
              label="p2[]"
              pointerName="j"
              pointerValue={currentStep.j}
              terms={p2}
              activeIndex={currentStep.activeP2Index}
              pointerColor="bg-cocoa-700 text-sand-50"
            />

            {/* Output res[] Track */}
            <div className="rounded-xl border-2 border-turquoise-300 bg-turquoise-50/45 p-4">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-sm font-bold text-cocoa-950">res[]</span>
                  <span className="rounded bg-turquoise-100 px-2 py-0.5 font-mono text-[11px] font-bold text-turquoise-800">
                    Sum(x) = {formatPolynomial(currentStep.res)}
                  </span>
                </div>
                <span className="rounded-full bg-turquoise-700 px-2.5 py-0.5 font-mono text-xs font-bold text-white">
                  k = {currentStep.k}
                </span>
              </div>

              <div className="flex flex-wrap items-end gap-2.5 pt-5">
                {currentStep.res.map((term, idx) => {
                  const isNewlyAdded = currentStep.activeResIndex === idx;
                  const src = SOURCE_BADGE[term.source] || SOURCE_BADGE.p1;
                  return (
                    <div key={`${idx}-${term.exp}`} className="relative flex flex-col items-center">
                      {isNewlyAdded && (
                        <div className="absolute -top-6 z-10 flex items-center gap-1 rounded-full bg-turquoise-600 px-2 py-0.5 font-mono text-[11px] font-extrabold text-white shadow-xs">
                          <span>res[{idx}]</span>
                          <span>✓</span>
                        </div>
                      )}

                      <div
                        className={`overflow-hidden rounded-xl border-2 bg-white transition-all duration-200 ${
                          isNewlyAdded
                            ? 'animate-merge-flash scale-105 border-turquoise-500 shadow-md'
                            : 'border-turquoise-300'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-1.5 bg-sand-100 px-2 py-0.5 font-mono text-[10px]">
                          <span className="font-bold text-cocoa-700">[{idx}]</span>
                          <span className={`rounded px-1 font-sans text-[9px] font-bold ${src.cls}`}>
                            {src.text}
                          </span>
                        </div>
                        <div className="flex items-center divide-x divide-sand-200 font-mono text-sm font-bold">
                          <span className="px-2.5 py-1.5 text-turquoise-700">{term.coeff}</span>
                          <span className="bg-sand-50 px-2.5 py-1.5 text-cocoa-700">
                            {term.exp}
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })}

                {/* Next write pointer slot k */}
                <div className="relative flex flex-col items-center">
                  <div className="absolute -top-6 z-10 flex items-center gap-1 rounded-full bg-cocoa-900 px-2 py-0.5 font-mono text-[11px] font-bold text-sand-50">
                    <span>k={currentStep.res.length}</span>
                    <ArrowRight className="h-3 w-3 rotate-90 text-turquoise-300" />
                  </div>
                  <div className="rounded-xl border-2 border-dashed border-turquoise-300 bg-white/80 px-3 py-2.5 font-mono text-xs font-semibold text-turquoise-700">
                    next slot
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Synchronized C Code */}
          <div className="min-w-0 lg:col-span-5">
            <CodeBlock
              code={ADDITION_C_LINES}
              filename="addPoly.c"
              badge="Line-Synced Execution"
              highlightLines={currentStep.highlightLines}
              compact
            />
            <p className="mt-2.5 text-xs text-cocoa-600">
              Highlighted lines show the exact C statement executing at Step {safeStepIdx + 1}. Notice each cell holds{' '}
              <code className="font-mono text-turquoise-700">coeff</code> |{' '}
              <code className="font-mono text-cocoa-700">exp</code>.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
