import React, { useState } from 'react';
import { Code2, Database, BrainCircuit, Terminal, CheckCircle2 } from 'lucide-react';

interface SkillGroup {
  id: string;
  title: string;
  icon: React.ReactNode;
  iconName: string;
  skills: { name: string; tag: string; description: string }[];
}

export const Skills: React.FC = () => {
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);

  const skillGroups: SkillGroup[] = [
    {
      id: 'languages',
      title: 'Languages',
      iconName: 'code',
      icon: <Code2 className="w-8 h-8 text-[#00daf3]" />,
      skills: [
        { name: 'C++', tag: 'Core', description: 'System-level programming, Memory management, Data Structures & Algorithms' },
        { name: 'Python', tag: 'Core', description: 'Scripting, Automation, AI Model integration, PyTorch & Data Analysis' },
        { name: 'JavaScript', tag: 'Web', description: 'ES6+, Asynchronous programming, Node.js & React App Development' },
      ],
    },
    {
      id: 'databases',
      title: 'Databases',
      iconName: 'database',
      icon: <Database className="w-8 h-8 text-[#00daf3]" />,
      skills: [
        { name: 'SQL', tag: 'Relational', description: 'Complex joins, indexing, query optimization and normalization' },
        { name: 'PostgreSQL', tag: 'RDBMS', description: 'Production database design, transaction management, ACID compliance' },
        { name: 'Firebase', tag: 'NoSQL', description: 'Firestore real-time sync, Authentication, Cloud Security Rules' },
      ],
    },
    {
      id: 'aiml',
      title: 'AI & ML',
      iconName: 'psychology',
      icon: <BrainCircuit className="w-8 h-8 text-[#00daf3]" />,
      skills: [
        { name: 'PyTorch', tag: 'Deep Learning', description: 'Neural network training, tensor math, ONNX model export' },
        { name: 'LLMs', tag: 'GenAI', description: 'Local LLM inference optimization, RAG pipelines, Context Windowing' },
        { name: 'Prompt Eng.', tag: 'AI Systems', description: 'System prompting, Structured outputs, Chain-of-thought workflows' },
      ],
    },
    {
      id: 'tools',
      title: 'Tools',
      iconName: 'terminal',
      icon: <Terminal className="w-8 h-8 text-[#00daf3]" />,
      skills: [
        { name: 'Git', tag: 'VCS', description: 'Branching strategies, merge conflict resolution, rebase & GitHub workflows' },
        { name: 'Docker', tag: 'Containerization', description: 'Dockerfiles, containerized microservices & standard deployment' },
        { name: 'Linux', tag: 'OS', description: 'Bash scripting, systemctl, process management, shell commands' },
      ],
    },
  ];

  return (
    <section id="skills" className="mt-28 max-w-[1200px] mx-auto px-6 md:px-8">
      <div className="text-center mb-12">
        <span className="font-mono text-xs text-[#00daf3] uppercase tracking-widest font-semibold">
          // COMPETENCIES
        </span>
        <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight mt-1">
          Technical Arsenal
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {skillGroups.map((group) => (
          <div
            key={group.id}
            className="bg-[#161B22] border border-[#30363D] p-6 rounded-xl hover:border-[#00daf3] transition-all duration-300 group hover:-translate-y-1 shadow-lg"
          >
            <div className="mb-4 flex items-center justify-between">
              <span className="material-symbols-outlined text-[#00daf3] text-[32px]">
                {group.iconName}
              </span>
              <span className="font-mono text-[10px] text-[#8B949E] uppercase tracking-wider bg-[#21262D] px-2 py-0.5 rounded">
                {group.skills.length} Techs
              </span>
            </div>

            <h3 className="text-xl font-semibold text-white mb-3 flex items-center justify-between">
              <span>{group.title}</span>
            </h3>

            <div className="flex flex-wrap gap-2">
              {group.skills.map((skill) => {
                const isSelected = selectedSkill === skill.name;
                return (
                  <button
                    key={skill.name}
                    onClick={() => setSelectedSkill(isSelected ? null : skill.name)}
                    className={`bg-[#21262D] border px-2.5 py-1 rounded font-mono text-xs transition-all cursor-pointer ${
                      isSelected
                        ? 'border-[#00daf3] text-[#00daf3] bg-[#00daf3]/10 font-bold shadow-[0_0_10px_rgba(0,218,243,0.3)]'
                        : 'border-[#30363D] text-[#bac9cc] hover:border-[#00daf3]/60 hover:text-white'
                    }`}
                  >
                    {skill.name}
                  </button>
                );
              })}
            </div>

            {/* Skill description drawer if selected */}
            {group.skills.some((s) => s.name === selectedSkill) && (
              <div className="mt-4 pt-3 border-t border-[#30363D] text-xs font-mono text-[#00daf3] bg-[#0D1117]/80 p-2.5 rounded border border-[#00daf3]/30 animate-fadeIn">
                <div className="flex items-center gap-1.5 font-bold mb-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>{selectedSkill}</span>
                </div>
                <p className="text-[#8B949E] leading-relaxed">
                  {group.skills.find((s) => s.name === selectedSkill)?.description}
                </p>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};
