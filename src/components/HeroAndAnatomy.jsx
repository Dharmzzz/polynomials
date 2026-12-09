import { useState } from 'react';
import {
  ArrowDownRight,
  Award,
  Box,
  Code2,
  MousePointerClick,
  Play,
  Sparkles,
  TrainFront,
} from 'lucide-react';

const ANATOMY_TERMS = [
  {
    id: 0,
    displayMain: '5x',
    displaySup: '3',
    signPrefix: '',
    coeff: 5,
    exp: 3,
    arrayIndex: 0,
    isDegree: true,
    coeffNote: 'Positive multiplier 5 in front of x³.',
    expNote: 'Highest power (3) in the expression — this sets the Degree = 3!',
  },
  {
    id: 1,
    displayMain: '2x',
    displaySup: '1',
    showSupAsImplicit: true,
    signPrefix: '−',
    coeff: -2,
    exp: 1,
    arrayIndex: 1,
    isDegree: false,
    coeffNote: 'Includes the minus sign! In C, store coeff = -2 (not +2).',
    expNote: 'When you see plain "x" with no power written, its exponent is implicitly 1 (x¹).',
  },
  {
    id: 2,
    displayMain: '7',
    displaySup: '0',
    showConstantHint: true,
    signPrefix: '+',
    coeff: 7,
    exp: 0,
    arrayIndex: 2,
    isDegree: false,
    coeffNote: 'Constant term 7 acts as the coefficient of x⁰.',
    expNote: 'Any constant number has exponent 0 because x⁰ = 1 (7 × 1 = 7).',
  },
];

export default function HeroAndAnatomy() {
  const [selectedId, setSelectedId] = useState(0);
  const activeTerm = ANATOMY_TERMS[selectedId];

  return (
    <section id="overview" className="relative overflow-hidden border-b border-sand-200 bg-white pt-10 pb-16 sm:pt-14 sm:pb-20">
      {/* Subtle decorative warm sand dot grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(#d6c09e_1px,transparent_1px)] [background-size:24px_24px] opacity-55"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Hero Header */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-turquoise-200 bg-turquoise-50 px-3.5 py-1 text-xs font-semibold text-turquoise-800 shadow-xs">
            <Sparkles className="h-3.5 w-3.5 text-turquoise-600" />
            Interactive C Data Structures Guide
          </div>

          <h1 className="text-3xl font-extrabold tracking-tight text-cocoa-950 sm:text-5xl">
            Mastering Polynomials in C with{' '}
            <span className="bg-gradient-to-r from-turquoise-600 to-cocoa-600 bg-clip-text text-transparent">
              Structures
            </span>
          </h1>

          <p className="mt-4 text-base leading-relaxed text-cocoa-700 sm:text-lg">
            Learn how both <strong className="font-semibold text-cocoa-900">dense</strong> polynomials (nearly every power present) and{' '}
            <strong className="font-semibold text-cocoa-900">sparse</strong> polynomials (mostly zero terms, like{' '}
            <code className="rounded bg-sand-100 px-1.5 py-0.5 font-mono text-sm text-turquoise-700">5x¹⁰⁰ + 2</code>) are modeled cleanly in C memory using{' '}
            <code className="rounded bg-sand-100 px-1.5 py-0.5 font-mono text-sm text-turquoise-700">struct</code> arrays.
          </p>

          {/* Beginner Analogy Pill */}
          <div className="mx-auto mt-6 flex max-w-2xl items-center justify-center gap-3 rounded-2xl border border-sand-300 bg-sand-50 px-4 py-3 text-left text-xs text-cocoa-900 shadow-xs sm:text-sm">
            <TrainFront className="h-5 w-5 shrink-0 text-cocoa-600" />
            <p>
              <strong className="font-semibold">Mental Model:</strong> Think of a polynomial as a train where each{' '}
              <strong className="font-semibold">train car</strong> (a paired storage box) carries exactly two numbers together:{' '}
              <span className="font-mono font-semibold text-turquoise-700">coeff</span> and{' '}
              <span className="font-mono font-semibold text-cocoa-700">exp</span>.
            </p>
          </div>

          {/* Action Buttons */}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <a
              href="#addition"
              className="inline-flex items-center gap-2 rounded-xl bg-turquoise-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm shadow-turquoise-200 transition hover:bg-turquoise-700 active:scale-[0.99]"
            >
              <Play className="h-4 w-4" />
              Try Addition Visualizer
            </a>
            <a
              href="#c-programs"
              className="inline-flex items-center gap-2 rounded-xl border border-sand-300 bg-sand-50 px-5 py-2.5 text-sm font-semibold text-cocoa-800 shadow-xs transition hover:border-cocoa-400 hover:bg-sand-100"
            >
              <Code2 className="h-4 w-4 text-turquoise-600" />
              Get Complete C Code
            </a>
          </div>
        </div>

        {/* Interactive Anatomy Card */}
        <div className="mt-12 rounded-2xl border border-sand-200 bg-white p-6 shadow-md sm:p-8">
          <div className="flex flex-col justify-between gap-4 border-b border-sand-200 pb-5 sm:flex-row sm:items-center">
            <div>
              <span className="text-xs font-bold tracking-wider text-turquoise-700 uppercase">
                Section 1 • What is a Polynomial?
              </span>
              <h2 className="mt-1 text-xl font-bold text-cocoa-950 sm:text-2xl">
                Interactive Polynomial Anatomy:{' '}
                <span className="font-mono text-turquoise-700">5x³ − 2x + 7</span>
              </h2>
            </div>
            <div className="inline-flex items-center gap-2 self-start rounded-full border border-sand-200 bg-sand-50 px-3 py-1.5 text-xs font-medium text-cocoa-700 sm:self-auto">
              <MousePointerClick className="h-3.5 w-3.5 text-turquoise-600" />
              Hover or click any term card below
            </div>
          </div>

          {/* Clickable / Hoverable Term Cards */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            <span className="mr-1 font-mono text-lg font-bold text-cocoa-400 sm:text-2xl">P(x) =</span>

            {ANATOMY_TERMS.map((term) => {
              const isSelected = term.id === selectedId;
              return (
                <div key={term.id} className="flex items-center gap-3">
                  {term.signPrefix && (
                    <span className="font-mono text-2xl font-bold text-cocoa-400 sm:text-3xl">
                      {term.signPrefix}
                    </span>
                  )}

                  <button
                    type="button"
                    onClick={() => setSelectedId(term.id)}
                    onMouseEnter={() => setSelectedId(term.id)}
                    className={`group relative flex flex-col items-center rounded-2xl border-2 px-6 py-4 transition-all duration-200 ${
                      isSelected
                        ? 'scale-[1.03] border-turquoise-500 bg-turquoise-50/70 shadow-md shadow-turquoise-100'
                        : 'border-sand-200 bg-sand-50/60 hover:border-turquoise-400 hover:bg-white'
                    }`}
                  >
                    {term.isDegree && (
                      <span className="absolute -top-3 left-1/2 -translate-x-1/2 inline-flex items-center gap-1 whitespace-nowrap rounded-full bg-cocoa-700 px-2.5 py-0.5 text-[10px] font-bold tracking-wide text-sand-50 shadow-xs">
                        <Award className="h-3 w-3 shrink-0 text-turquoise-300" />
                        HIGHEST EXP (DEGREE 3)
                      </span>
                    )}

                    <div className="flex items-baseline font-mono text-3xl font-extrabold text-cocoa-950 sm:text-4xl">
                      <span>{term.displayMain}</span>
                      {term.displaySup && !term.showConstantHint && !term.showSupAsImplicit && (
                        <sup className="ml-0.5 text-lg font-bold text-turquoise-600 sm:text-xl">
                          {term.displaySup}
                        </sup>
                      )}
                      {term.showSupAsImplicit && (
                        <sup
                          title="Implicit exponent 1"
                          className={`ml-0.5 rounded px-1 text-sm font-bold transition ${
                            isSelected ? 'bg-turquoise-100 text-turquoise-700' : 'text-cocoa-400'
                          }`}
                        >
                          ¹
                        </sup>
                      )}
                      {term.showConstantHint && (
                        <span
                          title="Implicit x⁰"
                          className={`ml-1 font-mono text-sm font-semibold transition ${
                            isSelected ? 'text-turquoise-700' : 'text-cocoa-400'
                          }`}
                        >
                          ·x⁰
                        </span>
                      )}
                    </div>

                    <div className="mt-2.5 flex items-center gap-1.5 text-[11px] font-semibold">
                      <span className="rounded bg-turquoise-100 px-1.5 py-0.5 font-mono text-turquoise-800">
                        coeff: {term.coeff}
                      </span>
                      <span className="rounded bg-sand-100 px-1.5 py-0.5 font-mono text-cocoa-700">
                        exp: {term.exp}
                      </span>
                    </div>
                  </button>
                </div>
              );
            })}
          </div>

          {/* Dynamic Breakdown Cards */}
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {/* Coefficient Card */}
            <div className="rounded-xl border border-turquoise-200 bg-turquoise-50/50 p-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold tracking-wide text-turquoise-800 uppercase">
                  1. Coefficient (coeff)
                </span>
                <span className="rounded-lg bg-turquoise-600 px-2.5 py-0.5 font-mono text-sm font-bold text-white">
                  {activeTerm.coeff}
                </span>
              </div>
              <p className="mt-2 text-sm text-cocoa-800">
                The multiplier in front of <span className="font-mono font-semibold">x</span>. {activeTerm.coeffNote}
              </p>
            </div>

            {/* Exponent Card */}
            <div className="rounded-xl border border-sand-300 bg-sand-100/70 p-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold tracking-wide text-cocoa-700 uppercase">
                  2. Exponent (exp)
                </span>
                <span className="rounded-lg bg-cocoa-700 px-2.5 py-0.5 font-mono text-sm font-bold text-sand-50">
                  {activeTerm.exp}
                </span>
              </div>
              <p className="mt-2 text-sm text-cocoa-800">
                The power of <span className="font-mono font-semibold">x</span>. {activeTerm.expNote}
              </p>
            </div>

            {/* Degree & C Box Card */}
            <div className="rounded-xl border border-cocoa-200 bg-cocoa-50 p-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold tracking-wide text-cocoa-800 uppercase">
                  3. Degree &amp; C Box
                </span>
                <span className="rounded-lg bg-cocoa-800 px-2.5 py-0.5 font-mono text-sm font-bold text-turquoise-300">
                  Degree = 3
                </span>
              </div>
              <p className="mt-2 text-sm text-cocoa-800">
                The highest exponent across all non-zero terms (<span className="font-mono font-semibold">3</span>) defines the polynomial&apos;s degree.
              </p>
              <div className="mt-3 flex items-center gap-2 rounded-lg border border-sand-300 bg-white px-3 py-1.5 font-mono text-xs text-cocoa-900">
                <Box className="h-4 w-4 text-turquoise-600" />
                <span>
                  poly[{activeTerm.arrayIndex}] = {'{ '}
                  <strong className="text-turquoise-700">coeff: {activeTerm.coeff}</strong>,{' '}
                  <strong className="text-cocoa-700">exp: {activeTerm.exp}</strong>
                  {' }'}
                </span>
                <ArrowDownRight className="ml-auto h-3.5 w-3.5 text-cocoa-400" />
              </div>
            </div>
          </div>

          {/* Train Car Summary Strip */}
          <div className="mt-6 rounded-xl border border-sand-200 bg-sand-50 p-4">
            <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
              <span className="text-xs font-semibold text-cocoa-700">
                All 3 terms stored as a <code className="font-mono text-turquoise-700">struct Term</code> array in C:
              </span>
              <div className="flex flex-wrap items-center gap-2">
                {ANATOMY_TERMS.map((t, idx) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setSelectedId(t.id)}
                    className={`flex items-center overflow-hidden rounded-lg border font-mono text-xs transition ${
                      selectedId === t.id
                        ? 'border-turquoise-500 ring-2 ring-turquoise-200'
                        : 'border-sand-300 bg-white hover:border-turquoise-400'
                    }`}
                  >
                    <span className="bg-sand-100 px-2 py-1 font-semibold text-cocoa-700">
                      [{idx}]
                    </span>
                    <span className="bg-turquoise-50 px-2 py-1 font-bold text-turquoise-700">
                      {t.coeff}
                    </span>
                    <span className="border-l border-sand-200 bg-white px-2 py-1 font-bold text-cocoa-700">
                      {t.exp}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
