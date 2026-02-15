import React, { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import { LayoutDashboard, Book, X, BookOpenText, Map, Code, Earth } from 'lucide-react';
import { api } from "../../services/api";
import type { Track } from "../../types";

interface SidebarProps {
    isOpen: boolean;
    toggleMenu: () => void;
    theme: string;
    setTheme: (theme: string) => void;
    themeIcons: {
        light: React.ReactNode;
        dark: React.ReactNode;
        system: React.ReactNode;
    };
    menuRef: React.RefObject<HTMLDivElement>;
}

const Sidebar: React.FC<SidebarProps> = ({
    isOpen,
    toggleMenu,
    theme,
    setTheme,
    themeIcons,
    menuRef,
}) => {
    const [tracks, setTracks] = useState<Track[]>([]);

    useEffect(() => {
        // Always fetch tracks for sidebar since it might be persistent
        api.getTracks().then(setTracks);
    }, []);

    const navLinkClass = ({ isActive }: { isActive: boolean }) =>
        `flex items-center gap-3 px-3 py-2.5 rounded-md text-text-secondary transition-colors duration-200 text-sm hover:bg-white/5 hover:text-text-primary ${isActive ? "bg-primary/10 text-primary font-medium hover:bg-primary/20" : ""
        }`;

    return (
        <>
            {/* Mobile Overlay Backdrop */}
            <div
                className={`fixed inset-0 bg-black/50 backdrop-blur-[2px] z-[190] transition-opacity duration-300 md:hidden ${isOpen ? "opacity-100 visible" : "opacity-0 invisible pointer-events-none"
                    }`}
                onClick={toggleMenu}
            />

            <aside
                className={`fixed top-[60px] left-0 bottom-0 w-[260px] bg-page border-r border-border-subtle flex flex-col z-50 transition-transform duration-300 overflow-y-auto md:translate-x-0 ${isOpen ? "translate-x-0" : "-translate-x-full"
                    }`}
                ref={menuRef}
            >
                <div className="p-0">
                    {/* Only show close button on mobile/when it's acting as a drawer */}
                    <div className="md:hidden flex p-5 justify-between items-center border-b border-border-subtle">
                        <span className="text-lg font-bold text-text-primary">Menu</span>
                        <button onClick={toggleMenu} className="bg-transparent border-none text-text-secondary cursor-pointer flex items-center justify-center p-1" title="Close menu">
                            <X size={24} />
                        </button>
                    </div>
                </div>

                <nav className="flex-1 p-5 pt-5">
                    <ul className="list-none p-0 m-0 space-y-1">
                        <li>
                            <NavLink to="/dashboard" className={navLinkClass} onClick={() => isOpen && toggleMenu()}>
                                <LayoutDashboard size={20} />
                                <span>Dashboard</span>
                            </NavLink>
                        </li>
                        <li>
                            <NavLink to="/tracks" className={navLinkClass} onClick={() => isOpen && toggleMenu()}>
                                <Map size={20} />
                                <span>Trilhas</span>
                            </NavLink>
                        </li>
                        <li>
                            <NavLink to="/labs" className={navLinkClass} onClick={() => isOpen && toggleMenu()}>
                                <BookOpenText size={20} />
                                <span>Todos os Labs</span>
                            </NavLink>
                        </li>
                        <li>
                            <NavLink to="/docs" className={navLinkClass} onClick={() => isOpen && toggleMenu()}>
                                <Book size={20} />
                                <span>Documentação</span>
                            </NavLink>
                        </li>
                        <li>
                            <NavLink to="/tutorial" className={navLinkClass} onClick={() => isOpen && toggleMenu()}>
                                <Earth size={20} />
                                <span>Tutorial</span>
                            </NavLink>
                        </li>
                        <li>
                            <NavLink to="/about" className={navLinkClass} onClick={() => isOpen && toggleMenu()}>
                                <Code size={20} />
                                <span>Sobre</span>
                            </NavLink>
                        </li>

                        {/* Dynamic Tracks/Labs Section */}
                        {tracks.length > 0 && (
                            <li className="mt-5 mb-2.5 px-3 text-xs uppercase tracking-wider text-text-secondary font-semibold">Meus Cursos</li>
                        )}

                        {tracks.map(track => (
                            <li key={track.id}>
                                <NavLink to={`/tracks/${track.id}`} className={navLinkClass} onClick={() => isOpen && toggleMenu()}>
                                    <div className="flex flex-col gap-1">
                                        <span>{track.title}</span>
                                        <span className="text-xs text-text-secondary">
                                            {track.labs?.length || 0} Labs
                                        </span>
                                    </div>
                                </NavLink>
                            </li>
                        ))}

                    </ul>
                </nav>

                <div className="p-5 border-t border-border-subtle bg-black/10">
                    <div className="theme-switcher">
                        <p className="text-sm text-text-secondary mb-2.5">Theme</p>
                        <div className="flex bg-black/20 p-1 rounded-md">
                            <button
                                onClick={() => setTheme('light')}
                                className={`flex-1 bg-transparent border-none text-text-secondary p-1.5 rounded cursor-pointer flex justify-center transition-all duration-200 hover:text-text-primary ${theme === 'light' ? 'bg-primary text-white shadow-sm' : ''}`}
                                title="Light theme"
                            >
                                {themeIcons.light}
                            </button>
                            <button
                                onClick={() => setTheme('dark')}
                                className={`flex-1 bg-transparent border-none text-text-secondary p-1.5 rounded cursor-pointer flex justify-center transition-all duration-200 hover:text-text-primary ${theme === 'dark' ? 'bg-primary text-white shadow-sm' : ''}`}
                                title="Dark theme"
                            >
                                {themeIcons.dark}
                            </button>
                            <button
                                onClick={() => setTheme('system')}
                                className={`flex-1 bg-transparent border-none text-text-secondary p-1.5 rounded cursor-pointer flex justify-center transition-all duration-200 hover:text-text-primary ${theme === 'system' ? 'bg-primary text-white shadow-sm' : ''}`}
                                title="System theme"
                            >
                                {themeIcons.system}
                            </button>
                        </div>
                    </div>
                </div>
            </aside>
        </>
    );
};

export default Sidebar;
