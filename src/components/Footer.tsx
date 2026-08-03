import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-[#30363D] bg-[#161B22] relative z-10">
      <div className="flex flex-col md:flex-row justify-between items-center px-6 md:px-8 py-12 max-w-[1200px] mx-auto w-full gap-6">
        <div className="font-bold text-xl text-[#dae3ee] tracking-tighter flex items-center gap-1.5">
          <span className="text-[#00daf3] font-mono text-sm">&lt;</span>
          <span>Vivek Srivastava</span>
          <span className="text-[#00daf3] font-mono text-sm">/&gt;</span>
        </div>

        <p className="font-mono text-xs text-[#8B949E] text-center">
          © 2024 Vivek Srivastava. Built with technical precision.
        </p>

        <div className="flex gap-6">
          <a
            href="https://github.com"
            target="_blank"
            rel="noreferrer"
            className="text-[#8B949E] hover:text-[#00daf3] transition-colors font-mono text-xs uppercase tracking-wider"
          >
            GitHub
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noreferrer"
            className="text-[#8B949E] hover:text-[#00daf3] transition-colors font-mono text-xs uppercase tracking-wider"
          >
            LinkedIn
          </a>
          <a
            href="#projects"
            className="text-[#8B949E] hover:text-[#00daf3] transition-colors font-mono text-xs uppercase tracking-wider"
          >
            Source Code
          </a>
        </div>
      </div>
    </footer>
  );
};
