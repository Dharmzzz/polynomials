import { useEffect, useState } from 'react';
import { Braces, FileText, Scale, ShieldCheck, X } from 'lucide-react';

const COPYRIGHT_YEAR = new Date().getFullYear();

export default function LegalFooter() {
  const [legalOpen, setLegalOpen] = useState(false);

  useEffect(() => {
    if (!legalOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setLegalOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [legalOpen]);

  return (
    <>
      <footer className="border-t border-sand-200 bg-white py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-between gap-4 border-b border-sand-200 pb-6 text-center sm:flex-row sm:text-left">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-turquoise-600 text-white">
                <Braces className="h-4 w-4" />
              </span>
              <div>
                <span className="block text-sm font-bold text-cocoa-900">
                  PolyStruct <span className="text-turquoise-600">C</span>
                </span>
                <span className="block text-[11px] text-cocoa-500">
                  Data Structures Interactive Lab
                </span>
              </div>
            </div>

            <p className="text-sm font-bold text-cocoa-800">
              By Dharmith KIshan
            </p>
          </div>

          {/* Copyrights, Legal Clause & Discovery Links */}
          <div className="mt-6 flex flex-col items-center justify-between gap-4 text-center text-xs text-cocoa-600 lg:flex-row lg:text-left">
            <p className="max-w-xl leading-relaxed">
              &copy; {COPYRIGHT_YEAR} <strong className="font-semibold text-cocoa-900">Dharmith KIshan</strong>. Released under the{' '}
              <strong className="font-semibold text-turquoise-700">MIT License</strong> for educational and academic study. All C source snippets and visualizers are provided &ldquo;as is&rdquo; without warranty of any kind.
            </p>

            <nav aria-label="Legal and SEO Metadata Links" className="flex shrink-0 flex-wrap items-center justify-center gap-2">
              <button
                type="button"
                onClick={() => setLegalOpen(true)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-sand-300 bg-sand-50 px-3 py-1.5 font-semibold text-cocoa-800 transition hover:border-turquoise-400 hover:text-turquoise-700"
              >
                <Scale className="h-3.5 w-3.5 text-turquoise-600" />
                Copyright &amp; Legal Clause
              </button>
              <a
                href="sitemap.xml"
                className="inline-flex items-center gap-1 rounded-lg px-2 py-1 font-mono text-[11px] font-medium text-cocoa-600 transition hover:bg-sand-100 hover:text-turquoise-700"
              >
                <FileText className="h-3 w-3" />
                sitemap.xml
              </a>
              <a
                href="robots.txt"
                className="rounded-lg px-2 py-1 font-mono text-[11px] font-medium text-cocoa-600 transition hover:bg-sand-100 hover:text-turquoise-700"
              >
                robots.txt
              </a>
              <a
                href="humans.txt"
                className="rounded-lg px-2 py-1 font-mono text-[11px] font-medium text-cocoa-600 transition hover:bg-sand-100 hover:text-turquoise-700"
              >
                humans.txt
              </a>
              <a
                href="https://github.com/Dharmzzz/polynomials"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg px-2 py-1 font-mono text-[11px] font-semibold text-turquoise-700 transition hover:bg-turquoise-50"
              >
                GitHub
              </a>
            </nav>
          </div>
        </div>
      </footer>

      {/* Legal & Copyright Notice Modal */}
      {legalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="legal-dialog-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-cocoa-950/60 p-4 backdrop-blur-xs"
          onClick={() => setLegalOpen(false)}
        >
          <div
            className="w-full max-w-xl rounded-2xl border border-sand-300 bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-sand-200 pb-4">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-turquoise-50 text-turquoise-700">
                  <ShieldCheck className="h-5 w-5" />
                </span>
                <div>
                  <h2 id="legal-dialog-title" className="text-base font-extrabold text-cocoa-950">
                    Copyright, License &amp; Legal Clause
                  </h2>
                  <p className="text-xs text-cocoa-600">PolyStruct C — By Dharmith KIshan</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setLegalOpen(false)}
                aria-label="Close legal modal"
                className="rounded-lg p-1.5 text-cocoa-500 transition hover:bg-sand-100 hover:text-cocoa-900"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 space-y-3 text-xs leading-relaxed text-cocoa-700 sm:text-sm">
              <div>
                <h3 className="font-bold text-cocoa-900">1. Copyright Notice</h3>
                <p className="mt-0.5">
                  Copyright &copy; 2026 <strong>Dharmith KIshan</strong>. Original educational explanations, visualizer logic, UI design, and C code demonstrations belong to the author.
                </p>
              </div>

              <div>
                <h3 className="font-bold text-cocoa-900">2. Permitted Educational &amp; Open-Source Use (MIT License)</h3>
                <p className="mt-0.5">
                  Students, educators, and developers may freely use, copy, modify, and distribute the code and C examples for personal study, classroom instruction, and software projects, provided the copyright notice and permission notice are preserved.
                </p>
              </div>

              <div>
                <h3 className="font-bold text-cocoa-900">3. Disclaimer of Warranty &amp; Limitation of Liability</h3>
                <p className="mt-0.5">
                  THE SOFTWARE AND EDUCATIONAL MATERIALS ARE PROVIDED &ldquo;AS IS&rdquo;, WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, AND NON-INFRINGEMENT. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY CLAIM, DAMAGES, OR OTHER LIABILITY ARISING FROM THE USE OF THESE EXAMPLES.
                </p>
              </div>

              <div>
                <h3 className="font-bold text-cocoa-900">4. Trademarks &amp; Third-Party References</h3>
                <p className="mt-0.5">
                  References to MATLAB, SymPy, WolframAlpha, Dev-C++, Code::Blocks, GCC, and industry standards are used solely for educational identification and belong to their respective owners.
                </p>
              </div>
            </div>

            <div className="mt-6 flex justify-end border-t border-sand-200 pt-4">
              <button
                type="button"
                onClick={() => setLegalOpen(false)}
                className="rounded-xl bg-turquoise-600 px-4 py-2 text-xs font-bold text-white transition hover:bg-turquoise-700"
              >
                Close Notice
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
