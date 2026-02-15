import { useState, useRef } from "react";
import { NavLink, Outlet } from "react-router-dom";
import { useTheme } from "../ThemeProvider";
import { Menu, User, Sun, Moon, Laptop } from 'lucide-react';
import Sidebar from "../Sidebar";

export default function Layout() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const { theme, setTheme } = useTheme();
    const menuRef = useRef<HTMLDivElement>(null);

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    const themeIcons = {
        light: <Sun size={20} />,
        dark: <Moon size={20} />,
        system: <Laptop size={20} />,
    };

    return (
        <div className="flex bg-page min-h-screen">
            {/* Header - Fixed top */}
            <header className="fixed top-0 left-0 right-0 h-[60px] bg-navy border-b border-border-subtle z-[100] flex items-center justify-between px-5 shadow-sm">
                <div className="flex items-center gap-4">
                    <button
                        onClick={toggleMenu}
                        className="md:hidden bg-transparent border-none text-text-primary cursor-pointer p-1.5 rounded flex items-center justify-center hover:bg-white/10 transition-colors"
                        title="Open menu"
                        aria-label="Abrir menu"
                    >
                        <Menu size={24} />
                    </button>
                    <NavLink to="/" className="flex items-center gap-2.5 no-underline text-text-primary" title="Home">
                        <img src="/support-io_labs-logo.png" alt="Support.io_labs Logo" className="h-[40px] w-auto object-contain" />
                    </NavLink>
                </div>

                <div className="flex items-center gap-4">
                    <NavLink
                        to="/profile"
                        className={({ isActive }) => `flex items-center justify-start gap-2.5 px-3 py-2 rounded text-text-secondary no-underline text-base transition-all duration-200 hover:bg-input hover:text-text-primary ${isActive ? "font-semibold text-color-electric-blue bg-color-electric-blue/10" : ""}`}
                        title="Profile"
                    >
                        <User size={20} />
                    </NavLink>
                </div>
            </header>

            {/* Sidebar Component */}
            <Sidebar
                isOpen={isMenuOpen}
                toggleMenu={toggleMenu}
                theme={theme}
                setTheme={setTheme as (theme: string) => void}
                themeIcons={themeIcons}
                menuRef={menuRef as React.RefObject<HTMLDivElement>}
            />

            {/* Main Content Area */}
            <main className="flex-1 pt-[60px] md:pl-[260px] transition-all duration-300 relative">
                <div className="p-5 md:p-8 w-full max-w-7xl mx-auto overflow-x-hidden">
                    <Outlet />
                </div>
            </main>
        </div>
    );
}