import type { ReactNode } from "react";
import { Nav } from "../components/Navbar";
import { Footer } from "../components/Footer";
interface MainLayoutProps {
    children: ReactNode;
};

function MainLayout({
    children
}: MainLayoutProps) {
    return (
        <div className="min-h-screen text-[#383838]">
            <Nav />

            {/* Main */}
            <main className="mx-auto min-h-[80vh] w-full max-w-7xl px-6 md:px-10 lg:px-16">
                {children}
            </main>

            <Footer />
        </div>
    );
}

export default MainLayout;