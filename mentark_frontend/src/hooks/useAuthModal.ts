/**
 * useAuthModal Hook
 *
 * Custom hook for managing the auth modal state and protected navigation.
 * Use this hook to show the auth modal before navigating to protected routes.
 *
 * @module hooks/useAuthModal
 */

"use client";

import { useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/store/authStore";
import { useModalStore } from "@/store/modalStore";

interface UseAuthModalOptions {
  /** Route to navigate to after successful authentication */
  redirectTo?: string;
  /** Whether to require email verification for email auth users */
  requireEmailVerification?: boolean;
}

interface UseAuthModalReturn {
  /** Whether the auth modal is open */
  isOpen: boolean;
  /** Open the auth modal */
  openModal: () => void;
  /** Close the auth modal */
  closeModal: () => void;
  /** Handle successful authentication */
  handleSuccess: () => void;
  /** Check auth and either navigate or show modal */
  requireAuth: (destination: string) => void;
  /** The pending destination after auth */
  pendingDestination: string | null;
}

/**
 * Hook for managing auth modal state and protected navigation.
 *
 * @example
 * // Basic usage
 * const { isOpen, openModal, closeModal, handleSuccess, requireAuth } = useAuthModal();
 *
 * // Protect a navigation action
 * <button onClick={() => requireAuth("/dashboard")}>
 *   Go to Dashboard
 * </button>
 *
 * // Render the modal
 * <AuthModal
 *   isOpen={isOpen}
 *   onClose={closeModal}
 *   onSuccess={handleSuccess}
 * />
 */
export function useAuthModal(options: UseAuthModalOptions = {}): UseAuthModalReturn {
  const { requireEmailVerification = false } = options;

  const { isAuthModalOpen: isOpen, openAuthModal, closeAuthModal, setAuthView } = useModalStore();
  const [pendingDestination, setPendingDestination] = useState<string | null>(null);

  const router = useRouter();
  const { user, emailVerified, loading } = useAuthStore();

  const openModal = useCallback(() => {
    openAuthModal("main");
  }, [openAuthModal]);

  const closeModal = useCallback(() => {
    closeAuthModal();
    setPendingDestination(null);
  }, [closeAuthModal]);

  const handleSuccess = useCallback(() => {
    if (pendingDestination) {
      router.push(pendingDestination);
      setPendingDestination(null);
    }
    closeAuthModal();
  }, [pendingDestination, router, closeAuthModal]);

  /**
   * Check if user is authenticated and either navigate or show modal.
   * If authenticated, navigates directly. If not, shows modal and stores destination.
   */
  const requireAuth = useCallback(
    (destination: string) => {
      // Still loading auth state
      if (loading) {
        setPendingDestination(destination);
        return;
      }

      // User is authenticated
      if (user) {
        // Check email verification if required
        if (requireEmailVerification && !emailVerified) {
          setPendingDestination(destination);
          openAuthModal("main");
          return;
        }

        // Navigate directly
        router.push(destination);
        return;
      }

      // User is not authenticated - show modal
      setPendingDestination(destination);
      openAuthModal("main");
    },
    [user, emailVerified, loading, requireEmailVerification, router, openAuthModal]
  );

  return {
    isOpen,
    openModal,
    closeModal,
    handleSuccess,
    requireAuth,
    pendingDestination,
  };
}


export default useAuthModal;
