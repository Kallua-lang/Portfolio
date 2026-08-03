import React from 'react';
import { Code2, Cpu, GraduationCap, Sparkles } from 'lucide-react';

export const About: React.FC = () => {
  return (
    <section id="about" className="mt-28 max-w-[1200px] mx-auto px-6 md:px-8">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-start">
        <div className="md:col-span-4">
          <div className="flex items-center gap-2 text-[#00daf3] font-mono text-xs uppercase tracking-widest mb-2 font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Background</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            About Me
          </h2>
          <div className="w-20 h-1 bg-[#00daf3] mt-4 rounded-full"></div>

          {/* Quick Pillars */}
          <div className="mt-8 space-y-4 hidden md:block">
            <div className="p-4 bg-[#161B22] border border-[#30363D] rounded-lg flex items-start gap-3">
              <GraduationCap className="w-5 h-5 text-[#00daf3] shrink-0 mt-0.5" />
              <div>
                <h4 className="text-sm font-semibold text-white">BCA Student</h4>
                <p className="text-xs text-[#8B949E]">Focusing on Data Structures, OS & Database Systems</p>
              </div>
            </div>

            <div className="p-4 bg-[#161B22] border border-[#30363D] rounded-lg flex items-start gap-3">
              <Cpu className="w-5 h-5 text-[#00daf3] shrink-0 mt-0.5" />
              <div>
                <h4 className="text-sm font-semibold text-white">Systems & AI</h4>
                <p className="text-xs text-[#8B949E]">Passionate about C++ memory efficiency & local LLM integration</p>
              </div>
            </div>
          </div>
        </div>

        <div className="md:col-span-8 space-y-6 text-[#bac9cc] text-base md:text-lg leading-relaxed">
          <p className="p-6 bg-[#161B22]/50 border border-[#30363D]/60 rounded-xl">
            I am currently pursuing my Bachelor of Computer Applications (BCA), driven by a deep fascination with how software can solve real-world problems. My journey began with simple automation scripts, and has since evolved into building robust applications using modern frameworks and AI tools.
          </p>

          <p className="p-6 bg-[#161B22]/50 border border-[#30363D]/60 rounded-xl">
            I believe in the power of clean code and continuous learning. When I&apos;m not in front of my IDE, you&apos;ll find me exploring new AI architectures or contributing to open-source projects. My goal is to bridge the gap between theoretical computer science and practical, user-centric software.
          </p>

          {/* Key Stat Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-4">
            <div className="bg-[#161B22] border border-[#30363D] p-4 rounded-lg">
              <span className="text-2xl font-bold font-mono text-[#00daf3]">3+</span>
              <p className="text-xs text-[#8B949E] mt-1 font-mono uppercase">Core Languages</p>
            </div>
            <div className="bg-[#161B22] border border-[#30363D] p-4 rounded-lg">
              <span className="text-2xl font-bold font-mono text-[#b0c6ff]">100%</span>
              <p className="text-xs text-[#8B949E] mt-1 font-mono uppercase">Commitment to Quality</p>
            </div>
            <div className="bg-[#161B22] border border-[#30363D] p-4 rounded-lg col-span-2 sm:col-span-1">
              <span className="text-2xl font-bold font-mono text-[#f3bf26]">2026</span>
              <p className="text-xs text-[#8B949E] mt-1 font-mono uppercase">Target Graduation</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
