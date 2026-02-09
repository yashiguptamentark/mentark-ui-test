"use client";

import { usePathname } from "next/navigation";
import Header from "./Header";
import { Footer } from "./Footer";
import { CourseLayoutWhite } from "./CourseLayoutWhite";

export default function ConditionalLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const pathname = usePathname();

    // Define paths where Header and Footer should be visible
    const shouldShow =
        pathname === "/" ||
        pathname.startsWith("/blog") ||
        pathname.startsWith("/legal") ||
        pathname.startsWith("/sentry-example-page");

    // Courses visual mode separation
    if (pathname.startsWith("/courses")) {
        return <CourseLayoutWhite>{children}</CourseLayoutWhite>;
    }

    return (
        <div className="flex flex-col min-h-screen">
            {shouldShow && <Header />}
            <main className="flex-grow">{children}</main>
            {shouldShow && <Footer />}
        </div>
    );
}
