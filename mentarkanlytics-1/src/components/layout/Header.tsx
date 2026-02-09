"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter, usePathname } from "next/navigation";
import { Sparkles } from "lucide-react";
import { useAuthModal } from "@/hooks/useAuthModal";
import { useAuthStore, useIsAuthenticated } from "@/store/authStore";
import { useModalStore } from "@/store/modalStore";
import { AuthModal } from "@/components/auth";

interface HeaderProps {
    // Props are no longer needed for dynamic theming, but keeping interface for types if needed
}

export default function Header() {
    const router = useRouter();
    const pathname = usePathname();
    const { openModal, closeModal, isOpen: isAuthModalOpen } = useAuthModal();
    const { authView, openAuthModal, closeAuthModal, setAuthView } = useModalStore();
    const isAuthenticated = useIsAuthenticated();
    const { loading: authLoading } = useAuthStore();

    const scrollToSection = (id: string) => {
        if (pathname !== "/") {
            router.push(`/#${id}`);
            return;
        }
        const element = document.getElementById(id);
        if (element) {
            // Adjust offset for sticky header
            const headerOffset = 80;
            const elementPosition = element.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
            window.scrollTo({
                top: offsetPosition,
                behavior: "smooth",
            });
        }
    };

    const handleSuccess = () => {
        router.refresh();
    };

    const navItems = ["Features", "How It Works", "Pricing", "Blog"];

    return (
        <>
            <div className="sticky top-0 inset-x-0 z-[100] h-16 md:h-20 flex items-center transition-colors duration-300 bg-black/90 backdrop-blur-xl border-b border-white/10">
                <div className="max-w-7xl mx-auto w-full px-4 md:px-6 flex justify-between items-center">
                    {/* Logo Left */}
                    <div className="flex-1 flex items-center gap-2 md:gap-3 cursor-pointer" onClick={() => router.push("/")}>
                        <div className="p-1.5 md:p-2 rounded-lg border bg-gradient-to-br from-[var(--color-electric)]/20 to-[var(--color-cyan)]/20 border-[var(--color-electric)]/30">
                            <Sparkles className="w-4 h-4 md:w-5 md:h-5 text-[var(--color-electric)]" />
                        </div>
                        <span className="text-lg md:text-xl font-bold tracking-wider text-white drop-shadow-[0_0_10px_rgba(255,255,255,0.3)]">
                            MENTARK
                        </span>
                    </div>

                    {/* Desktop Navigation Center Pill */}
                    <nav className="hidden lg:flex items-center gap-1 rounded-full px-2 py-1 transition-all duration-300 bg-white/5 backdrop-blur-md border border-[var(--color-electric)]/30 shadow-[0_0_15px_rgba(129,140,248,0.2)] hover:shadow-[0_0_20px_rgba(129,140,248,0.3)]">
                        {navItems.map((item) => (
                            <button
                                key={item}
                                onClick={() => item === "Blog" ? router.push("/blog") : scrollToSection(item.toLowerCase().replace(/\s+/g, '-'))}
                                className="relative group px-4 py-1.5 text-[10px] font-bold transition-colors tracking-widest text-slate-400 hover:text-white"
                            >
                                {item.toUpperCase()}
                                <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-0 h-[1.5px] bg-[var(--color-electric)] shadow-[0_0_10px_var(--color-electric)] transition-all duration-300 group-hover:w-8" />
                            </button>
                        ))}
                    </nav>

                    {/* Right Group (Auth) */}
                    <div className="flex-1 flex items-center justify-end gap-2 md:gap-4">
                        {!authLoading && (
                            isAuthenticated ? (
                                <button
                                    onClick={() => scrollToSection("two-ways")}
                                    className="px-4 md:px-6 py-2 md:py-2.5 rounded-lg text-[10px] md:text-xs font-bold transition-all border backdrop-blur-md bg-white/5 hover:bg-white/10 text-white border-white/10"
                                >
                                    DASHBOARD
                                </button>
                            ) : (
                                <>
                                    <button
                                        onClick={() => openAuthModal("email-login")}
                                        className="px-3 md:px-5 py-2 md:py-2.5 rounded-lg text-[10px] md:text-xs font-bold transition-all tracking-widest text-white border border-[var(--color-electric)]/30 bg-[var(--color-electric)]/5 hover:bg-[var(--color-electric)]/10 hover:border-[var(--color-electric)] shadow-[0_0_10px_rgba(129,140,248,0.2)] hover:shadow-[0_0_20px_rgba(129,140,248,0.4)]"
                                    >
                                        LOGIN
                                    </button>
                                    <button
                                        onClick={() => openAuthModal("email-signup")}
                                        className="px-4 md:px-6 py-2 md:py-2.5 rounded-lg font-bold transition-all bg-white text-black text-[10px] md:text-xs hover:bg-slate-200 shadow-[0_0_20px_rgba(255,255,255,0.2)]"
                                    >
                                        GET STARTED
                                    </button>
                                </>
                            )
                        )}
                    </div>
                </div>
            </div>

            <AuthModal
                isOpen={isAuthModalOpen}
                onClose={closeAuthModal}
                onSuccess={handleSuccess}
                initialView={authView}
            />
        </>
    );
}
