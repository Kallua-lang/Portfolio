import React from 'react';
import { X, ExternalLink, Github, Code, CheckCircle, Cpu } from 'lucide-react';
import { Project } from '../types';

interface ProjectDetailModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectDetailModal: React.FC<ProjectDetailModalProps> = ({
  project,
  onClose,
}) => {
  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-3xl bg-[#161B22] border border-[#30363D] rounded-xl overflow-hidden shadow-2xl max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="bg-[#222b33] px-6 py-4 flex items-center justify-between border-b border-[#30363D]">
          <div className="flex items-center gap-2">
            <Cpu className="w-5 h-5 text-[#00daf3]" />
            <h3 className="text-lg font-bold text-white font-mono">{project.title}</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 text-[#8B949E] hover:text-white rounded-lg hover:bg-[#30363D]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-6">
          <div className="h-64 rounded-lg overflow-hidden border border-[#30363D] relative group">
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#161B22] via-transparent to-transparent opacity-60"></div>
          </div>

          <div>
            <h4 className="text-sm font-mono text-[#00daf3] uppercase tracking-wider mb-2 font-semibold">
              // Overview
            </h4>
            <p className="text-[#dae3ee] leading-relaxed text-base">
              {project.detailedDescription || project.description}
            </p>
          </div>

          <div>
            <h4 className="text-sm font-mono text-[#00daf3] uppercase tracking-wider mb-3 font-semibold">
              // Tech Stack & Frameworks
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="bg-[#21262D] border border-[#30363D] px-3 py-1 rounded font-mono text-xs text-[#00daf3]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {project.codeSnippet && (
            <div>
              <h4 className="text-sm font-mono text-[#00daf3] uppercase tracking-wider mb-2 font-semibold flex items-center gap-2">
                <Code className="w-4 h-4" />
                <span>Architecture / Code Sample</span>
              </h4>
              <div className="bg-[#0D1117] border border-[#30363D] p-4 rounded-lg font-mono text-xs text-[#dae3ee] overflow-x-auto">
                <pre>{project.codeSnippet}</pre>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="bg-[#141c24] px-6 py-4 border-t border-[#30363D] flex justify-between items-center">
          <div className="text-xs font-mono text-[#8B949E]">
            Category: <span className="text-white font-semibold">{project.category}</span>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => {
                alert(`Redirecting to source repository for ${project.title}`);
              }}
              className="flex items-center gap-2 bg-[#21262D] text-white px-4 py-2 rounded-lg font-mono text-xs font-semibold hover:bg-[#30363D] border border-[#30363D] transition-all cursor-pointer"
            >
              <Github className="w-4 h-4" />
              Source Code
            </button>
            <button
              onClick={onClose}
              className="bg-[#00e5ff] text-[#00363d] px-5 py-2 rounded-lg font-mono text-xs font-bold uppercase hover:bg-[#9cf0ff] transition-all cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
