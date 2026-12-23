import { useState } from 'react';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Results', href: '#results' },
  { label: 'Services', href: '#services' },
  { label: 'Projects', href: '#projects' },
  { label: 'Designs', href: '#social-designs' },
  { label: 'Education', href: '#education' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#04080f]/85 backdrop-blur-xl border-b border-[#141c2e]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 sm:h-15 flex items-center justify-between gap-4">
        <a
          href="#hero"
          aria-label="Kunal Baswal Home"
          className="font-display font-bold text-base sm:text-lg tracking-tight text-[#e8edf5] whitespace-nowrap shrink-0"
        >
          K<em className="not-italic text-[#3b82f6]">.</em>
        </a>

        <nav className="hidden lg:flex items-center gap-6" aria-label="Primary navigation">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[12px] font-medium tracking-[0.08em] uppercase text-[#6b7a99] hover:text-[#e8edf5] transition-colors whitespace-nowrap shrink-0"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5 shrink-0">
          <a
            href="#contact"
            className="inline-flex items-center justify-center px-3 py-1.5 sm:px-4 rounded-md bg-[#2563eb] hover:bg-[#3b82f6] text-white text-[11px] sm:text-[12px] font-medium tracking-[0.04em] uppercase transition-colors whitespace-nowrap shrink-0"
          >
            Hire Me
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-md border border-[#1a2540] bg-[#0c1220] text-[#e8edf5] hover:border-[#3b82f6] transition-colors"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden bg-[#080d17] border-b border-[#141c2e] px-4 py-2.5 max-h-[calc(100vh-3.5rem)] overflow-y-auto">
          <nav className="grid grid-cols-2 gap-x-4" aria-label="Mobile navigation">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="py-2.5 border-b border-[#141c2e] text-[11px] font-medium tracking-[0.08em] uppercase text-[#6b7a99] hover:text-[#e8edf5] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
