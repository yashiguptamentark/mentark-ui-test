import { create } from "zustand";
import { AuthView } from "@/components/auth/AuthModal";

interface ModalState {
    isAuthModalOpen: boolean;
    authView: AuthView;
    openAuthModal: (view?: AuthView) => void;
    closeAuthModal: () => void;
    setAuthView: (view: AuthView) => void;
}

export const useModalStore = create<ModalState>((set) => ({
    isAuthModalOpen: false,
    authView: "main",
    openAuthModal: (view = "main") => set({ isAuthModalOpen: true, authView: view }),
    closeAuthModal: () => set({ isAuthModalOpen: false, authView: "main" }),
    setAuthView: (view) => set({ authView: view }),
}));
