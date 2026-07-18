
"use client";

import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export default function AvoraVenturesWebsite() {
  const [activeFaq, setActiveFaq] = useState(null);
  const mainRef = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    
    // Using gsap.context ensures animations are scoped and cleaned up correctly in React
    let ctx = gsap.context(() => {
      
      // 1. Hero Parallax: Floating 3D Graphic Effect
      gsap.to(".hero-vector-overlay", {
        scrollTrigger: {
          trigger: ".hero-section",
          start: "top top",
          end: "bottom top",
          scrub: 1 // smooth scrubbing
        },
        y: -80,
        rotationZ: 5,
        ease: "none"
      });

      // 2. Portfolio Constellation: Independent Floating Nodes
      gsap.utils.toArray('.constellation-node').forEach((node) => {
        gsap.to(node, {
          y: () => gsap.utils.random(-30, 30),
          x: () => gsap.utils.random(-20, 20),
          duration: () => gsap.utils.random(4, 8),
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          delay: () => gsap.utils.random(0, 2)
        });
      });

      // 3. The Engine: Sticky Card Stacking Mechanics
      const cards = gsap.utils.toArray('.pipeline-card');
      cards.forEach((card, index) => {
        if (index === cards.length - 1) return; // Don't pin the last card
        ScrollTrigger.create({
          trigger: card,
          start: "top top+=100", 
          endTrigger: ".pipeline-container",
          end: "bottom bottom",
          pin: true,
          pinSpacing: false, // This makes the next card glide over it
          id: `card-${index}`
        });
      });

    }, mainRef);

    return () => ctx.revert(); // Cleanup on unmount
  }, []);

  const toggleFaq = (index) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  return (
    <div ref={mainRef} className="min-h-screen bg-[#FAF9F6] text-[#0F172A] font-sans antialiased selection:bg-[#C5A880]/30 overflow-x-hidden">
      
      {/* 1. PREMIUM NAVIGATION LAYER */}
      <nav className="fixed top-0 z-50 w-full bg-[#FAF9F6]/80 backdrop-blur-md border-b border-[#E2E8F0] px-6 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <svg className="w-8 h-8 animate-[spin_20s_linear_infinite]" viewBox="0 0 100 100" fill="none">
            <circle cx="50" cy="50" r="40" stroke="#0F172A" strokeWidth="2" strokeDasharray="6 6" />
            <circle cx="50" cy="50" r="28" stroke="#C5A880" strokeWidth="3" />
            <circle cx="50" cy="50" r="8" fill="#0F172A" />
          </svg>
          <span className="font-bold tracking-widest text-lg uppercase">Avora <span className="text-[#C5A880] font-light">Ventures</span></span>
        </div>
        <div className="hidden md:flex items-center space-x-10 text-[11px] tracking-widest uppercase font-medium">
          <a href="#vision" className="hover:text-[#C5A880] transition-colors">Vision</a>
          <a href="#portfolio" className="hover:text-[#C5A880] transition-colors">Portfolio</a>
          <a href="#pipeline" className="hover:text-[#C5A880] transition-colors">The Engine</a>
          <a href="#faq" className="hover:text-[#C5A880] transition-colors">FAQ</a>
        </div>
        <a href="#contact" className="border border-[#0F172A] px-5 py-2.5 text-[10px] tracking-widest uppercase font-bold bg-[#0F172A] text-white hover:bg-transparent hover:text-[#0F172A] transition-all duration-300">
          Discuss Your Venture
        </a>
      </nav>

      {/* 2. ASYMMETRIC DEPTH HERO SECTION */}
      <section className="hero-section relative min-h-screen flex items-center px-6 lg:px-20 pt-20 border-b border-[#E2E8F0] overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[linear-gradient(to_right,#0F172A_1px,transparent_1px),linear-gradient(to_bottom,#0F172A_1px,transparent_1px)] bg-[size:4rem_4rem]" />
        
        <div className="grid lg:grid-cols-12 gap-12 items-center w-full max-w-7xl mx-auto z-10">
          <div className="lg:col-span-6 space-y-8">
            <div className="inline-flex items-center space-x-2 border border-[#E2E8F0] bg-white px-3 py-1 rounded-full">
              <span className="w-2 h-2 rounded-full bg-[#C5A880] animate-pulse" />
              <span className="text-[10px] tracking-widest uppercase font-semibold text-slate-500">Family-Office-Style Incubator</span>
            </div>
            <h1 className="text-5xl lg:text-7xl font-light tracking-tight leading-[1.05] text-slate-900">
              From Idea to Impact — <br />
              <span className="font-serif italic font-normal text-[#C5A880]">Fast, Lean,</span> and Profitable.
            </h1>
            <p className="text-base text-slate-600 max-w-lg leading-relaxed font-light">
              We identify absolute structural gaps in high-potential markets, validate them through lean MVPs, and manufacture the robust data layer required to build sustainable, high-performance ventures.
            </p>
          </div>

          <div className="lg:col-span-6 relative w-full h-[500px] lg:h-[700px] flex items-center justify-center">
            {/* Background Base Frame */}
            <div className="absolute w-[80%] h-[70%] bg-white border border-[#E2E8F0] shadow-2xl p-6 rounded-3xl flex flex-col justify-between">
              <div className="flex justify-between items-center border-b border-slate-100 pb-4">
                <div className="flex space-x-1.5">
                  <div className="w-3 h-3 rounded-full bg-slate-200" />
                  <div className="w-3 h-3 rounded-full bg-slate-200" />
                </div>
                <div className="text-[9px] font-mono text-slate-400 tracking-wider">AVORA_PIPELINE_INIT</div>
              </div>
              <div className="flex justify-between items-center pt-4 border-t border-slate-100 text-[10px] font-mono text-slate-400">
                <span>SYS_STATUS: READY</span>
                <span className="text-[#C5A880]">KAPPA: 0.91+</span>
              </div>
            </div>

            {/* Parallax Floating Wireframe */}
            <div className="hero-vector-overlay absolute w-[90%] h-[85%] pointer-events-none transform translate-x-8 -translate-y-12 bg-white/40 backdrop-blur-sm border border-white/60 shadow-xl rounded-3xl flex items-center justify-center overflow-hidden">
              <svg className="w-full h-full opacity-60" viewBox="0 0 400 400">
                <path d="M50,100 L350,100 L350,300 L50,300 Z" fill="none" stroke="#C5A880" strokeWidth="1" />
                <line x1="50" y1="200" x2="350" y2="200" stroke="#0F172A" strokeWidth="1" strokeDasharray="4 4" />
                <line x1="200" y1="100" x2="200" y2="300" stroke="#0F172A" strokeWidth="1" strokeDasharray="4 4" />
                <circle cx="200" cy="200" r="80" fill="none" stroke="#0F172A" strokeWidth="0.5" />
                <path d="M80,150 Q200,20 320,150" fill="none" stroke="#C5A880" strokeWidth="2" />
                <circle cx="80" cy="150" r="4" fill="#0F172A" />
                <circle cx="320" cy="150" r="4" fill="#0F172A" />
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* 3. BRAND VISION */}
      <section id="vision" className="py-32 px-6 lg:px-20 border-b border-[#E2E8F0] bg-white">
        <div className="max-w-5xl mx-auto text-center space-y-10">
          <span className="text-[10px] font-mono tracking-[0.3em] uppercase text-[#C5A880] block">Our Core Mandate</span>
          <h2 className="text-4xl sm:text-5xl font-light tracking-tight text-slate-900 leading-tight">
            We build a new generation of <span className="font-semibold">lean, high-performance businesses</span> that seamlessly blend technology, creativity, and absolute commercial discipline.
          </h2>
        </div>
      </section>

      {/* 4. ASYMMETRIC PORTFOLIO CONSTELLATION */}
      <section id="portfolio" className="py-32 px-6 lg:px-20 border-b border-[#E2E8F0] relative overflow-hidden bg-[#FAF9F6]">
        <div className="max-w-7xl mx-auto relative min-h-[800px] flex flex-col lg:flex-row justify-center items-center">
          
          <div className="lg:absolute lg:top-1/2 lg:left-1/2 lg:-translate-x-1/2 lg:-translate-y-1/2 z-10 text-center space-y-4 mb-20 lg:mb-0 bg-[#FAF9F6]/80 backdrop-blur-md p-8 rounded-full border border-slate-200">
            <h3 className="text-5xl font-light tracking-tight">Artificial Intelligence<br/><span className="font-serif italic text-[#C5A880]">Real Impact</span></h3>
          </div>

          <div className="relative w-full h-[600px] lg:h-full flex items-center justify-center">
            
            <div className="constellation-node absolute top-[5%] lg:top-[15%] left-[5%] lg:left-[10%] bg-white border border-[#E2E8F0] p-6 shadow-lg rounded-2xl w-[280px]">
              <span className="font-mono text-[9px] text-[#C5A880] tracking-widest block mb-2">VERTICAL_01</span>
              <h4 className="text-base font-semibold mb-2">AI-Native Digital Tools</h4>
              <p className="text-xs text-slate-500 font-light">Proprietary software engines optimized using rigorous data pipeline frameworks.</p>
            </div>

            <div className="constellation-node absolute bottom-[10%] lg:bottom-[20%] right-[5%] lg:right-[15%] bg-white border border-[#E2E8F0] p-6 shadow-lg rounded-2xl w-[280px]">
              <span className="font-mono text-[9px] text-[#C5A880] tracking-widest block mb-2">VERTICAL_02</span>
              <h4 className="text-base font-semibold mb-2">Consumer & Lifestyle</h4>
              <p className="text-xs text-slate-500 font-light">Agile brand entities engineered through lean operational structures.</p>
            </div>

            <div className="constellation-node absolute bottom-[15%] lg:bottom-[25%] left-[10%] lg:left-[20%] bg-white border border-[#E2E8F0] p-6 shadow-lg rounded-2xl w-[280px]">
              <span className="font-mono text-[9px] text-[#C5A880] tracking-widest block mb-2">VERTICAL_03</span>
              <h4 className="text-base font-semibold mb-2">Sourcing & Export</h4>
              <p className="text-xs text-slate-500 font-light">High-efficiency operational channels mapping supply pipelines to global demand.</p>
            </div>

            <div className="constellation-node absolute top-[10%] lg:top-[20%] right-[10%] lg:right-[20%] bg-white border border-[#E2E8F0] p-6 shadow-lg rounded-2xl w-[280px]">
              <span className="font-mono text-[9px] text-[#C5A880] tracking-widest block mb-2">VERTICAL_04</span>
              <h4 className="text-base font-semibold mb-2">Operational Ventures</h4>
              <p className="text-xs text-slate-500 font-light">Hands-on execution mechanics deployed within fast-emerging macro markets.</p>
            </div>

          </div>
        </div>
      </section>

      {/* 5. THE ENGINE (GSAP Pinned Stacking Cards) */}
      <section id="pipeline" className="pipeline-container bg-[#0F172A] text-white py-32 px-6 lg:px-20 relative">
        <div className="max-w-6xl mx-auto">
          
          <div className="mb-32 text-center">
            <span className="text-[10px] font-mono tracking-[0.3em] uppercase text-[#C5A880] block mb-4">The Operational Engine</span>
            <h3 className="text-4xl sm:text-5xl font-light tracking-tight text-white">Our 4-Stage Technology Pipeline</h3>
          </div>

          <div className="relative pb-[20vh]">
            
            <div className="pipeline-card bg-[#1E293B] border border-slate-700/60 p-10 lg:p-16 shadow-2xl rounded-3xl min-h-[500px] mb-[10vh]">
              <div className="text-[10px] font-mono text-[#C5A880] tracking-widest uppercase mb-6">Stage 01 // Input Optimization</div>
              <h4 className="text-4xl font-light tracking-tight mb-6">Data Generation</h4>
              <p className="text-base text-slate-300 leading-relaxed font-light max-w-2xl">
                A model is only as clean as its training parameters. When live environmental samples are scarce or restricted, we construct robust, physics-informed synthetic data frameworks governed by differential privacy budgets.
              </p>
            </div>

            <div className="pipeline-card bg-[#27272A] border border-zinc-700/60 p-10 lg:p-16 shadow-2xl rounded-3xl min-h-[500px] mb-[10vh]">
              <div className="text-[10px] font-mono text-[#C5A880] tracking-widest uppercase mb-6">Stage 02 // Ontology Mapping</div>
              <h4 className="text-4xl font-light tracking-tight mb-6">Annotation & Labeling</h4>
              <p className="text-base text-slate-300 leading-relaxed font-light max-w-2xl">
                We isolate strategy from bulk execution. Annotation maps precise ontologies and handling blueprints. Labeling deploys specialized multi-agent tooling to cut manual processing overhead by 60%.
              </p>
            </div>

            <div className="pipeline-card bg-[#1A2E35] border border-teal-800/60 p-10 lg:p-16 shadow-2xl rounded-3xl min-h-[500px] mb-[10vh]">
              <div className="text-[10px] font-mono text-[#C5A880] tracking-widest uppercase mb-6">Stage 03 // Statistical Gatekeeping</div>
              <h4 className="text-4xl font-light tracking-tight mb-6">Auditing & QA</h4>
              <p className="text-base text-slate-300 leading-relaxed font-light max-w-2xl">
                Inconsistent data distributions inject dangerous model errors. Our multi-stage QA processes run extensive statistical passes on label density and mandate strict inter-annotator Kappa metrics ($\ge$ 0.91) before sign-off.
              </p>
            </div>

            <div className="pipeline-card bg-[#2D1F1F] border border-red-900/40 p-10 lg:p-16 shadow-2xl rounded-3xl min-h-[500px]">
              <div className="text-[10px] font-mono text-[#C5A880] tracking-widest uppercase mb-6">Stage 04 // Hypothesis Tracking</div>
              <h4 className="text-4xl font-light tracking-tight mb-6">AI Implementation</h4>
              <p className="text-base text-slate-300 leading-relaxed font-light max-w-2xl">
                We deploy initial models in rapid 2-to-6 week sprints. We treat the inaugural code release as a live, verified hypothesis. Scale parameters are pushed to production infrastructure only when structural market metrics match target values.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* 6. IMMERSIVE ACCORDION FAQ */}
      <section id="faq" className="py-32 px-6 lg:px-20 border-b border-[#E2E8F0] bg-white">
        <div className="max-w-4xl mx-auto space-y-16">
          <div className="text-center space-y-4">
            <span className="text-[10px] font-mono tracking-[0.3em] uppercase text-[#C5A880] block">Rigor Demystified</span>
            <h3 className="text-4xl font-light tracking-tight">Frequently Answered Queries</h3>
          </div>

          <div className="border-t border-[#E2E8F0] divide-y divide-[#E2E8F0]">
            {[
              { q: "What exactly does a \"family-office-style incubator\" mean?", a: "It means we operate with high commercial discipline, absolute agility, and a structural capital preservation mindset. We invest operational engineering resources directly into uncovering market gaps, executing lean MVPs, and scaling only when clear customer demand is verified." },
              { q: "How fast do you launch an initial MVP or technical asset?", a: "Our standard technical engagements execute in 2 to 6 weeks from architecture scoping to live validated output. We run an intense discovery window to analyze real-world constraints, treating the initial infrastructure deployment as a live test to establish market fit." },
              { q: "How do you guarantee the quality of your technical assets?", a: "Every asset passes through our multi-stage QA framework. We measure exact label distributions, complete deep expert benchmarking against gold-standard samples, and require strict statistical parameters (Kappa values over 0.91) before any codebase is signed off." }
            ].map((faq, i) => (
              <div key={i} className="py-8 transition-all duration-300">
                <button onClick={() => toggleFaq(i)} className="w-full flex justify-between items-center text-left text-slate-900 group">
                  <span className="text-xl font-light tracking-tight group-hover:text-[#C5A880] transition-colors">{faq.q}</span>
                  <span className="text-xl font-mono text-slate-400 ml-4">{activeFaq === i ? '—' : '+'}</span>
                </button>
                <div className={`overflow-hidden transition-all duration-500 max-w-3xl ${activeFaq === i ? 'max-h-60 mt-6 opacity-100' : 'max-h-0 opacity-0'}`}>
                  <p className="text-base text-slate-500 font-light leading-relaxed">{faq.a}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER METRICS LAYER */}
      <footer className="bg-[#0F172A] py-12 px-6 lg:px-20 text-center md:flex md:justify-between md:items-center text-[10px] font-mono text-slate-500 tracking-wider">
        <div>© 2026 AVORA VENTURES INCUBATION LABS.</div>
        <div className="mt-4 md:mt-0 space-x-8">
          <span>SECURITY_ENC: AES_256</span>
          <span>SYSTEM_VERSION: v4.0.1_PROD</span>
        </div>
      </footer>
    </div>
  );
}