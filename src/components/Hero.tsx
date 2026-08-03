import React, { useState } from 'react';
import { Terminal as TerminalIcon, Play, Copy, Check, Sparkles } from 'lucide-react';
import { TerminalLog } from '../types';

export const Hero: React.FC = () => {
  const [copiedCode, setCopiedCode] = useState(false);
  const [terminalInput, setTerminalInput] = useState('');
  const [terminalLogs, setTerminalLogs] = useState<TerminalLog[]>([
    { type: 'input', content: 'npm run deploy' },
    { type: 'output', content: '> Building assets...' },
    { type: 'success', content: '✓ Build successful in 420ms' },
  ]);

  const cppCode = `#include <iostream>
#include <vector>

int main() {
    // Problem-solving in progress
    std::vector<std::string> skills = {
        "C++", "Python", "AI"
    };

    for (const auto& skill : skills) {
        std::cout << "Mastering: " << skill << std::endl;
    }
    
    return 0;
}`;

  const handleCopyCode = () => {
    navigator.clipboard.writeText(cppCode);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  const handleTerminalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cmd = terminalInput.trim();
    if (!cmd) return;

    const newLogs: TerminalLog[] = [...terminalLogs, { type: 'input', content: cmd }];

    const cleanCmd = cmd.toLowerCase();

    if (cleanCmd === 'clear') {
      setTerminalLogs([]);
      setTerminalInput('');
      return;
    } else if (cleanCmd === 'help') {
      newLogs.push({
        type: 'output',
        content:
          'Available commands: help | skills | projects | about | contact | resume | npm run deploy | clear',
      });
    } else if (cleanCmd === 'skills') {
      newLogs.push({
        type: 'output',
        content: 'Languages: C++, Python, JavaScript | DB: SQL, PostgreSQL, Firebase | AI: PyTorch, LLMs | Tools: Git, Docker, Linux',
      });
    } else if (cleanCmd === 'projects') {
      newLogs.push({
        type: 'output',
        content: '1. AI-Powered Dev Assistant (Python/ONNX)\n2. PacketSniffer Visualizer (C++/Qt)',
      });
    } else if (cleanCmd === 'about' || cleanCmd === 'whoami') {
      newLogs.push({
        type: 'output',
        content: 'Vivek Srivastava — BCA Student & Aspiring Software Developer specializing in systems, AI & clean code.',
      });
    } else if (cleanCmd === 'contact') {
      newLogs.push({
        type: 'output',
        content: 'Email: hello@vivek.dev | LinkedIn: linkedin.com/in/viveksrivastava | GitHub: github.com/viveksrivastava',
      });
    } else if (cleanCmd === 'npm run deploy' || cleanCmd === 'deploy' || cleanCmd === 'run') {
      newLogs.push({ type: 'output', content: '> Compiling C++ modules and building web bundle...' });
      newLogs.push({ type: 'success', content: '✓ Build successful in 310ms! All tests passing (14/14).' });
    } else if (cleanCmd === 'resume' || cleanCmd === 'cat resume.txt') {
      newLogs.push({
        type: 'output',
        content: 'Vivek Srivastava | BCA Candidate | Focus: C++, AI Systems & Full Stack Dev',
      });
    } else {
      newLogs.push({
        type: 'error',
        content: `command not found: ${cmd}. Type 'help' for available commands.`,
      });
    }

    setTerminalLogs(newLogs);
    setTerminalInput('');
  };

  return (
    <section className="max-w-[1200px] mx-auto px-6 md:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center min-h-[calc(100vh-120px)] pt-24 pb-16">
      {/* Left Column: Bio / Text */}
      <div className="space-y-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#182028] border border-[#30363D]">
          <span className="w-2 h-2 rounded-full bg-[#00daf3] animate-pulse"></span>
          <span className="font-mono text-xs text-[#8B949E] uppercase tracking-widest font-semibold">
            AVAILABLE FOR INTERNSHIPS
          </span>
        </div>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight leading-tight">
          Vivek Srivastava
        </h1>

        <p className="text-lg md:text-xl text-[#00daf3] font-medium">
          BCA Student | Aspiring Software Developer
        </p>

        <p className="text-base md:text-lg text-[#8B949E] max-w-xl leading-relaxed">
          Building practical software through programming, problem-solving, and AI. I specialize in turning complex logic into efficient, maintainable code.
        </p>

        <div className="flex flex-wrap gap-4 pt-2">
          <a
            href="#projects"
            className="bg-[#0068ed] text-[#f2f3ff] px-7 py-3.5 rounded-lg font-mono text-xs font-bold uppercase tracking-wider hover:bg-[#0052c2] hover:shadow-[0_0_20px_rgba(0,104,237,0.4)] active:scale-95 transition-all text-center"
          >
            View Projects
          </a>
          <a
            href="#contact"
            className="border border-[#30363D] bg-[#161B22] text-[#dae3ee] px-7 py-3.5 rounded-lg font-mono text-xs font-bold uppercase tracking-wider hover:bg-[#21262D] hover:border-[#00daf3]/50 transition-all text-center"
          >
            Contact Me
          </a>
        </div>
      </div>

      {/* Right Column: Code Editor & Integrated Terminal */}
      <div className="relative group">
        <div className="absolute -inset-4 bg-[#00daf3]/10 blur-3xl rounded-full pointer-events-none"></div>

        <div className="relative bg-[#161B22] rounded-xl border border-[#30363D] shadow-2xl overflow-hidden">
          {/* Editor Header */}
          <div className="bg-[#222b33] px-4 py-3 flex items-center justify-between border-b border-[#30363D]">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-[#ff5f56]" />
              <div className="w-3 h-3 rounded-full bg-[#ffbd2e]" />
              <div className="w-3 h-3 rounded-full bg-[#27c93f]" />
            </div>
            <div className="text-xs font-mono text-[#8B949E] flex items-center gap-1.5">
              <span>main.cpp</span>
              <span className="text-[#30363D]">—</span>
              <span className="text-[#bac9cc]">ProjectX</span>
            </div>
            <button
              onClick={handleCopyCode}
              title="Copy code snippet"
              className="text-[#8B949E] hover:text-[#00daf3] transition-colors p-1"
            >
              {copiedCode ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            </button>
          </div>

          {/* Editor Code View */}
          <div className="p-5 font-mono text-xs sm:text-sm overflow-x-auto bg-[#0D1117]/80 text-[#dae3ee]">
            <pre className="leading-relaxed">
              <code>
                <span className="text-[#f3bf26]">#include</span>{' '}
                <span className="text-[#00daf3]">&lt;iostream&gt;</span>
                {'\n'}
                <span className="text-[#f3bf26]">#include</span>{' '}
                <span className="text-[#00daf3]">&lt;vector&gt;</span>
                {'\n\n'}
                <span className="text-[#b0c6ff]">int</span>{' '}
                <span className="text-[#00daf3]">main</span>() {'{'}
                {'\n'}
                {'    '}<span className="text-[#8B949E]">// Problem-solving in progress</span>
                {'\n'}
                {'    '}std::vector&lt;<span className="text-[#b0c6ff]">std::string</span>&gt; skills = {'{'}
                {'\n'}
                {'        '}<span className="text-[#00daf3]">&quot;C++&quot;</span>, <span className="text-[#00daf3]">&quot;Python&quot;</span>, <span className="text-[#00daf3]">&quot;AI&quot;</span>
                {'\n'}
                {'    '}{'}'};{'\n\n'}
                {'    '}<span className="text-[#f3bf26]">for</span> (<span className="text-[#f3bf26]">const auto</span>&amp; skill : skills) {'{'}
                {'\n'}
                {'        '}std::cout &lt;&lt; <span className="text-[#00daf3]">&quot;Mastering: &quot;</span> &lt;&lt; skill &lt;&lt; std::endl;
                {'\n'}
                {'    '}{'}'}
                {'\n\n'}
                {'    '}<span className="text-[#f3bf26]">return</span> <span className="text-[#0068ed]">0</span>;
                {'\n'}
                {'}'}
              </code>
            </pre>
          </div>

          {/* Integrated Interactive Terminal */}
          <div className="bg-[#0D1117] border-t border-[#30363D] p-4">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <TerminalIcon className="w-4 h-4 text-[#8B949E]" />
                <span className="font-mono text-xs text-[#8B949E] font-medium">Terminal</span>
              </div>
              <span className="font-mono text-[10px] text-[#00daf3]/80 bg-[#00daf3]/10 px-2 py-0.5 rounded">
                Interactive Shell
              </span>
            </div>

            {/* Logs area */}
            <div className="font-mono text-xs space-y-1.5 max-h-36 overflow-y-auto pr-1">
              {terminalLogs.map((log, index) => (
                <div key={index} className="leading-tight">
                  {log.type === 'input' && (
                    <div className="flex items-center gap-2 text-[#dae3ee]">
                      <span className="text-[#00daf3]">~/portfolio</span>
                      <span className="text-[#b0c6ff]">
                        git:(<span className="text-[#f3bf26]">main</span>)
                      </span>
                      <span>{log.content}</span>
                    </div>
                  )}
                  {log.type === 'output' && (
                    <div className="text-[#8B949E] whitespace-pre-wrap pl-2">{log.content}</div>
                  )}
                  {log.type === 'success' && (
                    <div className="text-[#00daf3] font-medium pl-2">{log.content}</div>
                  )}
                  {log.type === 'error' && (
                    <div className="text-red-400 pl-2">{log.content}</div>
                  )}
                </div>
              ))}
            </div>

            {/* Command Input Form */}
            <form onSubmit={handleTerminalSubmit} className="mt-2 pt-2 border-t border-[#30363D]/50 flex items-center gap-2">
              <span className="text-[#00daf3] font-mono text-xs">$&gt;</span>
              <input
                type="text"
                value={terminalInput}
                onChange={(e) => setTerminalInput(e.target.value)}
                placeholder="Type 'help', 'skills', or 'npm run deploy'..."
                className="w-full bg-transparent text-xs font-mono text-[#dae3ee] focus:outline-none placeholder-[#8B949E]/50"
              />
              <button
                type="submit"
                className="text-xs font-mono text-[#00daf3] hover:text-white px-2 py-0.5 rounded bg-[#161B22] border border-[#30363D]"
              >
                Run
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
