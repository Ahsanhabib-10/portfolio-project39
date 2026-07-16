"use client";

import React, { useState, useEffect } from "react";

// Strict Types for Industrial Systems
interface RoboticAsset {
  id: string;
  name: string;
  category: "Manufacturing" | "Healthcare" | "Construction" | "Logistics";
  payload: string;
  reach: string;
  degreesOfFreedom: number;
  status: "ACTIVE" | "CALIBRATING" | "STANDBY";
}

interface TimelineEvent {
  year: string;
  title: string;
  description: string;
}

export default function RobotixIndustries() {
  const [activeRoboticSystem, setActiveRoboticSystem] = useState<string>("SYS-APEX-01");
  const [telemetrySync, setTelemetrySync] = useState<number>(99.87);
  const [formSubmitted, setFormSubmitted] = useState<boolean>(false);

  // Real-time systemic jitter simulator for the cinematic telemetry feed
  useEffect(() => {
    const industrialFeed = setInterval(() => {
      setTelemetrySync((prev) => Math.min(100, Math.max(99.4, prev + (Math.random() * 0.1 - 0.05))));
    }, 1500);
    return () => clearInterval(industrialFeed);
  }, []);

  const timelineData: TimelineEvent[] = [
    { year: "2020", title: "GEN-1 KINETIC ACTUATOR", description: "First autonomous hydraulic joints running on localized neural arrays." },
    { year: "2023", title: "MED-FLEX SURGICAL VECTOR", description: "Sub-millimeter tracking architecture certified for clinical operating conditions." },
    { year: "2026", title: "APEX HUMANOID INTEGRATION", description: "Full deployment of multi-terrain cognitive platforms across heavy assembly corridors." }
  ];

  const roboticSystems: RoboticAsset[] = [
    { id: "SYS-APEX-01", name: "Apex Prime Humanoid", category: "Manufacturing", payload: "120 kg", reach: "2.4 m", degreesOfFreedom: 48, status: "ACTIVE" },
    { id: "SYS-MED-04", name: "BioGlide Endosurgical", category: "Healthcare", payload: "5 kg", reach: "0.8 m", degreesOfFreedom: 7, status: "CALIBRATING" },
    { id: "SYS-FORT-09", name: "Fortis Heavy Structural", category: "Construction", payload: "850 kg", reach: "4.1 m", degreesOfFreedom: 6, status: "ACTIVE" },
    { id: "SYS-STRAT-12", name: "Stratum Fleet Swarm", category: "Logistics", payload: "400 kg", reach: "Omni", degreesOfFreedom: 4, status: "STANDBY" }
  ];

  return (
    <div className="min-h-screen bg-[#09090B] text-[#E4E4E7] font-sans antialiased overflow-x-hidden selection:bg-[#3B82F6]/30 selection:text-[#60A5FA]">
      
      {/* ---------------- CINEMATIC METALLIC TEXTURED BACKGROUND ---------------- */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
        {/* Fine engineering blueprint grid lines */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#27272A_1px,transparent_1px),linear-gradient(to_bottom,#27272A_1px,transparent_1px)] bg-[size:60px_60px] opacity-[0.15]"></div>
        
        {/* Anamorphic Blue Metal Flares / Reflections */}
        <div className="absolute top-[-20%] left-[30%] w-[1000px] h-[350px] bg-[#3B82F6]/5 blur-[160px] rotate-12 transform origin-center animate-pulse duration-[10000ms]"></div>
        <div className="absolute bottom-[15%] right-[-10%] w-[800px] h-[500px] bg-[#F97316]/5 blur-[200px] -rotate-12"></div>
        
        {/* Industrial Diagonal Hazard Lines Overlay Accent */}
        <div className="absolute top-0 right-0 w-96 h-96 opacity-[0.02] bg-[repeating-linear-gradient(-45deg,#FFF,#FFF_10px,transparent_10px,transparent_20px)]"></div>
      </div>

      {/* ---------------- ENTERPRISE TECHNICAL HEADER ---------------- */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-[#09090B]/80 border-b border-[#27272A] backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-16">
            <span className="font-mono text-sm tracking-[0.4em] font-extrabold text-white flex items-center gap-3">
              <span className="w-3 h-3 bg-[#F97316] border border-white/20 rounded-none relative">
                <span className="absolute inset-0 bg-[#3B82F6] opacity-0 animate-ping"></span>
              </span>
              ROBOTIX_IND
            </span>
            <nav className="hidden lg:flex items-center gap-10 font-mono text-[11px] tracking-[0.2em] text-[#A1A1AA]">
              <a href="#sectors" className="hover:text-white transition-colors uppercase">// 01 / Sectors</a>
              <a href="#showcase" className="hover:text-white transition-colors uppercase">// 02 / Systems Architecture</a>
              <a href="#timeline" className="hover:text-white transition-colors uppercase">// 03 / Engineering Log</a>
            </nav>
          </div>
          <div>
            <a 
              href="#contact" 
              className="border border-[#3F3F46] bg-[#18181B] text-white hover:border-[#EA580C] px-5 py-2.5 font-mono text-[10px] tracking-[0.2em] transition-all duration-300 rounded-none relative overflow-hidden group"
            >
              <span className="absolute left-0 top-0 h-full w-[2px] bg-[#EA580C] transform scale-y-0 group-hover:scale-y-100 transition-transform origin-top duration-300"></span>
              INITIALIZE INTERVIEW
            </a>
          </div>
        </div>
      </header>

      {/* ---------------- CINEMATIC HERO EPIC SECTION ---------------- */}
      <section className="relative pt-36 pb-20 z-10 max-w-7xl mx-auto px-6 min-h-[95vh] flex flex-col justify-between">
        
        {/* Top Segment Metadata Stream */}
        <div className="w-full flex justify-between border-b border-[#27272A] pb-3 font-mono text-[10px] tracking-[0.2em] text-[#71717A]">
          <span className="flex items-center gap-2">
            <span className="inline-block w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            ACTUATOR STATE: CALIBRATED // ALL SYSTEMS NOMINAL
          </span>
          <span className="hidden sm:inline">MATRIX INTERFACE SYNC: {telemetrySync.toFixed(2)}%</span>
        </div>

        <div className="grid lg:grid-cols-12 gap-12 items-center my-auto py-10">
          
          {/* Main Title Architecture Blocks */}
          <div className="lg:col-span-7 space-y-8">
            <div className="inline-flex items-center gap-2 border border-[#27272A] px-3 py-1 bg-[#18181B] font-mono text-[10px] tracking-widest text-[#F97316] uppercase">
              // HEAVY KINETIC ENGINEERING PLATFORM
            </div>
            
            <h1 className="text-5xl md:text-7xl font-black tracking-tighter text-white uppercase leading-[0.95] font-mono select-none">
              Machines<br />That Build The<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F4F4F5] via-[#A1A1AA] to-[#3B82F6]">Future.</span>
            </h1>
            
            <p className="text-[#A1A1AA] max-w-xl text-base font-light leading-relaxed">
              Engineered with physical precision, powered by end-to-end multi-modal spatial intelligence software. Deploying adaptive automation vectors into high-risk heavy industry execution zones worldwide.
            </p>

            <div className="flex flex-wrap gap-4 pt-4">
              <a 
                href="#showcase" 
                className="bg-[#EA580C] text-white px-8 py-4 font-mono text-[11px] tracking-widest uppercase font-bold hover:bg-[#3B82F6] transition-all duration-300 rounded-none shadow-lg shadow-orange-950/20"
              >
                DEPLOY KINETIC TEST
              </a>
              <a 
                href="#sectors" 
                className="border border-[#27272A] bg-transparent hover:bg-[#18181B] text-[#E4E4E7] px-8 py-4 font-mono text-[11px] tracking-widest uppercase transition-all duration-300 rounded-none"
              >
                SYSTEM SPECIFICATIONS
              </a>
            </div>
          </div>

          {/* Epic Humanoid & Industrial Robot Visual */}
          <div className="lg:col-span-5 relative group">
            <div className="absolute inset-0 bg-gradient-to-tr from-[#3B82F6]/10 to-transparent blur-xl pointer-events-none opacity-50 group-hover:opacity-100 transition-opacity duration-700"></div>
            <div className="border border-[#27272A] p-3 bg-[#09090B] relative">
              <img 
                src="https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=1200&q=80" 
                alt="Advanced cinematic autonomous humanoid and collaborative articulating robotic arms working inside a modern factory layout" 
                className="w-full h-[400px] object-cover grayscale brightness-90 contrast-[1.1] group-hover:grayscale-0 transition-all duration-700"
              />
              {/* Technical Overlay Graphics */}
              <div className="absolute top-6 left-6 right-6 bottom-6 border border-white/5 pointer-events-none flex flex-col justify-between p-2 font-mono text-[8px] text-sky-400 opacity-60">
                <div className="flex justify-between">
                  <span>[TRK_LOCK_08]</span>
                  <span>FPS: 120.00</span>
                </div>
                <div className="flex justify-between items-end">
                  <span>SYS.REF_COORD_XYZ</span>
                  <span className="w-12 h-[1px] bg-sky-400 animate-pulse"></span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Horizontal Engineering Footprint Data */}
        <div className="w-full flex flex-col sm:flex-row justify-between items-start sm:items-end border-t border-[#27272A] pt-4 font-mono text-[10px] text-[#71717A] uppercase gap-2">
          <span>COMPLIANCE: ISO 9283 ACCURACY STANDARD</span>
          <span>DOCK DESPATCH MATRIX VERSION // R-15.06</span>
        </div>
      </section>

      {/* ---------------- SECTOR TILES SECTION (INDUSTRIAL, HEALTHCARE, ETC.) ---------------- */}
      <section id="sectors" className="py-28 border-t border-[#18181B] bg-[#09090B] relative z-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="border-l-2 border-[#EA580C] pl-6 mb-20">
            <span className="font-mono text-xs text-[#EA580C] tracking-[0.3em] block uppercase font-bold mb-2">// CAPABILITY MATRIX SPREAD</span>
            <h2 className="text-3xl md:text-5xl font-black text-white uppercase font-mono tracking-tight">
              Operational Vectors
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { 
                title: "Industrial Heavy Machinery", 
                desc: "Automated structure welding and deep high-load component manipulation with micro-step precision tolerances.", 
                image: "https://www.azorobotics.com/images/Article_Images/ImageForArticle_702_17215975053294536.jpg" 
              },
              { 
                title: "Surgical Medical Vectors", 
                desc: "Collaborative fine motor kinematic end-effectors certified for sub-surface deep orthopedic surgery paths.", 
                image: "https://images.unsplash.com/photo-1576086213369-97a306d36557?auto=format&fit=crop&w=600&q=80" 
              },
              { 
                title: "Structural Heavy Assembly", 
                desc: "All-terrain hazardous environment payload transport and raw reinforcement fabrication arrays.", 
                image: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=600&q=80" 
              },
              { 
                title: "High-Throughput Logistics", 
                desc: "Autonomous warehouse dynamic container sorting arrays deploying low-latency spatial floor navigation.", 
                image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=600&q=80" 
              }
            ].map((sector, idx) => (
              <div key={idx} className="border border-[#27272A] bg-[#121214] p-2 hover:border-[#3B82F6] transition-colors duration-300 flex flex-col justify-between group">
                <div className="relative overflow-hidden aspect-[4/3] mb-4 bg-zinc-900">
                  <img 
                    src={sector.image} 
                    alt={sector.title} 
                    className="w-full h-full object-cover grayscale brightness-75 contrast-105 group-hover:scale-105 group-hover:grayscale-0 transition-all duration-500"
                  />
                </div>
                <div className="p-4 space-y-2 flex-grow flex flex-col justify-between">
                  <h3 className="font-mono text-sm font-bold text-white uppercase tracking-wider group-hover:text-[#3B82F6] transition-colors">{sector.title}</h3>
                  <p className="text-[#71717A] text-xs font-light leading-relaxed pt-2">{sector.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- INTERACTIVE HARDWARE SHOWCASE SYSTEM ---------------- */}
      <section id="showcase" className="py-28 border-t border-b border-[#18181B] bg-[#121214] relative z-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-3xl mb-16">
            <span className="font-mono text-xs text-[#3B82F6] tracking-[0.3em] block uppercase font-bold mb-2">// SCHEMATIC HARDWARE COMMAND</span>
            <h2 className="text-3xl md:text-5xl font-black text-white uppercase font-mono tracking-tight">System Deployments</h2>
          </div>

          <div className="grid lg:grid-cols-12 gap-8 items-start">
            
            {/* Actuator Asset Sidebar Selection Controls */}
            <div className="lg:col-span-4 space-y-3">
              {roboticSystems.map((sys) => (
                <button
                  key={sys.id}
                  onClick={() => setActiveRoboticSystem(sys.id)}
                  className={`w-full p-5 text-left border rounded-none transition-all duration-300 font-mono ${
                    activeRoboticSystem === sys.id
                      ? "border-[#3B82F6] bg-[#18181B] shadow-sm shadow-blue-950/20"
                      : "border-[#27272A] bg-transparent hover:border-[#71717A]"
                  }`}
                >
                  <div className="flex justify-between text-[9px] text-[#71717A] mb-1">
                    <span>REGISTRY // {sys.id}</span>
                    <span className={sys.status === "ACTIVE" ? "text-emerald-500" : "text-amber-500"}>{sys.status}</span>
                  </div>
                  <span className="text-white font-extrabold block text-sm tracking-wide uppercase">{sys.name}</span>
                </button>
              ))}
            </div>

            {/* Selected Asset Core Dynamic Metrics Monitor Terminal */}
            <div className="lg:col-span-8 border border-[#27272A] p-8 bg-[#09090B] relative min-h-[380px] flex flex-col justify-between">
              {/* Highlight bar accent */}
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#EA580C] via-[#3B82F6] to-transparent"></div>
              
              {roboticSystems.filter(s => s.id === activeRoboticSystem).map((sys) => (
                <div key={sys.id} className="space-y-6">
                  <div className="flex flex-wrap justify-between items-baseline gap-2">
                    <span className="font-mono text-[#F97316] text-xs tracking-widest uppercase">// SYSTEM DIAGNOSTIC SCHEMATICS METRICS</span>
                    <span className="font-mono text-[10px] text-[#71717A] bg-[#18181B] px-2 py-0.5 border border-[#27272A]">SECTOR LINK // READY</span>
                  </div>

                  <h3 className="text-2xl font-black uppercase tracking-tight text-white font-mono">{sys.name}</h3>
                  <p className="text-[#A1A1AA] text-sm font-light leading-relaxed max-w-xl">
                    High-accuracy hardware feedback systems execute synchronous safety space monitoring algorithms over 500 times per second to guarantee human operator workspace parity.
                  </p>

                  {/* Quantitative Engineering Data Row */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-6 border-t border-[#18181B] font-mono text-xs">
                    <div className="bg-[#121214] p-3 border border-[#27272A]">
                      <span className="text-[#71717A] block text-[9px] uppercase tracking-wider">MAX CAPACITY</span>
                      <span className="text-white font-bold text-sm">{sys.payload}</span>
                    </div>
                    <div className="bg-[#121214] p-3 border border-[#27272A]">
                      <span className="text-[#71717A] block text-[9px] uppercase tracking-wider">RADIAL REACH</span>
                      <span className="text-white font-bold text-sm">{sys.reach}</span>
                    </div>
                    <div className="bg-[#121214] p-3 border border-[#27272A]">
                      <span className="text-[#71717A] block text-[9px] uppercase tracking-wider">AXIS MOTION</span>
                      <span className="text-[#3B82F6] font-bold text-sm">{sys.degreesOfFreedom} DoF</span>
                    </div>
                    <div className="bg-[#121214] p-3 border border-[#27272A]">
                      <span className="text-[#71717A] block text-[9px] uppercase tracking-wider">LOG GRADE</span>
                      <span className="text-white font-bold text-sm">MIL-SPEC</span>
                    </div>
                  </div>
                </div>
              ))}

              <div className="border-t border-[#18181B] pt-4 mt-8 flex justify-between font-mono text-[9px] text-[#52525B] uppercase">
                <span>HARDWARE PROTOCOL CORE: RBX-VX90</span>
                <span>DESPATCH PARITY STATUS: SYNCHRONIZED</span>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* ---------------- RESEARCH & DEVELOPMENT INNOVATION TIMELINE ---------------- */}
      <section id="timeline" className="py-28 bg-[#09090B] relative z-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-3xl mb-20 text-center mx-auto">
            <span className="font-mono text-xs text-[#EA580C] tracking-[0.3em] block uppercase font-bold mb-2">// MILESTONES OF PRECISION</span>
            <h2 className="text-3xl md:text-5xl font-black text-white uppercase font-mono tracking-tight">Evolution Chronology</h2>
          </div>

          <div className="relative border-l border-[#27272A] max-w-4xl mx-auto pl-8 sm:pl-12 space-y-12">
            {timelineData.map((event, index) => (
              <div key={index} className="relative group">
                {/* Timeline node accentuation */}
                <div className="absolute -left-[37px] sm:-left-[53px] top-1 w-4 h-4 bg-[#09090B] border-2 border-[#EA580C] group-hover:border-[#3B82F6] transition-colors rounded-none z-20"></div>
                
                <div className="bg-[#121214] border border-[#27272A] p-6 hover:border-[#71717A] transition-colors">
                  <span className="font-mono text-[#F97316] font-bold text-sm tracking-widest block mb-1">{event.year}</span>
                  <h3 className="font-mono text-base font-bold text-white uppercase tracking-wider mb-2">{event.title}</h3>
                  <p className="text-[#A1A1AA] text-xs font-light leading-relaxed">{event.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- SECURE ENTERPRISE CAPABILITY INQUIRY FORM ---------------- */}
      <section id="contact" className="py-28 bg-[#121214] border-t border-[#27272A] relative z-10">
        <div className="max-w-3xl mx-auto px-6 text-center space-y-10">
          <div className="space-y-3">
            <span className="font-mono text-xs text-[#3B82F6] tracking-[0.3em] block uppercase font-bold">// ENCRYPTED TRANSMISSION</span>
            <h2 className="text-3xl md:text-5xl font-black text-white uppercase font-mono tracking-tight">Request System Integration</h2>
            <p className="text-[#A1A1AA] font-light text-sm max-w-lg mx-auto leading-relaxed">
              Connect with our deployment engineering matrix to structure precise kinetic asset blueprints for your operational grid coordinates.
            </p>
          </div>

          {formSubmitted ? (
            <div className="p-6 bg-[#09090B] border border-blue-900 text-[#3B82F6] font-mono text-xs uppercase tracking-wider">
              // TRANSMISSION ENCRYPTED AND LOGGED. A systems engineer will execute physical response protocols shortly.
            </div>
          ) : (
            <form 
              onSubmit={(e) => { e.preventDefault(); setFormSubmitted(true); }}
              className="space-y-4 text-left max-w-md mx-auto"
            >
              <div>
                <label className="block text-[#71717A] font-mono text-[10px] mb-1.5 uppercase tracking-widest font-bold">OPERATOR CORRIDOR / NAME</label>
                <input required type="text" placeholder="IDENTITY VECTOR" className="w-full bg-[#09090B] border border-[#27272A] p-3 text-white font-mono text-xs tracking-wider uppercase focus:outline-none focus:border-[#3B82F6] rounded-none" />
              </div>
              <div>
                <label className="block text-[#71717A] font-mono text-[10px] mb-1.5 uppercase tracking-widest font-bold">SECURE NETWORK EMAIL ADDRESS</label>
                <input required type="email" placeholder="SECURE@NODE.INDUSTRIES" className="w-full bg-[#09090B] border border-[#27272A] p-3 text-white font-mono text-xs tracking-wider focus:outline-none focus:border-[#3B82F6] rounded-none" />
              </div>
              <button 
                type="submit"
                className="w-full py-4 bg-[#EA580C] text-white font-mono text-xs font-bold tracking-widest uppercase hover:bg-[#3B82F6] transition-colors duration-300 rounded-none"
              >
                ESTABLISH DATALINK CONNECTION
              </button>
            </form>
          )}
        </div>
      </section>

      {/* ---------------- INDUSTRIAL PREMIUM FOOTER ---------------- */}
      <footer className="bg-[#09090B] text-[#52525B] py-20 border-t border-[#18181B] relative z-10 font-mono text-xs">
        <div className="max-w-7xl mx-auto px-6 grid sm:grid-cols-2 md:grid-cols-4 gap-12 mb-16">
          <div className="space-y-4">
            <span className="text-sm font-bold tracking-[0.3em] uppercase text-white">
              ROBOTIX_IND
            </span>
            <p className="font-sans text-xs text-[#71717A] font-light leading-relaxed uppercase tracking-wider text-[11px]">
              Forging heavy physical computing actuate nodes, tactical multi-surface logistics swarms, and human-collaborative automation arrays.
            </p>
          </div>
          <div>
            <h5 className="font-bold text-white uppercase tracking-widest mb-4">// DEPLOYED ASSETS</h5>
            <ul className="space-y-2 text-[#71717A] text-[11px] uppercase tracking-wider">
              <li><a href="#" className="hover:text-white transition-colors">// heavy assembly apex</a></li>
              <li><a href="#" className="hover:text-white transition-colors">// bioglide clinical core</a></li>
              <li><a href="#" className="hover:text-white transition-colors">// tactical swarm vectors</a></li>
            </ul>
          </div>
          <div>
            <h5 className="font-bold text-white uppercase tracking-widest mb-4">// REGULATORY COMPLIANCE</h5>
            <ul className="space-y-2 text-[#71717A] text-[11px] uppercase tracking-wider">
              <li><a href="#" className="hover:text-white transition-colors">// iso precision limits</a></li>
              <li><a href="#" className="hover:text-white transition-colors">// safe architecture zone</a></li>
            </ul>
          </div>
          <div>
            <h5 className="font-bold text-white uppercase tracking-widest mb-4">// GLOBAL NODES</h5>
            <ul className="space-y-2 text-[#71717A] text-[11px] uppercase tracking-wider">
              <li><a href="#" className="hover:text-white transition-colors">// hardware r&amp;d labs</a></li>
              <li><a href="#" className="hover:text-white transition-colors">// testing ranges</a></li>
            </ul>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-6 pt-8 border-t border-[#18181B] flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] tracking-widest text-[#71717A] uppercase font-bold">
          <span>&copy; {new Date().getFullYear()} Robotix Industries Consortium Global. All actuators secure.</span>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Hardware Safety Register</a>
            <a href="#" className="hover:text-white transition-colors">Actuator Schema Files</a>
          </div>
        </div>
      </footer>
    </div>
  );
}