import React, { useState } from 'react';
import { Milestone } from '../types';
import { BookOpen, GraduationCap, Sparkles, ChevronRight } from 'lucide-react';

export const LearningJourney: React.FC = () => {
  const [activeMilestone, setActiveMilestone] = useState<number | null>(null);

  const milestones: Milestone[] = [
    {
      period: '2023 - Present',
      title: 'BCA Pursuit',
      description:
        'Deepening theoretical knowledge in Operating Systems, Data Structures & Algorithms, Computer Architecture, and Database Management Systems.',
      highlightColor: '#00daf3',
      details: [
        'Curriculum focus: Object-Oriented Programming (C++), Relational DBs (SQL)',
        'Elected Academic Tech Lead for department hackathon group',
        'Consistently building side projects applying CS concepts to production tools',
      ],
    },
    {
      period: 'Late 2023',
      title: 'AI Foundations',
      description:
        'Completed several certifications in Machine Learning and Generative AI application development.',
      highlightColor: '#b0c6ff',
      details: [
        'Explored neural network optimization with PyTorch',
        'Built ONNX runtime interfaces for local LLM inference',
        'Mastered prompt engineering patterns and retrieval augmented generation (RAG)',
      ],
    },
    {
      period: 'Early 2023',
      title: 'Self-Taught Milestone',
      description:
        'Mastered C++ fundamentals and built my first command-line system utility.',
      highlightColor: '#f3bf26',
      details: [
        'Learned raw pointer memory management, standard template library (STL)',
        'Constructed custom memory-efficient data structures',
        'Created CLI network and file system utilities',
      ],
    },
  ];

  return (
    <section
      id="learning"
      className="mt-28 max-w-[1200px] mx-auto px-6 md:px-8 py-20 bg-[#141c24]/80 border-y border-[#30363D] relative overflow-hidden rounded-2xl"
    >
      <div className="absolute top-0 right-0 w-80 h-80 bg-[#00daf3]/5 blur-[120px] pointer-events-none"></div>

      <div className="text-center mb-16">
        <span className="font-mono text-xs text-[#00daf3] uppercase tracking-widest font-semibold flex items-center justify-center gap-1.5">
          <BookOpen className="w-4 h-4" />
          <span>// EDUCATION & GROWTH</span>
        </span>
        <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight mt-1">
          Learning Journey
        </h2>
      </div>

      <div className="relative max-w-3xl mx-auto">
        {/* Timeline Line */}
        <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-[2px] bg-[#30363D]"></div>

        <div className="space-y-12 relative">
          {milestones.map((m, index) => {
            const isEven = index % 2 === 0;
            const isSelected = activeMilestone === index;

            return (
              <div
                key={m.title}
                className={`relative flex items-center justify-between w-full ${
                  isEven ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                {/* Spacer for desktop layout balance */}
                <div className="w-5/12 hidden md:block"></div>

                {/* Center Circle Indicator */}
                <div
                  className="z-10 w-5 h-5 rounded-full border-4 border-[#0D1117] transition-all duration-300 shadow-md cursor-pointer shrink-0"
                  style={{ backgroundColor: m.highlightColor }}
                  onClick={() => setActiveMilestone(isSelected ? null : index)}
                ></div>

                {/* Milestone Card */}
                <div
                  onClick={() => setActiveMilestone(isSelected ? null : index)}
                  className={`md:w-5/12 w-11/12 bg-[#161B22] border border-[#30363D] p-6 rounded-xl transition-all duration-300 hover:border-[#00daf3] cursor-pointer shadow-lg ${
                    isEven ? 'ml-6 md:ml-0' : 'mr-6 md:mr-0'
                  } ${isSelected ? 'border-[#00daf3] shadow-[0_0_20px_rgba(0,218,243,0.15)] bg-[#182028]' : ''}`}
                >
                  <span className="font-mono text-xs text-[#00daf3] font-semibold bg-[#21262D] px-2.5 py-1 rounded">
                    {m.period}
                  </span>
                  <h4 className="text-xl font-bold text-white mt-3 flex items-center justify-between">
                    <span>{m.title}</span>
                    <ChevronRight
                      className={`w-4 h-4 text-[#8B949E] transition-transform ${
                        isSelected ? 'rotate-90 text-[#00daf3]' : ''
                      }`}
                    />
                  </h4>
                  <p className="text-[#bac9cc] text-sm mt-2 leading-relaxed">
                    {m.description}
                  </p>

                  {/* Expanded detail list */}
                  {isSelected && (
                    <ul className="mt-4 pt-3 border-t border-[#30363D] space-y-2 text-xs font-mono text-[#8B949E] animate-fadeIn">
                      {m.details?.map((detail, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="text-[#00daf3] font-bold">›</span>
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
