import { useState, useEffect, useRef, type RefObject } from "react";
import { NavLink, Outlet, useLocation } from "react-router-dom";
// Assumindo que este hook existe no seu projeto
import { useTheme } from "../ThemeProvider";
import styles from "./style.module.css";
// Importações corrigidas do lucide-react (removeu o sufixo 'Icon' que não existe por padrão)
import { Menu, User, Sun, Moon, Laptop } from 'lucide-react';
// Assumindo que este componente existe no seu projeto
import LayoutDropdownMenu from "../LayoutDropdownMenu";

export default function Layout() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    // Assumindo que o ThemeProvider fornece essas propriedades
    const { theme, setTheme } = useTheme();
    const location = useLocation();
    const menuRef = useRef<HTMLDivElement>(null);

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    // Mapeamento de ícones para o componente filho (DropdownMenu)
    const themeIcons = {
        light: <Sun size={20} />,
        dark: <Moon size={20} />,
        system: <Laptop size={20} />,
    };

    // Fecha o menu sempre que a rota mudar
    useEffect(() => {
        setIsMenuOpen(false);
    }, [location]);

    // Fecha o menu se clicar fora dele
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            // Se o menu existe e o clique não foi dentro dele, fecha.
            if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
                // Verifica também se o clique não foi no próprio botão de abrir o menu (opcional, dependendo da estrutura do Dropdown)
                setIsMenuOpen(false);
            }
        };

        if (isMenuOpen) {
            document.addEventListener("mousedown", handleClickOutside);
        }

        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [isMenuOpen, menuRef]); // Adicionado isMenuOpen às dependências para otimizar os listeners


    return (
        <div className={styles.wrapper}>
            <header className={styles.header}>
                <div className={styles.headerLeft}>
                    <button onClick={toggleMenu} className={styles.menuButton} title="Open menu" aria-label="Abrir menu">
                        <Menu size={24} />
                    </button>
                    <NavLink to="/" className={styles.logoLink} title="Home">
                        <img src="/support-io_labs-logo.png" alt="Support.io_labs Logo" className={styles.logo} />
                    </NavLink>
                </div>

                <div className={styles.headerRight}>
                    {/* NavLink para o perfil com tratamento de classe ativa */}
                    <NavLink
                        to="/profile"
                        className={({ isActive }) => `${styles.navLink} ${isActive ? styles.activeLink : ""}`}
                        title="Profile"
                    >
                        <User size={20} />
                        <span className={styles.profileText}>User Profile</span>
                    </NavLink>
                </div>
            </header>

            {/* Componente do Menu Dropdown (importado externamente) */}
            <LayoutDropdownMenu
                isMenuOpen={isMenuOpen}
                toggleMenu={toggleMenu}
                theme={theme}
                setTheme={setTheme as (theme: string) => void}
                themeIcons={themeIcons}
                menuRef={menuRef as RefObject<HTMLDivElement>}
            />

            {/* Área principal de conteúdo onde as rotas filhas serão renderizadas */}
            <main className={styles.content}>
                <Outlet />
            </main>
        </div>
    );
}