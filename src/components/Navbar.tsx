import React, { useState, useEffect } from 'react';
import { Menu, X, FileText } from 'lucide-react';

interface NavbarProps {
  onOpenResume: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenResume }) => {
  const [activeSection, setActiveSection] = useState<string>('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [scrolled, setScrolled] = useState<boolean>(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      const sections = ['about', 'skills', 'projects', 'learning', 'contact'];
      let current = '';

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 200 && rect.bottom >= 100) {
            current = section;
            break;
          }
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about', id: 'about' },
    { name: 'Skills', href: '#skills', id: 'skills' },
    { name: 'Projects', href: '#projects', id: 'projects' },
    { name: 'Learning', href: '#learning', id: 'learning' },
    { name: 'Contact', href: '#contact', id: 'contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 border-b ${
        scrolled
          ? 'bg-[#0D1117]/90 glass-nav border-[#30363D] py-3 shadow-lg shadow-black/40'
          : 'bg-[#0D1117]/80 glass-nav border-[#30363D]/60 py-4'
      }`}
    >
      <nav className="flex justify-between items-center px-6 md:px-8 max-w-[1200px] mx-auto w-full">
        <a
          href="#"
          className="text-xl md:text-2xl font-bold text-[#dae3ee] tracking-tighter hover:text-[#00daf3] transition-colors flex items-center gap-2 group"
        >
          <span className="text-[#00daf3] font-mono text-sm">&lt;</span>
          <span>Vivek Srivastava</span>
          <span className="text-[#00daf3] font-mono text-sm">/&gt;</span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.name}
                href={link.href}
                className={`text-sm font-medium transition-all duration-200 relative py-1 ${
                  isActive
                    ? 'text-[#00daf3] font-semibold'
                    : 'text-[#bac9cc] hover:text-[#00daf3]'
                }`}
              >
                {link.name}
                {isActive && (
                  <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#00daf3] rounded-full" />
                )}
              </a>
            );
          })}
        </div>

        <div className="hidden md:flex items-center gap-3">
          <button
            onClick={onOpenResume}
            id="resume-nav-button"
            className="bg-[#00e5ff] text-[#00363d] px-5 py-2 rounded-lg font-mono text-xs font-bold uppercase tracking-wider hover:bg-[#9cf0ff] hover:shadow-[0_0_15px_rgba(0,229,255,0.4)] active:scale-95 transition-all flex items-center gap-2 cursor-pointer"
          >
            <FileText className="w-3.5 h-3.5" />
            Resume
          </button>
        </div>

        {/* Mobile menu trigger */}
        <div className="flex md:hidden items-center gap-3">
          <button
            onClick={onOpenResume}
            className="bg-[#00e5ff] text-[#00363d] px-3.5 py-1.5 rounded-lg font-mono text-xs font-bold uppercase tracking-wider"
          >
            Resume
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-[#bac9cc] hover:text-white rounded-lg border border-[#30363D] bg-[#161B22]"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#161B22] border-b border-[#30363D] px-6 py-4 space-y-3 animate-fadeIn">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className={`block text-base font-medium py-2 border-b border-[#30363D]/40 ${
                activeSection === link.id ? 'text-[#00daf3] font-bold' : 'text-[#bac9cc]'
              }`}
            >
              {link.name}
            </a>
          ))}
        </div>
      )}
    </header>
  );
};
