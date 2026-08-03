import React, { useState } from 'react';
import { Mail, Linkedin, Github, Send, CheckCircle2, Terminal } from 'lucide-react';

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 800);
  };

  return (
    <section id="contact" className="mt-28 max-w-3xl mx-auto px-6 md:px-8 mb-28">
      <div className="text-center">
        <span className="font-mono text-xs text-[#00daf3] uppercase tracking-widest font-semibold flex items-center justify-center gap-1.5 mb-2">
          <Terminal className="w-4 h-4" />
          <span>// GET IN TOUCH</span>
        </span>
        <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight mb-3">
          Let&apos;s Build Together
        </h2>
        <p className="text-[#8B949E] text-base max-w-lg mx-auto mb-10 leading-relaxed">
          I&apos;m always open to discussing technical projects, opportunities, or just chatting about the future of software.
        </p>

        {/* Social / Direct Channels */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
          <a
            href="mailto:hello@vivek.dev"
            className="flex flex-col items-center p-5 bg-[#161B22] border border-[#30363D] rounded-xl hover:bg-[#21262D] hover:border-[#00daf3] transition-all group shadow-md"
          >
            <span className="material-symbols-outlined text-[#00daf3] mb-2 text-[28px] group-hover:scale-110 transition-transform">
              mail
            </span>
            <span className="font-mono text-xs text-[#dae3ee] font-semibold uppercase tracking-wider">
              Email
            </span>
            <span className="text-[11px] text-[#8B949E] mt-0.5">hello@vivek.dev</span>
          </a>

          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noreferrer"
            className="flex flex-col items-center p-5 bg-[#161B22] border border-[#30363D] rounded-xl hover:bg-[#21262D] hover:border-[#00daf3] transition-all group shadow-md"
          >
            <span className="material-symbols-outlined text-[#00daf3] mb-2 text-[28px] group-hover:scale-110 transition-transform">
              link
            </span>
            <span className="font-mono text-xs text-[#dae3ee] font-semibold uppercase tracking-wider">
              LinkedIn
            </span>
            <span className="text-[11px] text-[#8B949E] mt-0.5">/in/viveksrivastava</span>
          </a>

          <a
            href="https://github.com"
            target="_blank"
            rel="noreferrer"
            className="flex flex-col items-center p-5 bg-[#161B22] border border-[#30363D] rounded-xl hover:bg-[#21262D] hover:border-[#00daf3] transition-all group shadow-md"
          >
            <span className="material-symbols-outlined text-[#00daf3] mb-2 text-[28px] group-hover:scale-110 transition-transform">
              terminal
            </span>
            <span className="font-mono text-xs text-[#dae3ee] font-semibold uppercase tracking-wider">
              GitHub
            </span>
            <span className="text-[11px] text-[#8B949E] mt-0.5">@viveksrivastava</span>
          </a>
        </div>

        {/* Contact Form */}
        <div className="p-8 border border-[#30363D] rounded-2xl bg-[#060f16] text-left shadow-2xl relative overflow-hidden">
          {submitted ? (
            <div className="py-12 text-center space-y-4 animate-fadeIn">
              <div className="w-12 h-12 rounded-full bg-[#00daf3]/20 text-[#00daf3] flex items-center justify-center mx-auto border border-[#00daf3]">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white font-mono">Message Transmitted!</h3>
              <p className="text-sm text-[#8B949E] max-w-md mx-auto leading-relaxed">
                Thank you for reaching out, <span className="text-white font-semibold">{formData.name}</span>. I will review your note and respond back at <span className="text-[#00daf3]">{formData.email}</span> shortly.
              </p>
              <button
                onClick={() => {
                  setSubmitted(false);
                  setFormData({ name: '', email: '', message: '' });
                }}
                className="mt-4 bg-[#21262D] text-[#dae3ee] px-6 py-2.5 rounded-lg font-mono text-xs font-semibold hover:bg-[#30363D] border border-[#30363D]"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="font-mono text-xs text-[#8B949E] uppercase tracking-wider block mb-2 font-medium">
                    Name
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Linus Torvalds"
                    className="w-full bg-[#0D1117] border border-[#30363D] rounded-lg p-3 text-white focus:outline-none focus:border-[#00daf3] focus:ring-1 focus:ring-[#00daf3] transition-all font-mono text-xs"
                  />
                </div>
                <div>
                  <label className="font-mono text-xs text-[#8B949E] uppercase tracking-wider block mb-2 font-medium">
                    Email
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="e.g. linus@example.com"
                    className="w-full bg-[#0D1117] border border-[#30363D] rounded-lg p-3 text-white focus:outline-none focus:border-[#00daf3] focus:ring-1 focus:ring-[#00daf3] transition-all font-mono text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="font-mono text-xs text-[#8B949E] uppercase tracking-wider block mb-2 font-medium">
                  Message
                </label>
                <textarea
                  rows={4}
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Share details about your project, idea, or query..."
                  className="w-full bg-[#0D1117] border border-[#30363D] rounded-lg p-3 text-white focus:outline-none focus:border-[#00daf3] focus:ring-1 focus:ring-[#00daf3] transition-all font-mono text-xs"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-[#0068ed] text-[#f2f3ff] py-4 rounded-lg font-mono text-xs font-bold uppercase tracking-wider hover:bg-[#0052c2] transition-all cursor-pointer flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(0,104,237,0.3)] disabled:opacity-50"
              >
                {loading ? (
                  <span>Transmitting...</span>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Send Message</span>
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};
