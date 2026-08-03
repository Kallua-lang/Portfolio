import React, { useState } from 'react';
import { X, Download, Copy, Check, FileText, Mail, Phone, MapPin, Globe, Award, Code2, BookOpen } from 'lucide-react';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const handleCopy = () => {
    const text = `VIVEK SRIVASTAVA - BCA Student & Software Developer
Email: hello@vivek.dev | Portfolio: https://viveksrivastava.dev | GitHub: github.com/viveksrivastava

OBJECTIVE:
BCA student and software developer specializing in C++, Python, and AI systems. Seeking software engineering internship opportunities.

EDUCATION:
Bachelor of Computer Applications (BCA) - 2023 - Present (Graduation: 2026)

SKILLS:
- Languages: C++, Python, JavaScript, SQL
- Databases: PostgreSQL, Firebase, SQLite
- AI/ML: PyTorch, ONNX, LLM Inference, Prompt Engineering
- Tools: Git, Docker, Linux, Qt Framework, VS Code Extension API

PROJECTS:
1. AI-Powered Dev Assistant (Python, TypeScript, ONNX): Local LLM VS Code extension for offline inline code refactoring.
2. PacketSniffer Visualizer (C++, Qt, libpcap): Network monitoring tool rendering real-time packet flows and security alerts.`;

    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-4xl bg-[#161B22] border border-[#30363D] rounded-xl overflow-hidden shadow-2xl max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="bg-[#222b33] px-6 py-4 flex items-center justify-between border-b border-[#30363D]">
          <div className="flex items-center gap-2">
            <FileText className="w-5 h-5 text-[#00daf3]" />
            <h3 className="text-lg font-bold text-white font-mono">Curriculum Vitae — Vivek Srivastava</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 text-[#8B949E] hover:text-white rounded-lg hover:bg-[#30363D]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Resume Content Body */}
        <div className="p-8 overflow-y-auto space-y-8 bg-[#0D1117] font-sans text-[#dae3ee]">
          {/* Header section */}
          <div className="border-b border-[#30363D] pb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-white tracking-tight">Vivek Srivastava</h1>
              <p className="text-[#00daf3] font-mono text-sm mt-1 font-semibold">
                BCA Student | Aspiring Software Developer
              </p>
            </div>
            <div className="font-mono text-xs text-[#8B949E] space-y-1">
              <div className="flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-[#00daf3]" />
                <span>hello@vivek.dev</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Globe className="w-3.5 h-3.5 text-[#00daf3]" />
                <span>viveksrivastava.dev</span>
              </div>
            </div>
          </div>

          {/* Education */}
          <div>
            <h3 className="text-sm font-mono text-[#00daf3] uppercase tracking-wider mb-3 font-semibold flex items-center gap-2">
              <BookOpen className="w-4 h-4" />
              <span>Education</span>
            </h3>
            <div className="bg-[#161B22] border border-[#30363D] p-4 rounded-lg">
              <div className="flex justify-between items-baseline">
                <h4 className="text-base font-bold text-white">Bachelor of Computer Applications (BCA)</h4>
                <span className="font-mono text-xs text-[#00daf3]">2023 – 2026</span>
              </div>
              <p className="text-xs text-[#8B949E] mt-1">
                Coursework: Data Structures & Algorithms, Operating Systems, Computer Architecture, Database Systems, Software Engineering.
              </p>
            </div>
          </div>

          {/* Technical Arsenal */}
          <div>
            <h3 className="text-sm font-mono text-[#00daf3] uppercase tracking-wider mb-3 font-semibold flex items-center gap-2">
              <Code2 className="w-4 h-4" />
              <span>Technical Skills</span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="bg-[#161B22] border border-[#30363D] p-3.5 rounded-lg text-xs font-mono">
                <span className="text-white font-bold block mb-1">Languages:</span>
                <span className="text-[#8B949E]">C++, Python, JavaScript, SQL</span>
              </div>
              <div className="bg-[#161B22] border border-[#30363D] p-3.5 rounded-lg text-xs font-mono">
                <span className="text-white font-bold block mb-1">Databases:</span>
                <span className="text-[#8B949E]">SQL, PostgreSQL, Firebase</span>
              </div>
              <div className="bg-[#161B22] border border-[#30363D] p-3.5 rounded-lg text-xs font-mono">
                <span className="text-white font-bold block mb-1">AI & ML:</span>
                <span className="text-[#8B949E]">PyTorch, LLMs, ONNX Runtime, Prompt Engineering</span>
              </div>
              <div className="bg-[#161B22] border border-[#30363D] p-3.5 rounded-lg text-xs font-mono">
                <span className="text-white font-bold block mb-1">Tools & Platforms:</span>
                <span className="text-[#8B949E]">Git, Docker, Linux, Qt Framework, VS Code API</span>
              </div>
            </div>
          </div>

          {/* Key Projects */}
          <div>
            <h3 className="text-sm font-mono text-[#00daf3] uppercase tracking-wider mb-3 font-semibold flex items-center gap-2">
              <Award className="w-4 h-4" />
              <span>Key Projects</span>
            </h3>
            <div className="space-y-3">
              <div className="bg-[#161B22] border border-[#30363D] p-4 rounded-lg">
                <div className="flex justify-between items-baseline">
                  <h4 className="text-base font-bold text-white">AI-Powered Dev Assistant</h4>
                  <span className="font-mono text-xs text-[#00daf3]">Python | TypeScript | ONNX</span>
                </div>
                <p className="text-xs text-[#8B949E] mt-1 leading-relaxed">
                  Developed a VS Code extension leveraging quantized local LLMs for offline inline code refactoring and context-aware suggestions without internet connectivity.
                </p>
              </div>

              <div className="bg-[#161B22] border border-[#30363D] p-4 rounded-lg">
                <div className="flex justify-between items-baseline">
                  <h4 className="text-base font-bold text-white">PacketSniffer Visualizer</h4>
                  <span className="font-mono text-xs text-[#00daf3]">C++ | Qt Framework | libpcap</span>
                </div>
                <p className="text-xs text-[#8B949E] mt-1 leading-relaxed">
                  Engineered a C++ network packet monitoring tool utilizing raw sockets and libpcap to render real-time graphical traffic flow visualizations and flag security anomalies.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="bg-[#141c24] px-6 py-4 border-t border-[#30363D] flex justify-between items-center">
          <button
            onClick={handleCopy}
            className="flex items-center gap-2 bg-[#21262D] text-white px-4 py-2 rounded-lg font-mono text-xs font-semibold hover:bg-[#30363D] border border-[#30363D] transition-all cursor-pointer"
          >
            {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
            <span>{copied ? 'Copied to Clipboard' : 'Copy Plain Text'}</span>
          </button>

          <div className="flex items-center gap-3">
            <button
              onClick={() => {
                window.print();
              }}
              className="bg-[#00e5ff] text-[#00363d] px-5 py-2 rounded-lg font-mono text-xs font-bold uppercase hover:bg-[#9cf0ff] transition-all cursor-pointer flex items-center gap-2"
            >
              <Download className="w-4 h-4" />
              <span>Print / Save PDF</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
