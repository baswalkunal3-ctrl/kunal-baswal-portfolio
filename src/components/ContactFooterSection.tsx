import {
  Phone,
  Mail,
  Linkedin,
  Instagram,
  MessageCircle,
  Download,
} from 'lucide-react';
import {
  CONTACT_DATA,
  RESUME_PATH,
  RESUME_FILENAME,
} from '../data/portfolioData';

export default function ContactFooterSection() {
  return (
    <>
      <section
        id="contact"
        className="py-10 sm:py-20 px-4 sm:px-6 bg-[#04080f] sm:text-center"
      >
        <div className="max-w-4xl mx-auto">
          <div className="reveal mb-6 sm:mb-9">
            <div className="text-[10px] sm:text-[11px] font-bold tracking-[0.18em] uppercase text-[#3b82f6] mb-1.5 sm:mb-2">
              Let’s Connect
            </div>
            <h2 className="font-display font-bold text-xl sm:text-4xl tracking-[-0.03em] text-[#e8edf5] mb-1.5 sm:mb-2.5">
              Get In Touch
            </h2>
            <p className="text-[13px] sm:text-[15px] text-[#6b7a99] max-w-md sm:mx-auto">
              Looking for freelance projects, full-time opportunities, or collaboration. Let’s build something great together.
            </p>
          </div>

          {/* Contact Links: Compact Single-Column on Mobile, Centered Wrap on Desktop */}
          <div className="reveal grid grid-cols-1 sm:flex sm:flex-wrap gap-2 sm:gap-3 sm:justify-center mb-5 sm:mb-7">
            <a
              href={CONTACT_DATA.phoneHref}
              className="inline-flex items-center gap-3 bg-[#0c1220] border border-[#1a2540] hover:border-[#2563eb]/45 rounded-xl px-3.5 py-2.5 sm:px-5 sm:py-3.5 text-xs sm:text-[13px] font-medium text-[#e8edf5] hover:text-[#60a5fa] transition-all duration-200 sm:hover:-translate-y-0.5"
            >
              <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-[#2563eb]/15 flex items-center justify-center text-[#60a5fa] shrink-0">
                <Phone className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              </span>
              <span className="truncate">{CONTACT_DATA.phoneDisplay}</span>
            </a>

            <a
              href={CONTACT_DATA.emailHref}
              className="inline-flex items-center gap-3 bg-[#0c1220] border border-[#1a2540] hover:border-[#2563eb]/45 rounded-xl px-3.5 py-2.5 sm:px-5 sm:py-3.5 text-xs sm:text-[13px] font-medium text-[#e8edf5] hover:text-[#60a5fa] transition-all duration-200 sm:hover:-translate-y-0.5 min-w-0"
            >
              <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-[#2563eb]/15 flex items-center justify-center text-[#60a5fa] shrink-0">
                <Mail className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              </span>
              <span className="truncate">{CONTACT_DATA.email}</span>
            </a>

            <a
              href={CONTACT_DATA.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-[#0c1220] border border-[#1a2540] hover:border-[#2563eb]/45 rounded-xl px-3.5 py-2.5 sm:px-5 sm:py-3.5 text-xs sm:text-[13px] font-medium text-[#e8edf5] hover:text-[#60a5fa] transition-all duration-200 sm:hover:-translate-y-0.5"
            >
              <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-[#2563eb]/15 flex items-center justify-center text-[#60a5fa] shrink-0">
                <Linkedin className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              </span>
              <span>LinkedIn Profile</span>
            </a>

            <a
              href={CONTACT_DATA.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-[#0c1220] border border-[#1a2540] hover:border-[#2563eb]/45 rounded-xl px-3.5 py-2.5 sm:px-5 sm:py-3.5 text-xs sm:text-[13px] font-medium text-[#e8edf5] hover:text-[#60a5fa] transition-all duration-200 sm:hover:-translate-y-0.5"
            >
              <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-[#2563eb]/15 flex items-center justify-center text-[#60a5fa] shrink-0">
                <Instagram className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              </span>
              <span>{CONTACT_DATA.instagramHandle}</span>
            </a>

            <a
              href={CONTACT_DATA.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-[#0c1220] border border-[#1a2540] hover:border-[#2563eb]/45 rounded-xl px-3.5 py-2.5 sm:px-5 sm:py-3.5 text-xs sm:text-[13px] font-medium text-[#e8edf5] hover:text-[#60a5fa] transition-all duration-200 sm:hover:-translate-y-0.5"
            >
              <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-[#2563eb]/15 flex items-center justify-center text-[#60a5fa] shrink-0">
                <MessageCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              </span>
              <span>WhatsApp Me</span>
            </a>
          </div>

          <div className="reveal">
            <a
              href={RESUME_PATH}
              download={RESUME_FILENAME}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 sm:px-5 sm:py-2.5 rounded-lg bg-[#2563eb] hover:bg-[#3b82f6] text-white font-semibold text-xs sm:text-[13px] transition-all duration-200 sm:hover:-translate-y-0.5"
            >
              <Download className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              <span>Download Resume (PDF)</span>
            </a>
          </div>
        </div>
      </section>

      {/* Compact Single-Column Mobile Footer, Preserved Horizontal Desktop Footer */}
      <footer className="py-4 px-4 sm:py-7 sm:px-6 bg-[#04080f] border-t border-[#141c2e]">
        {/* Mobile Compact Footer */}
        <div className="sm:hidden flex flex-col gap-2.5 text-[11px] text-[#6b7a99]">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <span className="font-display font-bold text-sm text-[#e8edf5] shrink-0">
                K<em className="not-italic text-[#3b82f6]">.</em>
              </span>
              <span className="truncate text-[#e8edf5] font-medium">
                Kunal Baswal
              </span>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              <a
                href={CONTACT_DATA.phoneHref}
                aria-label="Phone"
                className="text-[#6b7a99] hover:text-[#60a5fa]"
              >
                <Phone className="w-3.5 h-3.5" />
              </a>
              <a
                href={CONTACT_DATA.emailHref}
                aria-label="Email"
                className="text-[#6b7a99] hover:text-[#60a5fa]"
              >
                <Mail className="w-3.5 h-3.5" />
              </a>
              <a
                href={CONTACT_DATA.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="text-[#6b7a99] hover:text-[#60a5fa]"
              >
                <Linkedin className="w-3.5 h-3.5" />
              </a>
              <a
                href={CONTACT_DATA.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="text-[#6b7a99] hover:text-[#60a5fa]"
              >
                <Instagram className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px]">
            <a href="#experience" className="hover:text-[#e8edf5]">
              Experience
            </a>
            <a href="#projects" className="hover:text-[#e8edf5]">
              Websites
            </a>
            <a href="#social-designs" className="hover:text-[#e8edf5]">
              Designs
            </a>
            <a
              href={RESUME_PATH}
              download={RESUME_FILENAME}
              className="text-[#60a5fa] hover:text-[#e8edf5]"
            >
              Resume PDF
            </a>
          </div>

          <div className="pt-2 border-t border-[#141c2e] flex items-center justify-between gap-2 text-[10px] text-[#4a5568]">
            <span>Digital Marketing Manager</span>
            <span>© 2026 All rights reserved</span>
          </div>
        </div>

        {/* Desktop Preserved Footer */}
        <div className="hidden sm:flex max-w-6xl mx-auto justify-between items-center gap-3 text-xs text-[#4a5568]">
          <div className="font-display font-bold text-base text-[#e8edf5]">
            K<em className="not-italic text-[#3b82f6]">.</em>
          </div>
          <div className="text-[#6b7a99]">
            Kunal Baswal — Digital Marketing Manager
          </div>
          <div>© 2026 All rights reserved</div>
        </div>
      </footer>
    </>
  );
}
