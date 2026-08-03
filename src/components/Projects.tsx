import React, { useState } from 'react';
import { ExternalLink, Code2, Link as LinkIcon, ArrowUpRight, Github } from 'lucide-react';
import { Project } from '../types';
import { ProjectDetailModal } from './ProjectDetailModal';

export const Projects: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const projects: Project[] = [
    {
      id: 'ai-dev-assistant',
      title: 'AI-Powered Dev Assistant',
      description:
        'A VS Code extension that leverages local LLMs to provide context-aware code refactoring suggestions without internet connectivity.',
      detailedDescription:
        'Built for privacy-first developers, this VS Code extension executes quantized ONNX models locally. It analyzes active editor syntax trees, identifies code smells or memory leaks, and recommends refactoring routines without sending data off-device.',
      image:
        'https://lh3.googleusercontent.com/aida-public/AB6AXuC4u-q1viu0jgMunIhl-cKKrnnz2bt0i8g67UeLnDie8iJKEdthpmkIPyMfBZIh9J_H4Z_NYmIDI4rntaccCzkNVyoHNVUZxBknHf8B_Fow2eexf6KP626o685gOylhYPe1VXVm_0FwKG5I0hiU95BTayho_2WX0zNLWCseLGSAEVemPX02hhvHQtxc3xmPzv0RElMt4-8Y0_F2wnPnIXnLjA4fUF3mXkni6cICfofsL2GJwHYIOfYLwQ',
      tags: ['Python', 'TypeScript', 'ONNX'],
      category: 'AI/ML',
      codeSnippet: `// Local Inference Engine
import { InferenceSession, Tensor } from 'onnxruntime-node';

export async function runLocalRefactor(codeSnippet: string) {
  const session = await InferenceSession.create('./models/llama_q4.onnx');
  const inputTensor = encodeTokens(codeSnippet);
  const results = await session.run({ input_ids: inputTensor });
  return decodeTokens(results.logits);
}`,
    },
    {
      id: 'packet-sniffer',
      title: 'PacketSniffer Visualizer',
      description:
        'A network monitoring tool built with C++ and Qt, featuring real-time graphical visualization of TCP/IP packet flows and security threats.',
      detailedDescription:
        'A multi-threaded packet capture engine built in C++ using raw sockets and libpcap. Renders real-time throughput metrics, connection heatmaps, protocol breakdown, and flags suspicious payload patterns or port scans.',
      image:
        'https://lh3.googleusercontent.com/aida-public/AB6AXuBTZlBW7O25CF-BQQlo_JUAfrqcvvbdmatqhXyoOLCW7VxbrP1kfZS6kSpEmBD9WVrjActpVuCqri1qqtJs-4BNaWksgsB3bopurs37rOyCWS1AQynmxnmfPOGfrJyQP6bIXQfIqMQ85OKIEuORKzI8CsqWPI7udsTHuahWRkF_DGkHCGMg9aEu_ekZ47ZQTegYOC8-YymqSqOqoyYELzExaxIosxeenykeyVH7ImPM_gkGEx-sEylaTg',
      tags: ['C++', 'Qt Framework', 'libpcap'],
      category: 'Systems',
      codeSnippet: `// C++ Raw Packet Handler
#include <pcap.h>
#include <iostream>

void packetHandler(u_char *userData, const struct pcap_pkthdr* pkthdr, const u_char* packet) {
    const struct ip* ipHeader = (struct ip*)(packet + 14);
    std::cout << "Packet captured: " << pkthdr->len << " bytes | Proto: " 
              << (int)ipHeader->ip_p << std::endl;
}`,
    },
  ];

  const categories = ['All', 'AI/ML', 'Systems'];

  const filteredProjects =
    activeCategory === 'All'
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <section id="projects" className="mt-28 max-w-[1200px] mx-auto px-6 md:px-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
        <div>
          <span className="font-mono text-xs text-[#00daf3] uppercase tracking-widest font-semibold">
            // PORTFOLIO BUILDS
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight mt-1">
            Featured Projects
          </h2>
          <p className="text-[#8B949E] mt-2 text-base">
            A selection of my technical explorations and production builds.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-3.5 py-1.5 rounded-lg font-mono text-xs font-semibold transition-all cursor-pointer ${
                activeCategory === cat
                  ? 'bg-[#00e5ff] text-[#00363d] font-bold shadow-[0_0_12px_rgba(0,229,255,0.3)]'
                  : 'bg-[#161B22] text-[#8B949E] border border-[#30363D] hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
          <a
            href="https://github.com"
            target="_blank"
            rel="noreferrer"
            className="hidden md:flex items-center gap-1.5 text-[#00daf3] font-mono text-xs font-bold hover:underline ml-4"
          >
            <span>View All GitHub</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {filteredProjects.map((project) => (
          <div
            key={project.id}
            className="bg-[#161B22] border border-[#30363D] rounded-xl overflow-hidden group hover:-translate-y-2 transition-all duration-300 shadow-xl flex flex-col justify-between"
          >
            <div>
              {/* Image Container */}
              <div
                className="h-64 overflow-hidden relative cursor-pointer"
                onClick={() => setSelectedProject(project)}
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#161B22] via-transparent to-transparent opacity-80"></div>
                <div className="absolute top-4 right-4 bg-[#0D1117]/80 backdrop-blur border border-[#30363D] px-2.5 py-1 rounded font-mono text-[10px] text-[#00daf3] uppercase font-bold">
                  {project.category}
                </div>
              </div>

              {/* Content Container */}
              <div className="p-8">
                <div className="flex justify-between items-start mb-4">
                  <h3
                    onClick={() => setSelectedProject(project)}
                    className="text-2xl font-bold text-white hover:text-[#00daf3] transition-colors cursor-pointer"
                  >
                    {project.title}
                  </h3>
                  <div className="flex gap-3 text-[#8B949E]">
                    <button
                      onClick={() => setSelectedProject(project)}
                      title="View Details"
                      className="hover:text-white transition-colors cursor-pointer"
                    >
                      <LinkIcon className="w-5 h-5" />
                    </button>
                    <button
                      onClick={() => setSelectedProject(project)}
                      title="Inspect Code Snippet"
                      className="hover:text-white transition-colors cursor-pointer"
                    >
                      <Code2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>

                <p className="text-[#bac9cc] text-base leading-relaxed mb-6">
                  {project.description}
                </p>
              </div>
            </div>

            {/* Tags footer */}
            <div className="px-8 pb-8 pt-0 flex items-center justify-between">
              <div className="flex flex-wrap gap-2.5">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="font-mono text-xs text-[#00daf3] bg-[#21262D] px-2.5 py-1 rounded border border-[#30363D]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <button
                onClick={() => setSelectedProject(project)}
                className="font-mono text-xs text-[#00daf3] hover:underline flex items-center gap-1 font-semibold cursor-pointer"
              >
                <span>Inspect</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>

      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
};
