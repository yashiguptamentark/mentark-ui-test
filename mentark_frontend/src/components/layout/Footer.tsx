"use client";

import { Sparkles, Twitter, Linkedin, Facebook, Mail } from "lucide-react";
import { useRouter } from "next/navigation";
import { SecurityGrid } from "./Backgrounds";
import { motion } from "framer-motion";

export const Footer = () => {
    const router = useRouter();

    const scrollToSection = (id: string) => {
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: "smooth" });
        } else {
            router.push(`/#${id}`);
        }
    };

    return (
        <footer className="bg-black border-t border-[var(--color-border)]/30 py-16 px-6 relative overflow-hidden">
            <SecurityGrid />
            <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[var(--color-electric)] to-transparent" />

            <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-12 text-sm text-slate-400">
                <div className="space-y-6">
                    <div className="flex items-center gap-2 text-white font-bold text-xl tracking-wider cursor-pointer" onClick={() => router.push("/")}>
                        <Sparkles size={20} className="text-[var(--color-electric)]" /> MENTARK
                    </div>
                    <p className="leading-relaxed">Data-driven clarity for human futures. Simulation, not speculation.</p>
                    <div className="pt-4 text-[10px] opacity-50 font-mono">
                        SYSTEM ID: MK-2026-X <br />
                        STATUS: OPTIMAL
                    </div>
                </div>

                <div>
                    <h4 className="text-white mb-6 font-bold text-lg uppercase tracking-widest text-xs">Quick Links</h4>
                    <ul className="space-y-4">
                        <li><button onClick={() => scrollToSection("features")} className="hover:text-[var(--color-electric)] hover:translate-x-2 transition-transform inline-block text-left w-full text-[10px] font-bold tracking-widest uppercase">Features</button></li>
                        <li><button onClick={() => scrollToSection("how-it-works")} className="hover:text-[var(--color-electric)] hover:translate-x-2 transition-transform inline-block text-left w-full text-[10px] font-bold tracking-widest uppercase">How It Works</button></li>
                        <li><button onClick={() => scrollToSection("pricing")} className="hover:text-[var(--color-electric)] hover:translate-x-2 transition-transform inline-block text-left w-full text-[10px] font-bold tracking-widest uppercase">Pricing</button></li>
                        <li><button onClick={() => router.push("/blog")} className="hover:text-[var(--color-electric)] hover:translate-x-2 transition-transform inline-block text-left w-full text-[10px] font-bold tracking-widest uppercase text-white font-black">Blog</button></li>
                    </ul>
                </div>

                <div>
                    <h4 className="text-white mb-6 font-bold text-lg uppercase tracking-widest text-xs">Legal</h4>
                    <ul className="space-y-4">
                        <li><a href="/legal/privacy-policy" className="hover:text-[var(--color-electric)] hover:translate-x-2 transition-transform inline-block text-[10px] font-bold tracking-widest uppercase">Privacy Policy</a></li>
                        <li><a href="/legal/terms-of-service" className="hover:text-[var(--color-electric)] hover:translate-x-2 transition-transform inline-block text-[10px] font-bold tracking-widest uppercase">Terms of Service</a></li>
                        <li><a href="/legal/refund-policy" className="hover:text-[var(--color-electric)] hover:translate-x-2 transition-transform inline-block text-[10px] font-bold tracking-widest uppercase">Refund Policy</a></li>
                        <li><a href="/legal/disclaimer" className="hover:text-[var(--color-electric)] hover:translate-x-2 transition-transform inline-block text-[10px] font-bold tracking-widest uppercase">Disclaimer</a></li>
                        <li><a href="/legal/cookie-policy" className="hover:text-[var(--color-electric)] hover:translate-x-2 transition-transform inline-block text-[10px] font-bold tracking-widest uppercase">Cookie Policy</a></li>
                    </ul>
                </div>

                <div>
                    <h4 className="text-white mb-6 font-bold text-lg uppercase tracking-widest text-xs">Connect</h4>
                    <div className="flex gap-4 mb-6">
                        <a href="https://twitter.com" target="_blank" rel="noopener noreferrer"><Twitter size={20} className="hover:text-[var(--color-electric)] cursor-pointer transition-colors hover:scale-110" /></a>
                        <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer"><Linkedin size={20} className="hover:text-[var(--color-electric)] cursor-pointer transition-colors hover:scale-110" /></a>
                        <a href="https://facebook.com" target="_blank" rel="noopener noreferrer"><Facebook size={20} className="hover:text-[var(--color-electric)] cursor-pointer transition-colors hover:scale-110" /></a>
                        <a href="mailto:contact@mentark.com"><Mail size={20} className="hover:text-[var(--color-electric)] cursor-pointer transition-colors hover:scale-110" /></a>
                    </div>
                    <p className="text-[10px] font-bold uppercase tracking-widest mb-4">Subscribe to our secure frequency.</p>
                    <div className="mt-4 flex gap-2">
                        <input type="email" placeholder="EMAIL ADDRESS" className="bg-white/5 border border-white/10 rounded px-3 py-2 text-[10px] w-full focus:outline-none focus:border-[var(--color-electric)] text-white tracking-widest" />
                        <button className="px-4 py-2 bg-[var(--color-electric)] text-white text-[10px] font-black rounded hover:bg-[var(--color-violet)] transition-colors uppercase tracking-[0.2em]">JOIN</button>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-[var(--color-border)]/20 flex flex-col md:flex-row justify-between items-center text-[10px] opacity-60 relative overflow-hidden p-4 rounded-xl group/copyright">
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[var(--color-electric)]/10 to-transparent -translate-x-full group-hover/copyright:animate-[shimmer_2s_infinite]" />
                <motion.div
                    className="absolute bottom-0 left-0 h-[1px] bg-[var(--color-cyan)] shadow-[0_0_10px_var(--color-cyan)]"
                    animate={{ width: ["0%", "100%", "0%"], left: ["0%", "0%", "100%"] }}
                    transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                />
                <p className="flex items-center gap-2 z-10 font-bold tracking-widest uppercase">
                    <span className="w-2 h-2 bg-[var(--color-success)] rounded-full animate-pulse" />
                    © 2026 MENTARK SYSTEMS. ALL RIGHTS RESERVED.
                </p>
                <p className="z-10 font-mono tracking-[0.3em] text-[var(--color-electric)] font-bold">DESIGNED FOR THE NEXT ERA.</p>
            </div>
        </footer>
    );
};
