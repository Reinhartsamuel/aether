"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Rocket,
  Shield,
  Zap,
  FileCheck,
  ArrowRight,
  Lock,
  Server,
  AlertCircle,
  Terminal,
  ChevronRight,
} from "lucide-react";

// ─── Kinetic Hero Text ────────────────────────────────────────────────────────

function KineticText({
  text,
  className = "",
  baseDelay = 0,
}: {
  text: string;
  className?: string;
  baseDelay?: number;
}) {
  const words = text.split(" ");
  return (
    <span className={`inline-flex flex-wrap justify-center gap-x-[0.25em] ${className}`}>
      {words.map((word, i) => (
        <motion.span
          key={i}
          className="inline-block origin-bottom"
          initial={{ opacity: 0, y: 60, rotateX: -80 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{
            duration: 0.75,
            delay: baseDelay + i * 0.12,
            ease: [0.215, 0.61, 0.355, 1],
          }}
        >
          {word}
        </motion.span>
      ))}
    </span>
  );
}

// ─── Animated Gradient Background ────────────────────────────────────────────

function PlasmaBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Primary orbiting glow */}
      <motion.div
        className="absolute w-[800px] h-[800px] rounded-full opacity-[0.12]"
        style={{
          background: "radial-gradient(circle, #2E5BFF 0%, transparent 70%)",
          top: "-200px",
          left: "50%",
          x: "-50%",
        }}
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.12, 0.18, 0.12],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      {/* Secondary corner accents */}
      <motion.div
        className="absolute w-[400px] h-[400px] rounded-full opacity-[0.08]"
        style={{
          background: "radial-gradient(circle, #2E5BFF 0%, transparent 70%)",
          bottom: "-100px",
          right: "-100px",
        }}
        animate={{ scale: [1, 1.3, 1] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 3 }}
      />
      <motion.div
        className="absolute w-[300px] h-[300px] rounded-full opacity-[0.06]"
        style={{
          background: "radial-gradient(circle, #2E5BFF 0%, transparent 70%)",
          bottom: "30%",
          left: "-80px",
        }}
        animate={{ scale: [1, 1.4, 1] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 6 }}
      />
      {/* Subtle grid */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(#2E5BFF 1px, transparent 1px), linear-gradient(to right, #2E5BFF 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />
    </div>
  );
}

// ─── Electric Pulse Border Card ───────────────────────────────────────────────

function ElectricCard({
  icon,
  title,
  description,
  tech,
  delay = 0,
  className = "",
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  tech: string;
  delay?: number;
  className?: string;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, delay, ease: [0.215, 0.61, 0.355, 1] }}
      viewport={{ once: true }}
      className={`relative group ${className}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Electric outer glow */}
      <motion.div
        className="absolute -inset-px rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          background:
            "linear-gradient(135deg, #2E5BFF 0%, transparent 40%, transparent 60%, #2E5BFF 100%)",
          filter: "blur(1px)",
        }}
      />

      <Card className="relative h-full bg-[#0A0A0A] border-[#2E5BFF]/20 group-hover:border-[#2E5BFF]/60 transition-all duration-300 rounded-xl overflow-hidden p-0 gap-0">
        {/* Scanning line on hover */}
        {hovered && (
          <motion.div
            className="absolute inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-[#2E5BFF] to-transparent z-10 pointer-events-none"
            initial={{ top: "0%" }}
            animate={{ top: "100%" }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
          />
        )}

        {/* Pulse border ring */}
        <div className="absolute inset-0 rounded-xl border border-[#2E5BFF]/0 group-hover:border-[#2E5BFF]/30 animate-pulse-border transition-all duration-300 pointer-events-none" />

        <div className="relative z-10 p-7 flex flex-col h-full">
          {/* Icon */}
          <div className="w-11 h-11 rounded-lg bg-[#2E5BFF]/10 border border-[#2E5BFF]/20 flex items-center justify-center mb-5 group-hover:bg-[#2E5BFF]/20 group-hover:border-[#2E5BFF]/40 transition-all duration-300">
            <div className="text-[#2E5BFF]">{icon}</div>
          </div>

          {/* Content */}
          <h3 className="text-lg font-bold text-white mb-2 tracking-tight">{title}</h3>
          <p className="text-white/60 leading-relaxed text-sm flex-1">{description}</p>

          {/* Tech badge */}
          <div className="mt-5 pt-5 border-t border-white/5">
            <span className="inline-flex items-center gap-1.5 text-xs text-[#2E5BFF] font-mono">
              <span className="w-1 h-1 rounded-full bg-[#2E5BFF] inline-block" />
              {tech}
            </span>
          </div>
        </div>
      </Card>
    </motion.div>
  );
}

// ─── Liquid Metal CTA Button ──────────────────────────────────────────────────

function LiquidMetalButton({ children }: { children: React.ReactNode }) {
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const ref = useRef<HTMLButtonElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    setMouse({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <Button
      ref={ref}
      onMouseMove={handleMouseMove}
      size="lg"
      className="relative overflow-hidden bg-[#2E5BFF] hover:bg-[#2E5BFF] text-white px-8 py-6 text-base font-semibold rounded-lg group border-none cursor-pointer select-none"
    >
      {/* Liquid shimmer */}
      <motion.div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none"
        style={{
          background: `radial-gradient(ellipse 120px 80px at ${mouse.x}px ${mouse.y}px, rgba(255,255,255,0.25), transparent)`,
        }}
      />
      {/* Metallic sheen sweep */}
      <motion.div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 pointer-events-none"
        initial={false}
        style={{
          background:
            "linear-gradient(105deg, transparent 40%, rgba(255,255,255,0.12) 50%, transparent 60%)",
          backgroundSize: "200% 100%",
        }}
        animate={{ backgroundPosition: ["200% 0%", "-200% 0%"] }}
        transition={{ duration: 1.2, repeat: Infinity, ease: "linear" }}
      />
      <span className="relative z-10 flex items-center gap-2">
        {children}
        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
      </span>
    </Button>
  );
}

// ─── Navbar ───────────────────────────────────────────────────────────────────

function Navbar() {
  return (
    <motion.nav
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed top-0 inset-x-0 z-50 flex items-center justify-between px-8 py-5 border-b border-white/5 backdrop-blur-md bg-[#0A0A0A]/80"
    >
      <div className="flex items-center gap-2">
        <div className="w-7 h-7 rounded bg-[#2E5BFF] flex items-center justify-center">
          <Zap className="w-4 h-4 text-white fill-white" />
        </div>
        <span className="font-bold text-white tracking-wider text-sm">AETHER</span>
      </div>
      <div className="hidden md:flex items-center gap-8 text-sm text-white/50">
        <a href="#problem" className="hover:text-white transition-colors">Problem</a>
        <a href="#features" className="hover:text-white transition-colors">Features</a>
        <a href="#specs" className="hover:text-white transition-colors">Specs</a>
      </div>
      <Button
        size="sm"
        className="bg-transparent border border-[#2E5BFF]/40 text-[#2E5BFF] hover:bg-[#2E5BFF]/10 hover:border-[#2E5BFF] text-xs font-semibold px-4 transition-all duration-200"
      >
        Request Access
      </Button>
    </motion.nav>
  );
}

// ─── Stats Bar ────────────────────────────────────────────────────────────────

const STATS = [
  { value: "<30s", label: "Deploy Time" },
  { value: "99.99%", label: "Uptime SLA" },
  { value: "TEE", label: "Privacy Model" },
  { value: "0-Trust", label: "Security Posture" },
];

// ─── Main Landing Page ────────────────────────────────────────────────────────

export default function AetherLandingPage() {
  useEffect(() => {
    // redirect to https://token-forge-snowy.vercel.app/
    window.location.href = "https://token-forge-snowy.vercel.app/"
  },[])
  return <></>
  // return (
  //   <div className="min-h-screen bg-[#0A0A0A] text-white overflow-x-hidden">
  //     <Navbar />

  //     {/* ── HERO ── */}
  //     <section className="relative min-h-screen flex items-center justify-center px-6 pt-20 pb-16">
  //       <PlasmaBackground />
  //       <div className="relative z-10 max-w-5xl mx-auto text-center">
  //         {/* Badge */}
  //         <motion.div
  //           initial={{ opacity: 0, y: 10 }}
  //           animate={{ opacity: 1, y: 0 }}
  //           transition={{ duration: 0.5 }}
  //           className="mb-8 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#2E5BFF]/10 border border-[#2E5BFF]/30"
  //         >
  //           <span className="w-1.5 h-1.5 rounded-full bg-[#2E5BFF] animate-pulse" />
  //           <span className="text-[#2E5BFF] text-xs font-semibold tracking-widest uppercase">
  //             Jatevo + TEE Agent Platform
  //           </span>
  //         </motion.div>

  //         {/* Headline */}
  //         <h1 className="text-6xl md:text-7xl lg:text-8xl font-black leading-[1.0] tracking-tight mb-6 perspective-[1000px]">
  //           <div className="block mb-2">
  //             <KineticText text="Confidential AI," baseDelay={0.1} />
  //           </div>
  //           <div className="block text-[#2E5BFF]">
  //             <KineticText text="One-Click" baseDelay={0.35} />
  //           </div>
  //           <div className="block">
  //             <KineticText text="Deployment." baseDelay={0.55} />
  //           </div>
  //         </h1>

  //         {/* Sub */}
  //         <motion.p
  //           initial={{ opacity: 0, y: 20 }}
  //           animate={{ opacity: 1, y: 0 }}
  //           transition={{ duration: 0.7, delay: 1.0 }}
  //           className="text-lg md:text-xl text-white/55 max-w-2xl mx-auto mb-12 leading-relaxed"
  //         >
  //           Deploy Jatevo agents inside hardware-enforced Trusted Execution Environments.
  //           Your logic. Your data. Provably private.
  //         </motion.p>

  //         {/* CTA */}
  //         <motion.div
  //           initial={{ opacity: 0, y: 20 }}
  //           animate={{ opacity: 1, y: 0 }}
  //           transition={{ duration: 0.7, delay: 1.2 }}
  //           className="flex flex-col sm:flex-row items-center justify-center gap-4"
  //         >
  //           <LiquidMetalButton>Deploy Your First Agent</LiquidMetalButton>
  //           <Button
  //             variant="ghost"
  //             size="lg"
  //             className="text-white/60 hover:text-white gap-1.5 px-0 text-sm font-medium"
  //           >
  //             <Terminal className="w-4 h-4" />
  //             Read the Docs
  //             <ChevronRight className="w-3.5 h-3.5" />
  //           </Button>
  //         </motion.div>

  //         {/* Stats */}
  //         <motion.div
  //           initial={{ opacity: 0 }}
  //           animate={{ opacity: 1 }}
  //           transition={{ duration: 0.8, delay: 1.5 }}
  //           className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-px bg-white/5 rounded-xl overflow-hidden border border-white/5"
  //         >
  //           {STATS.map((s, i) => (
  //             <div key={i} className="bg-[#0A0A0A] px-8 py-6 text-center">
  //               <div className="text-2xl font-black text-[#2E5BFF] mb-1 font-mono">{s.value}</div>
  //               <div className="text-xs text-white/40 uppercase tracking-widest">{s.label}</div>
  //             </div>
  //           ))}
  //         </motion.div>
  //       </div>
  //     </section>

  //     {/* ── PROBLEM ── */}
  //     <section id="problem" className="relative py-28 px-6">
  //       <div className="max-w-5xl mx-auto">
  //         <motion.div
  //           initial={{ opacity: 0, y: 20 }}
  //           whileInView={{ opacity: 1, y: 0 }}
  //           transition={{ duration: 0.6 }}
  //           viewport={{ once: true }}
  //           className="mb-14 text-center"
  //         >
  //           <p className="text-xs text-[#2E5BFF] font-semibold tracking-[0.2em] uppercase mb-4">
  //             The Problem
  //           </p>
  //           <h2 className="text-4xl md:text-5xl font-black tracking-tight mb-4">
  //             AI Deployment is Broken.
  //           </h2>
  //           <p className="text-white/50 text-lg max-w-xl mx-auto">
  //             Two fundamental failures block enterprise AI adoption.
  //           </p>
  //         </motion.div>

  //         <div className="grid md:grid-cols-2 gap-5">
  //           {[
  //             {
  //               icon: <AlertCircle className="w-5 h-5" />,
  //               title: "Deployment Friction",
  //               body: "Setting up vector DBs, runtimes, and long-running agent processes is a weeks-long manual nightmare. Every environment change breaks the pipeline.",
  //               delay: 0,
  //             },
  //             {
  //               icon: <Lock className="w-5 h-5" />,
  //               title: "The Privacy Trust-Gap",
  //               body: "Cloud providers can inspect execution state. Users won't feed agents sensitive data until hardware-level confidentiality is guaranteed — not promised.",
  //               delay: 0.1,
  //             },
  //           ].map((item, i) => (
  //             <motion.div
  //               key={i}
  //               initial={{ opacity: 0, y: 20 }}
  //               whileInView={{ opacity: 1, y: 0 }}
  //               transition={{ duration: 0.55, delay: item.delay }}
  //               viewport={{ once: true }}
  //             >
  //               <Card className="bg-[#0A0A0A] border-white/8 p-0 gap-0 rounded-xl">
  //                 <div className="p-7">
  //                   <div className="flex items-start gap-4">
  //                     <div className="w-10 h-10 rounded-lg bg-[#2E5BFF]/10 border border-[#2E5BFF]/20 flex items-center justify-center flex-shrink-0 text-[#2E5BFF]">
  //                       {item.icon}
  //                     </div>
  //                     <div>
  //                       <h3 className="text-xl font-bold mb-2">{item.title}</h3>
  //                       <p className="text-white/55 leading-relaxed">{item.body}</p>
  //                     </div>
  //                   </div>
  //                 </div>
  //               </Card>
  //             </motion.div>
  //           ))}
  //         </div>
  //       </div>
  //     </section>

  //     {/* ── SOLUTION BRIDGE ── */}
  //     <section className="relative py-20 px-6 border-y border-white/5 overflow-hidden">
  //       <div className="absolute inset-0 bg-[#2E5BFF]/[0.04]" />
  //       <div className="relative z-10 max-w-3xl mx-auto text-center">
  //         <motion.div
  //           initial={{ opacity: 0, scale: 0.95 }}
  //           whileInView={{ opacity: 1, scale: 1 }}
  //           transition={{ duration: 0.6 }}
  //           viewport={{ once: true }}
  //         >
  //           <p className="text-xs text-[#2E5BFF] font-semibold tracking-[0.2em] uppercase mb-6">
  //             The Solution
  //           </p>
  //           <h2 className="text-3xl md:text-4xl font-black tracking-tight mb-6 leading-tight">
  //             Railway-for-Agents, with{" "}
  //             <span className="text-[#2E5BFF]">Hardware-Grade Privacy.</span>
  //           </h2>
  //           <p className="text-white/55 text-lg leading-relaxed">
  //             AETHER wraps Jatevo agents in Intel SGX / AMD SEV Trusted Execution Environments.
  //             Click deploy. Get cryptographic proof your agent ran exactly as programmed —
  //             with zero visibility from the infrastructure layer.
  //           </p>
  //         </motion.div>
  //       </div>
  //     </section>

  //     {/* ── BENTO GRID SPECS ── */}
  //     <section id="specs" className="relative py-28 px-6">
  //       <div className="max-w-5xl mx-auto">
  //         <motion.div
  //           initial={{ opacity: 0, y: 20 }}
  //           whileInView={{ opacity: 1, y: 0 }}
  //           transition={{ duration: 0.6 }}
  //           viewport={{ once: true }}
  //           className="mb-14 text-center"
  //         >
  //           <p className="text-xs text-[#2E5BFF] font-semibold tracking-[0.2em] uppercase mb-4">
  //             Platform Specs
  //           </p>
  //           <h2 className="text-4xl md:text-5xl font-black tracking-tight">
  //             Built for Production. Day One.
  //           </h2>
  //         </motion.div>

  //         {/* Bento: 2-col top, 2-col bottom */}
  //         <div className="grid md:grid-cols-2 gap-4">
  //           <ElectricCard
  //             icon={<Rocket className="w-5 h-5" />}
  //             title="Atomic Deploy"
  //             description="Push to GitHub — your agent goes live in under 30 seconds. Jatevo-native CI/CD with automatic rollback on failure. Zero manual steps, zero infra overhead."
  //             tech="Jatevo-native CI/CD"
  //             delay={0}
  //           />
  //           <ElectricCard
  //             icon={<Shield className="w-5 h-5" />}
  //             title="TEE Isolation"
  //             description="Agents execute inside Intel SGX and AMD SEV enclaves. Models, memory, and logic are encrypted at the silicon level — invisible even to AETHER's infrastructure."
  //             tech="Intel SGX / AMD SEV"
  //             delay={0.1}
  //           />
  //           <ElectricCard
  //             icon={<Zap className="w-5 h-5" />}
  //             title="Plasma Orchestrator"
  //             description="Predictive auto-scaling provisions resources milliseconds before demand spikes. Scale from one agent to ten thousand without touching a config file."
  //             tech="Auto-scaling Agent Clusters"
  //             delay={0.2}
  //           />
  //           <ElectricCard
  //             icon={<FileCheck className="w-5 h-5" />}
  //             title="Verifiable Logs"
  //             description="Every agent decision is backed by a cryptographic execution proof. Audit trails are tamper-evident by construction — compliance and transparency as a first principle."
  //             tech="Cryptographic Execution Proofs"
  //             delay={0.3}
  //           />
  //         </div>
  //       </div>
  //     </section>

  //     {/* ── CTA ── */}
  //     <section className="relative py-32 px-6 overflow-hidden">
  //       <div className="absolute inset-0 overflow-hidden pointer-events-none">
  //         <motion.div
  //           className="absolute inset-0"
  //           animate={{
  //             background: [
  //               "radial-gradient(ellipse 60% 50% at 50% 100%, rgba(46,91,255,0.15) 0%, transparent 70%)",
  //               "radial-gradient(ellipse 70% 60% at 50% 100%, rgba(46,91,255,0.22) 0%, transparent 70%)",
  //               "radial-gradient(ellipse 60% 50% at 50% 100%, rgba(46,91,255,0.15) 0%, transparent 70%)",
  //             ],
  //           }}
  //           transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
  //         />
  //       </div>
  //       <div className="relative z-10 max-w-3xl mx-auto text-center">
  //         <motion.div
  //           initial={{ opacity: 0, y: 30 }}
  //           whileInView={{ opacity: 1, y: 0 }}
  //           transition={{ duration: 0.7 }}
  //           viewport={{ once: true }}
  //         >
  //           <h2 className="text-5xl md:text-6xl font-black tracking-tight mb-6">
  //             Ready to<br />
  //             <span className="text-[#2E5BFF]">Deploy?</span>
  //           </h2>
  //           <p className="text-white/50 text-lg mb-10 max-w-lg mx-auto">
  //             Join the teams building the next generation of confidential AI. Start in minutes, scale to millions.
  //           </p>
  //           <LiquidMetalButton>Deploy Your First Agent</LiquidMetalButton>

  //           <motion.div
  //             initial={{ opacity: 0 }}
  //             whileInView={{ opacity: 1 }}
  //             transition={{ duration: 0.8, delay: 0.3 }}
  //             viewport={{ once: true }}
  //             className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-6 text-sm text-white/35"
  //           >
  //             <span className="flex items-center gap-2">
  //               <Server className="w-3.5 h-3.5" />
  //               No credit card required
  //             </span>
  //             <span className="hidden sm:block w-px h-4 bg-white/15" />
  //             <span className="flex items-center gap-2">
  //               <Shield className="w-3.5 h-3.5" />
  //               SOC 2 Type II certified
  //             </span>
  //             <span className="hidden sm:block w-px h-4 bg-white/15" />
  //             <span className="flex items-center gap-2">
  //               <Lock className="w-3.5 h-3.5" />
  //               Hardware attestation included
  //             </span>
  //           </motion.div>
  //         </motion.div>
  //       </div>
  //     </section>

  //     {/* ── FOOTER ── */}
  //     <footer className="border-t border-white/5 px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
  //       <div className="flex items-center gap-2">
  //         <div className="w-5 h-5 rounded bg-[#2E5BFF] flex items-center justify-center">
  //           <Zap className="w-3 h-3 text-white fill-white" />
  //         </div>
  //         <span className="font-bold text-white/70 text-xs tracking-widest uppercase">AETHER</span>
  //       </div>
  //       <p className="text-white/25 text-xs">
  //         © 2026 AETHER. Confidential AI infrastructure powered by Jatevo + TEE.
  //       </p>
  //     </footer>
  //   </div>
  // );
}
