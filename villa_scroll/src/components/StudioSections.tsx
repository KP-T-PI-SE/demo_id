'use client';

import React, { useState } from 'react';
import Image from 'next/image';

const PROJECTS = [
  {
    id: 'still-house',
    title: 'The Still House',
    category: 'Residential',
    location: 'Jubilee Hills, Hyderabad',
    area: '4,800 sq ft',
    description:
      'A calm limestone-and-walnut residence organized around filtered daylight and seamless indoor-outdoor thresholds.',
    image:
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'quiet-geometry',
    title: 'A Quiet Geometry',
    category: 'Residential',
    location: 'Banjara Hills, Hyderabad',
    area: '3,200 sq ft',
    description:
      'High-rise apartment reconfiguration pairing microcement planes, concealed storage, and warm indirect lighting.',
    image:
      'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'atelier-courtyard',
    title: 'Atelier Courtyard',
    category: 'Commercial',
    location: 'HITEC City, Hyderabad',
    area: '6,500 sq ft',
    description:
      'Boutique architectural studio and client gallery crafted with honed travertine, acoustic oak, and brass.',
    image:
      'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'warmth-in-form',
    title: 'Warmth in Form',
    category: 'Residential',
    location: 'Gachibowli, Hyderabad',
    area: '5,400 sq ft',
    description:
      'Contemporary villa balancing raw stone islands, fluted timber, and aged brass hardware.',
    image:
      'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80',
  },
];

const SERVICES = [
  {
    title: 'Residential Interiors',
    desc: 'End-to-end interior architecture, spatial planning, and bespoke detailing for private residences.',
  },
  {
    title: 'Commercial Interiors',
    desc: 'Boutique offices, studios, and hospitality environments shaped around brand and workflow.',
  },
  {
    title: 'Modular Kitchens',
    desc: 'Ergonomic culinary spaces pairing durable stone counters with concealed architectural cabinetry.',
  },
  {
    title: 'Bedroom Interiors',
    desc: 'Restrained palettes, acoustic softness, and warm indirect lighting for deep rest.',
  },
  {
    title: 'Living Room Interiors',
    desc: 'Proportioned gathering spaces anchored by custom joinery, natural stone, and daylight.',
  },
  {
    title: 'Turnkey Projects',
    desc: 'Coordinated execution, material procurement, and site supervision through final handover.',
  },
];

const MATERIALS = [
  {
    name: 'Marble',
    tone: 'Honed Calacatta & Limestone',
    desc: 'Matte mineral-rich stone surfaces that soften daylight and anchor architectural volumes.',
    swatch: 'from-[#EAE4D8] via-[#D9D0C2] to-[#C4B9A7]',
  },
  {
    name: 'Wood',
    tone: 'American Walnut & Oak',
    desc: 'Oiled natural timber for bespoke joinery, wall panelling, and acoustic warmth.',
    swatch: 'from-[#7A5E46] via-[#604936] to-[#463425]',
  },
  {
    name: 'Tiles',
    tone: 'Kiln-Fired Matte Ceramic',
    desc: 'Hand-glazed architectural tiles suited for kitchens, baths, and tactile thresholds.',
    swatch: 'from-[#848B74] via-[#747B65] to-[#5B614F]',
  },
  {
    name: 'Wallpaper',
    tone: 'Woven Grasscloth & Linen',
    desc: 'Breathable natural wallcoverings that add subtle depth and acoustic absorption.',
    swatch: 'from-[#E3DDD1] via-[#D2C9B8] to-[#BFB39E]',
  },
  {
    name: 'Lighting',
    tone: '2700K Layered Brass',
    desc: 'Architectural cove, task, and sculptural pendant luminaires in aged satin brass.',
    swatch: 'from-[#C9A46D] via-[#B18A55] to-[#8A693C]',
  },
  {
    name: 'Furniture',
    tone: 'Bouclé & Solid Timber',
    desc: 'Low-profile modular seating and custom pieces proportioned for everyday living.',
    swatch: 'from-[#DFD6C7] via-[#C9BCAE] to-[#B2A290]',
  },
];

const PROCESS_STEPS = [
  { step: '01', title: 'Discover', desc: 'Understand routines, site conditions, and project aspirations.' },
  { step: '02', title: 'Concept', desc: 'Develop spatial layouts, moodboards, and material direction.' },
  { step: '03', title: 'Detail', desc: 'Refine technical drawings, joinery, lighting, and finishes.' },
  { step: '04', title: 'Deliver', desc: 'Coordinate execution on site and complete final handover.' },
];

export const StudioSections: React.FC = () => {
  const [filter, setFilter] = useState<'All' | 'Residential' | 'Commercial'>('All');
  const [activeMaterial, setActiveMaterial] = useState(MATERIALS[0]);
  const [selectedProject, setSelectedProject] = useState<(typeof PROJECTS)[number] | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const filteredProjects =
    filter === 'All' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  return (
    <div className="relative z-20 bg-[#F2EFE8] text-[#22231F]">
      {/* 01. About the Studio */}
      <section id="about" className="max-w-7xl mx-auto px-6 md:px-12 py-24 md:py-32 border-b border-[#22231F]/15">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5">
            <p className="text-xs uppercase tracking-[0.2em] text-[#604936] mb-4">
              01 — About the Studio
            </p>
            <h2 className="text-3xl md:text-5xl font-light tracking-tight leading-[1.1]">
              Good design is felt, not just seen.
            </h2>
          </div>
          <div className="lg:col-span-7 space-y-6 text-base md:text-lg text-[#292B25]/85 leading-relaxed">
            <p>
              VILLA LUMINA is an interior architecture and design practice crafting calm,
              tactile environments. Every project begins with how you live, work, and move—then
              takes shape through honest materials, natural light, and disciplined detail.
            </p>
            <div className="grid grid-cols-3 gap-6 pt-6 border-t border-[#22231F]/15">
              <div>
                <p className="text-2xl md:text-3xl font-light">12+</p>
                <p className="text-xs uppercase tracking-[0.14em] text-[#604936] mt-1">
                  Years Practice
                </p>
              </div>
              <div>
                <p className="text-2xl md:text-3xl font-light">40+</p>
                <p className="text-xs uppercase tracking-[0.14em] text-[#604936] mt-1">
                  Completed Spaces
                </p>
              </div>
              <div>
                <p className="text-2xl md:text-3xl font-light">100%</p>
                <p className="text-xs uppercase tracking-[0.14em] text-[#604936] mt-1">
                  Bespoke Detailing
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 02. Project Portfolio */}
      <section id="projects" className="max-w-7xl mx-auto px-6 md:px-12 py-24 md:py-32 border-b border-[#22231F]/15">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-[#604936] mb-3">
              02 — Selected Projects
            </p>
            <h2 className="text-3xl md:text-5xl font-light tracking-tight">
              Residential &amp; Commercial Works
            </h2>
          </div>

          <div className="flex items-center gap-2">
            {(['All', 'Residential', 'Commercial'] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                suppressHydrationWarning
                onClick={() => setFilter(tab)}
                className={`px-4 py-2 text-xs uppercase tracking-[0.14em] border transition-colors cursor-pointer ${
                  filter === tab
                    ? 'bg-[#22231F] text-[#F2EFE8] border-[#22231F]'
                    : 'border-[#22231F]/20 text-[#22231F] hover:border-[#22231F]'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              onClick={() => setSelectedProject(project)}
              className="group cursor-pointer"
            >
              <div className="relative aspect-16/10 w-full overflow-hidden bg-[#D9D0C2]">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div className="mt-4 flex items-baseline justify-between gap-4">
                <h3 className="font-display text-2xl font-normal group-hover:text-[#604936] transition-colors">
                  {project.title}
                </h3>
                <span className="text-xs uppercase tracking-[0.14em] text-[#604936]">
                  {project.category} · {project.area}
                </span>
              </div>
              <p className="text-xs uppercase tracking-[0.14em] text-[#604936]/80 mt-1">
                {project.location}
              </p>
              <p className="text-sm text-[#292B25]/80 mt-2.5 leading-relaxed">
                {project.description}
              </p>
            </article>
          ))}
        </div>

        {selectedProject && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={selectedProject.title}
            onClick={(e) => {
              if (e.target === e.currentTarget) setSelectedProject(null);
            }}
            className="fixed inset-0 z-50 bg-[#22231F]/75 backdrop-blur-sm flex items-center justify-center p-4 md:p-8"
          >
            <div className="bg-[#F2EFE8] text-[#22231F] max-w-2xl w-full p-6 md:p-10 border border-[#22231F]/15 relative">
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="absolute top-5 right-5 px-3 py-1.5 text-xs uppercase tracking-[0.14em] border border-[#22231F]/20 hover:bg-[#22231F] hover:text-[#F2EFE8] transition-colors cursor-pointer"
              >
                Close
              </button>
              <p className="text-xs uppercase tracking-[0.18em] text-[#604936]">
                {selectedProject.category} · {selectedProject.location} · {selectedProject.area}
              </p>
              <h3 className="font-display text-3xl mt-2 mb-5">{selectedProject.title}</h3>
              <div className="relative aspect-16/10 w-full overflow-hidden bg-[#D9D0C2] mb-5">
                <Image
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 672px"
                  className="object-cover"
                />
              </div>
              <p className="text-sm md:text-base text-[#292B25]/85 leading-relaxed">
                {selectedProject.description}
              </p>
            </div>
          </div>
        )}
      </section>

      {/* 03. Services */}
      <section id="services" className="max-w-7xl mx-auto px-6 md:px-12 py-24 md:py-32 border-b border-[#22231F]/15">
        <p className="text-xs uppercase tracking-[0.2em] text-[#604936] mb-3">
          03 — Services
        </p>
        <h2 className="text-3xl md:text-5xl font-light tracking-tight mb-12">
          Architectural &amp; Interior Scope
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-[#22231F]/15 border border-[#22231F]/15">
          {SERVICES.map((srv, idx) => (
            <div key={srv.title} className="bg-[#F2EFE8] p-8">
              <span className="text-xs font-mono text-[#604936]">0{idx + 1}</span>
              <h3 className="text-xl font-normal mt-3">{srv.title}</h3>
              <p className="text-sm text-[#292B25]/80 mt-2.5 leading-relaxed">{srv.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 04. Materials Explorer */}
      <section id="materials" className="max-w-7xl mx-auto px-6 md:px-12 py-24 md:py-32 border-b border-[#22231F]/15">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end mb-12">
          <div className="lg:col-span-7">
            <p className="text-xs uppercase tracking-[0.2em] text-[#604936] mb-3">
              04 — Material Explorer
            </p>
            <h2 className="text-3xl md:text-5xl font-light tracking-tight">
              Texture makes the difference.
            </h2>
          </div>
          <div className="lg:col-span-5 p-6 border border-[#22231F]/15 bg-[#D9D0C2]/30">
            <p className="text-xs uppercase tracking-[0.16em] text-[#604936]">
              {activeMaterial.tone}
            </p>
            <h3 className="text-2xl font-light mt-1">{activeMaterial.name}</h3>
            <p className="text-sm text-[#292B25]/85 mt-2 leading-relaxed">
              {activeMaterial.desc}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {MATERIALS.map((mat) => {
            const isSelected = mat.name === activeMaterial.name;
            return (
              <button
                key={mat.name}
                type="button"
                suppressHydrationWarning
                onClick={() => setActiveMaterial(mat)}
                className={`text-left border transition-all cursor-pointer ${
                  isSelected
                    ? 'border-[#B18A55] ring-1 ring-[#B18A55]'
                    : 'border-[#22231F]/15 hover:border-[#604936]'
                }`}
              >
                <div className={`aspect-square w-full bg-linear-to-br ${mat.swatch}`} />
                <div className="p-3">
                  <p className="text-sm font-medium">{mat.name}</p>
                  <p className="text-[0.68rem] uppercase tracking-[0.12em] text-[#604936] mt-0.5">
                    {mat.tone.split(' ')[0]}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* 05. Design Process */}
      <section id="process" className="max-w-7xl mx-auto px-6 md:px-12 py-24 md:py-32 border-b border-[#22231F]/15">
        <p className="text-xs uppercase tracking-[0.2em] text-[#604936] mb-3">
          05 — Design Process
        </p>
        <h2 className="text-3xl md:text-5xl font-light tracking-tight mb-12">
          From first conversation to final detail.
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {PROCESS_STEPS.map((item) => (
            <div key={item.step} className="border-t border-[#22231F]/20 pt-5">
              <span className="text-xs font-mono text-[#B18A55]">{item.step}</span>
              <h3 className="text-2xl font-light mt-2">{item.title}</h3>
              <p className="text-sm text-[#292B25]/80 mt-2 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 06. Consultation & Contact */}
      <section id="contact" className="max-w-7xl mx-auto px-6 md:px-12 py-24 md:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5">
            <p className="text-xs uppercase tracking-[0.2em] text-[#604936] mb-3">
              06 — Consultation
            </p>
            <h2 className="text-3xl md:text-5xl font-light tracking-tight">
              Start a conversation.
            </h2>
            <p className="text-sm text-[#292B25]/80 mt-4 leading-relaxed">
              Book a private studio consultation or message our architectural team directly on
              WhatsApp.
            </p>

            <div className="mt-8 space-y-2 text-sm text-[#292B25]/85">
              <p className="font-medium text-[#22231F]">VILLA LUMINA STUDIO</p>
              <p>Jubilee Hills, Road No. 36, Hyderabad</p>
              <p>studio@villalumina.example</p>
              <div className="pt-4">
                <a
                  href="https://wa.me/914000000000?text=Hello%20VILLA%20LUMINA%2C%20I%20would%20like%20to%20book%20a%20design%20consultation."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-6 py-3 text-xs uppercase tracking-[0.16em] bg-[#22231F] text-[#F2EFE8] hover:bg-[#604936] transition-colors"
                >
                  Chat on WhatsApp
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            {submitted ? (
              <div className="p-8 border border-[#B18A55] bg-[#D9D0C2]/30">
                <h3 className="text-2xl font-light">Consultation Request Received</h3>
                <p className="text-sm text-[#292B25]/80 mt-2">
                  Thank you. Our studio team will review your project brief and respond shortly.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-6 px-5 py-2.5 text-xs uppercase tracking-[0.14em] border border-[#22231F] cursor-pointer"
                >
                  Send another enquiry
                </button>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSubmitted(true);
                }}
                className="space-y-6"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <input
                    type="text"
                    required
                    suppressHydrationWarning
                    placeholder="Your Name *"
                    className="w-full bg-transparent border-b border-[#22231F]/25 focus:border-[#B18A55] py-3 text-sm outline-none"
                  />
                  <input
                    type="email"
                    required
                    suppressHydrationWarning
                    placeholder="Email Address *"
                    className="w-full bg-transparent border-b border-[#22231F]/25 focus:border-[#B18A55] py-3 text-sm outline-none"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <input
                    type="text"
                    required
                    suppressHydrationWarning
                    placeholder="City / Project Location *"
                    className="w-full bg-transparent border-b border-[#22231F]/25 focus:border-[#B18A55] py-3 text-sm outline-none"
                  />
                  <select
                    suppressHydrationWarning
                    className="w-full bg-[#F2EFE8] border-b border-[#22231F]/25 focus:border-[#B18A55] py-3 text-sm outline-none"
                  >
                    <option>Residential Villa</option>
                    <option>Apartment</option>
                    <option>Commercial / Office</option>
                  </select>
                </div>
                <textarea
                  rows={4}
                  required
                  placeholder="Tell us about your space *"
                  className="w-full bg-transparent border-b border-[#22231F]/25 focus:border-[#B18A55] py-3 text-sm outline-none resize-y"
                />
                <button
                  type="submit"
                  suppressHydrationWarning
                  className="px-7 py-3.5 text-xs uppercase tracking-[0.16em] bg-[#22231F] text-[#F2EFE8] hover:bg-[#604936] transition-colors cursor-pointer"
                >
                  Book a Design Consultation
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      <footer className="border-t border-[#22231F]/15 py-8 px-6 md:px-12 text-xs text-[#604936] flex flex-col sm:flex-row items-center justify-between gap-2 max-w-7xl mx-auto">
        <span>© 2026 VILLA LUMINA. All rights reserved.</span>
        <a href="#top" className="uppercase tracking-[0.16em] hover:text-[#22231F]">
          Back to top ↑
        </a>
      </footer>
    </div>
  );
};
