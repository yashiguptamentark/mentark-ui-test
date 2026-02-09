/**
 * Auth Components Entry Point
 *
 * Re-exports all authentication-related components.
 *
 * @example
 * import { AuthProvider, AuthGuard, AuthModal } from "@/components/auth";
 */

export { AuthProvider } from "./AuthProvider";
export { AuthGuard, withAuthGuard } from "./AuthGuard";
export { AuthModal } from "./AuthModal";

export type { AuthGuardProps, WithAuthGuardOptions } from "./AuthGuard";
export type { AuthModalProps, AuthView } from "./AuthModal";
