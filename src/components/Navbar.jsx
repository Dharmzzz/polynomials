import { useEffect, useState } from 'react';
import { Braces, Menu, X } from 'lucide-react';

const NAV_ITEMS = [
  { id: 'overview', label: 'Overview & Need' },
  { id: 'struct-vs-array', label: 'Struct vs. Array' },
  { id: 'addition', label: 'Addition Visualizer' },
  { id: 'multiplication', label: 'Multiplication Visualizer' },
  { id: 'applications', label: 'Real-World Applications' },
  { id: 'c-programs', label: 'Complete C Programs' },
];

export default function Navbar() {
  const [activeId, setActiveId] = useState('overview');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(Boolean);
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-20% 0px -65% 0px',
        threshold: 0.05,
      }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const handleLinkClick = (id) => {
    setActiveId(id);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-sand-200 bg-sand-50/92 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <a
          href="#overview"
          onClick={() => handleLinkClick('overview')}
          className="flex items-center gap-2.5 text-cocoa-900 transition hover:opacity-90"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-cocoa-800 text-turquoise-300 shadow-sm shadow-sand-300">
            <Braces className="h-5 w-5" />
          </span>
          <div className="leading-tight">
            <span className="block text-sm font-bold tracking-tight text-cocoa-900">
              PolyStruct <span className="text-turquoise-600">C</span>
            </span>
            <span className="block text-[11px] font-medium text-cocoa-500">
              Data Structures Lab
            </span>
          </div>
        </a>

        {/* Desktop Links */}
        <nav aria-label="Primary Navigation" className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map((item, idx) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => handleLinkClick(item.id)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                  isActive
                    ? 'bg-turquoise-100 text-turquoise-800 ring-1 ring-turquoise-300'
                    : 'text-cocoa-700 hover:bg-sand-100 hover:text-cocoa-900'
                }`}
              >
                <span className="mr-1 text-[10px] font-bold text-turquoise-600">{idx + 1}.</span>
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          className="inline-flex items-center justify-center rounded-lg border border-sand-200 bg-white p-2 text-cocoa-800 transition hover:bg-sand-100 lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="border-t border-sand-200 bg-white px-4 py-3 shadow-lg lg:hidden"
        >
          <div className="grid gap-1">
            {NAV_ITEMS.map((item, idx) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => handleLinkClick(item.id)}
                  className={`flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition ${
                    isActive
                      ? 'bg-turquoise-100 text-turquoise-800'
                      : 'text-cocoa-700 hover:bg-sand-100'
                  }`}
                >
                  <span className="inline-flex h-5 w-5 items-center justify-center rounded bg-sand-100 text-xs font-bold text-cocoa-700">
                    {idx + 1}
                  </span>
                  {item.label}
                </a>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
