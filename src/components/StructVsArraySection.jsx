import { useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Boxes,
  CheckCircle2,
  GitBranch,
  HardDrive,
  Infinity as InfinityIcon,
  Layers,
  PackageCheck,
} from 'lucide-react';
import CodeBlock from './CodeBlock';

const STRUCT_DEF_CODE = `/* 1. Define a "paired storage box" for one term */
struct Term {
    int coeff;   /* e.g. 5 */
    int exp;     /* e.g. 100 */
};

/* 2. Store 5x^100 + 2 in just 2 slots (16 bytes)! */
struct Term poly[2] = {
    { 5, 100 },  /* poly[0] -> 5x^100 */
    { 2,   0 }   /* poly[1] -> 2x^0   */
};`;

const COMPARISON_ROWS = [
  {
    aspect: 'Memory Usage',
    array1d: 'Allocates maxExp + 1 ints regardless of how few non-zero terms exist.',
    structArr: 'Allocates only n slots for the exact n non-zero terms present.',
    winner: 'struct',
  },
  {
    aspect: 'Sparse Polynomial Handling',
    array1d: 'Terrible — 5x¹⁰⁰ + 2 wastes 99 array cells storing 0.',
    structArr: 'Optimal — stores only [(5, 100), (2, 0)] with zero wasted slots.',
    winner: 'struct',
  },
  {
    aspect: 'Term Ordering',
    array1d: 'Fixed strictly by array index 0..maxExp (cannot store negative exponents).',
    structArr: 'Flexible — usually stored in descending exp order, works with any integer exp.',
    winner: 'struct',
  },
  {
    aspect: 'Implementation Complexity',
    array1d: 'Very simple direct indexing (poly[exp] = coeff) for small dense polynomials.',
    structArr: 'Slightly more loop logic (two-pointer merge for +, nested scan for ×), easy to learn.',
    winner: 'tie',
  },
];

const ADVANTAGE_CARDS = [
  {
    icon: HardDrive,
    title: 'Memory Efficiency',
    badge: 'No Zeros Stored',
    accent: 'turquoise',
    description:
      'Only non-zero terms take up RAM. A degree-1000 sparse polynomial with 3 terms uses 3 structs (~24 bytes) instead of 1001 ints (~4,004 bytes).',
  },
  {
    icon: InfinityIcon,
    title: 'Handles Large & Negative Exponents',
    badge: 'Any int exp',
    accent: 'cocoa',
    description:
      'Array indices must be 0, 1, 2… and crash on huge degrees or negative powers like 4x⁻². A struct stores exp as a normal integer field.',
  },
  {
    icon: Boxes,
    title: 'Clean Data Grouping',
    badge: 'Paired Storage Boxes',
    accent: 'sand',
    description:
      'Coefficient and exponent travel together inside one struct Term variable, preventing mismatched parallel arrays when sorting or copying terms.',
  },
  {
    icon: GitBranch,
    title: 'Scalability to Linked Lists',
    badge: 'Next Step Ready',
    accent: 'turquoise',
    description:
      'Add a single pointer field (struct Term *next;) and your array box becomes a dynamic linked-list node for unlimited polynomial sizes.',
  },
];

const ACCENT_STYLES = {
  turquoise: 'bg-turquoise-50 text-turquoise-700 border-turquoise-200',
  cocoa: 'bg-cocoa-100 text-cocoa-800 border-cocoa-200',
  sand: 'bg-sand-100 text-cocoa-700 border-sand-300',
};

export default function StructVsArraySection() {
  const [hoveredCell, setHoveredCell] = useState(null);

  // Build indices 0..100 for int poly[101] representing 5x^100 + 2
  const array1DSlots = Array.from({ length: 101 }, (_, idx) => {
    if (idx === 0) return { index: 0, value: 2, active: true };
    if (idx === 100) return { index: 100, value: 5, active: true };
    return { index: idx, value: 0, active: false };
  });

  return (
    <section id="struct-vs-array" className="border-b border-sand-200 bg-sand-100/60 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="max-w-3xl">
          <span className="text-xs font-bold tracking-wider text-turquoise-700 uppercase">
            Section 2 • Why Use struct?
          </span>
          <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-cocoa-950 sm:text-4xl">
            1D Arrays vs. <code className="font-mono text-turquoise-700">struct Term</code> Arrays
          </h2>
          <p className="mt-3 text-base text-cocoa-700">
            Using a plain 1D array (<code className="rounded bg-white px-1.5 py-0.5 font-mono text-sm text-cocoa-900 ring-1 ring-sand-300">poly[exp] = coeff</code>) feels simple at first—until you meet a{' '}
            <strong className="font-semibold text-cocoa-900">sparse polynomial</strong> like{' '}
            <span className="font-mono font-semibold text-turquoise-700">5x¹⁰⁰ + 2</span>.
          </p>
        </div>

        {/* Part A: Problem with 1D Array */}
        <div className="mt-10 rounded-2xl border border-rose-200 bg-white p-6 shadow-sm sm:p-8">
          <div className="flex flex-col justify-between gap-4 border-b border-sand-200 pb-5 lg:flex-row lg:items-center">
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-rose-100 text-rose-600">
                <AlertTriangle className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-cocoa-950">
                  The Problem with Normal 1D Arrays:{' '}
                  <code className="font-mono text-rose-600">int poly[101]</code> for{' '}
                  <span className="font-mono">5x¹⁰⁰ + 2</span>
                </h3>
                <p className="mt-0.5 text-sm text-cocoa-700">
                  Every index from <code className="font-mono">0</code> to <code className="font-mono">100</code> must be allocated in RAM, even though <strong className="text-rose-600">99 out of 101 slots store useless zeros</strong>.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 self-start lg:self-auto">
              <span className="rounded-lg border border-turquoise-200 bg-turquoise-50 px-3 py-1.5 font-mono text-xs font-semibold text-turquoise-800">
                2 Active Terms
              </span>
              <span className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-1.5 font-mono text-xs font-semibold text-rose-700">
                99 Wasted 0 Slots (98%)
              </span>
              <span className="rounded-lg border border-sand-300 bg-sand-100 px-3 py-1.5 font-mono text-xs font-semibold text-cocoa-800">
                404 Bytes Used
              </span>
            </div>
          </div>

          {/* 101-cell visual memory grid */}
          <div className="mt-5">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs text-cocoa-600">
              <div className="flex items-center gap-4">
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-3 w-3 rounded bg-turquoise-600" />
                  Useful term (<code className="font-mono">poly[0]=2</code>, <code className="font-mono">poly[100]=5</code>)
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-3 w-3 rounded border border-rose-300 bg-rose-100" />
                  Wasted <code className="font-mono">0</code> slot
                </span>
              </div>

              <div className="min-h-[24px] rounded-md bg-sand-100 px-2.5 py-1 font-mono text-xs text-cocoa-800">
                {hoveredCell ? (
                  <span>
                    poly[{hoveredCell.index}] ={' '}
                    <strong className={hoveredCell.active ? 'text-turquoise-700' : 'text-rose-600'}>
                      {hoveredCell.value}
                    </strong>{' '}
                    {hoveredCell.active
                      ? `(coeff for x^${hoveredCell.index})`
                      : '(WASTED 4 bytes)'}
                  </span>
                ) : (
                  <span>Hover any memory cell to inspect index &amp; value</span>
                )}
              </div>
            </div>

            <div className="grid grid-cols-10 gap-1 sm:grid-cols-12 md:grid-cols-17 lg:grid-cols-[repeat(20,minmax(0,1fr))]">
              {array1DSlots.map((slot) => (
                <div
                  key={slot.index}
                  onMouseEnter={() => setHoveredCell(slot)}
                  onMouseLeave={() => setHoveredCell(null)}
                  title={`poly[${slot.index}] = ${slot.value}`}
                  className={`flex cursor-default flex-col items-center justify-center rounded-md border py-1 font-mono transition ${
                    slot.active
                      ? 'scale-[1.04] border-turquoise-600 bg-turquoise-600 text-white shadow-xs ring-2 ring-turquoise-200'
                      : 'border-rose-200 bg-rose-50/90 text-rose-500 hover:border-rose-400 hover:bg-rose-100'
                  }`}
                >
                  <span className={`text-[9px] leading-none ${slot.active ? 'text-turquoise-100' : 'text-rose-400'}`}>
                    {slot.index}
                  </span>
                  <span className="mt-0.5 text-[11px] font-bold leading-none">
                    {slot.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Part B: The struct Term Solution */}
        <div className="mt-8 grid items-stretch gap-6 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-6">
            <CodeBlock
              code={STRUCT_DEF_CODE}
              filename="struct_term.c"
              badge="C89 / C99"
              compact
            />
          </div>

          <div className="flex min-w-0 flex-col justify-between rounded-2xl border border-turquoise-300 bg-white p-6 shadow-sm lg:col-span-6">
            <div>
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-turquoise-100 text-turquoise-700">
                    <PackageCheck className="h-4 w-4" />
                  </span>
                  <h3 className="text-lg font-bold text-cocoa-950">
                    The <code className="font-mono text-turquoise-700">struct Term</code> Solution
                  </h3>
                </div>
                <span className="rounded-full bg-turquoise-100 px-3 py-1 font-mono text-xs font-bold text-turquoise-800">
                  Only 2 Slots (16 Bytes!)
                </span>
              </div>

              <p className="mt-2 text-sm text-cocoa-700">
                Instead of reserving empty seats for missing powers, we pack only the non-zero terms into compact paired storage boxes:
              </p>

              {/* Visual struct boxes */}
              <div className="mt-6 flex flex-wrap items-center justify-center gap-4 rounded-xl border border-sand-200 bg-sand-50 p-5">
                {[
                  { idx: 0, coeff: 5, exp: 100, label: '5x¹⁰⁰' },
                  { idx: 1, coeff: 2, exp: 0, label: '+ 2' },
                ].map((box, idx) => (
                  <div key={box.idx} className="flex items-center gap-3">
                    <div className="overflow-hidden rounded-xl border-2 border-turquoise-500 bg-white shadow-sm">
                      <div className="flex items-center justify-between bg-cocoa-800 px-3 py-1 font-mono text-[11px] font-bold text-sand-50">
                        <span>poly[{box.idx}]</span>
                        <span className="text-turquoise-300">{box.label}</span>
                      </div>
                      <div className="grid grid-cols-2 divide-x divide-sand-200">
                        <div className="bg-turquoise-50/40 px-4 py-2.5 text-center">
                          <span className="block font-mono text-[10px] font-semibold text-cocoa-500 uppercase">
                            coeff
                          </span>
                          <span className="font-mono text-xl font-extrabold text-turquoise-700">
                            {box.coeff}
                          </span>
                        </div>
                        <div className="px-4 py-2.5 text-center">
                          <span className="block font-mono text-[10px] font-semibold text-cocoa-500 uppercase">
                            exp
                          </span>
                          <span className="font-mono text-xl font-extrabold text-cocoa-700">
                            {box.exp}
                          </span>
                        </div>
                      </div>
                    </div>
                    {idx === 0 && (
                      <ArrowRight className="hidden h-5 w-5 text-cocoa-500 sm:block" />
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Memory Comparison Bar */}
            <div className="mt-6 space-y-2.5 rounded-xl border border-sand-200 bg-sand-50 p-4">
              <div className="flex items-center justify-between text-xs font-semibold">
                <span className="text-rose-700">1D Array: int poly[101]</span>
                <span className="font-mono text-rose-700">404 bytes (98% wasted)</span>
              </div>
              <div className="h-2.5 w-full overflow-hidden rounded-full bg-sand-200">
                <div className="h-full w-full rounded-full bg-rose-500" />
              </div>

              <div className="flex items-center justify-between pt-1 text-xs font-semibold">
                <span className="text-turquoise-800">struct Term poly[2]</span>
                <span className="font-mono text-turquoise-800">16 bytes (0% wasted — 96% smaller!)</span>
              </div>
              <div className="h-2.5 w-full overflow-hidden rounded-full bg-sand-200">
                <div className="h-full w-[4%] min-w-[14px] rounded-full bg-turquoise-600" />
              </div>
            </div>
          </div>
        </div>

        {/* Part C: Comparison Table */}
        <div className="mt-10 overflow-hidden rounded-2xl border border-sand-200 bg-white shadow-sm">
          <div className="flex items-center gap-2 border-b border-sand-200 bg-sand-50 px-6 py-4">
            <Layers className="h-4 w-4 text-turquoise-600" />
            <h3 className="text-base font-bold text-cocoa-950">
              Side-by-Side Comparison: 1D Array vs. <code className="font-mono text-turquoise-700">struct</code> Array
            </h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-sand-200 bg-sand-50/70 text-xs font-bold tracking-wider text-cocoa-600 uppercase">
                <tr>
                  <th className="px-6 py-3.5">Criterion</th>
                  <th className="px-6 py-3.5">Normal 1D Array (<code className="font-mono lowercase">int poly[]</code>)</th>
                  <th className="px-6 py-3.5 text-turquoise-800">struct Array (<code className="font-mono lowercase">struct Term poly[]</code>)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-sand-100">
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.aspect} className="hover:bg-sand-50/70">
                    <td className="px-6 py-4 font-semibold text-cocoa-900">{row.aspect}</td>
                    <td className="px-6 py-4 text-cocoa-700">{row.array1d}</td>
                    <td className="px-6 py-4 font-medium text-cocoa-900">
                      <span className="inline-flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-turquoise-600" />
                        <span>{row.structArr}</span>
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Part D: 4 Advantage Cards */}
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {ADVANTAGE_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.title}
                className="flex flex-col rounded-2xl border border-sand-200 bg-white p-5 shadow-xs transition hover:-translate-y-0.5 hover:border-turquoise-400 hover:shadow-md"
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`flex h-10 w-10 items-center justify-center rounded-xl border ${ACCENT_STYLES[card.accent]}`}
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="rounded-full bg-sand-100 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-cocoa-700">
                    {card.badge}
                  </span>
                </div>
                <h3 className="mt-4 text-base font-bold text-cocoa-950">{card.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-cocoa-700">{card.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
