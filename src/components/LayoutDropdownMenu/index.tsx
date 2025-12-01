import React, { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import styles from "./style.module.css";
import { LayoutDashboard, Book, X, PlusSquare, Map } from 'lucide-react';
import { api } from "../../services/api";
import type { Track } from "../../types";

interface LayoutDropdownMenuProps {
  isMenuOpen: boolean;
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

const LayoutDropdownMenu: React.FC<LayoutDropdownMenuProps> = ({
  isMenuOpen,
  toggleMenu,
  theme,
  setTheme,
  themeIcons,
  menuRef,
}) => {
  const [tracks, setTracks] = useState<Track[]>([]);

  useEffect(() => {
    if (isMenuOpen) {
      api.getTracks().then(setTracks);
    }
  }, [isMenuOpen]);

  if (!isMenuOpen) {
    return null;
  }

  return (
    <div className={styles.dropdownMenu} ref={menuRef}>
      <div className={styles.dropdownHeader}>
        <span className={styles.dropdownTitle}>Menu</span>
        <button onClick={toggleMenu} className={styles.closeButton} title="Close menu">
          <X size={24} />
        </button>
      </div>
      <nav className={styles.nav}>
        <ul>
          <li>
            <NavLink to="/dashboard" className={({ isActive }) => `${styles.navLink} ${isActive ? styles.activeLink : ""}`} onClick={toggleMenu}>
              <LayoutDashboard size={20} />
              <span>Dashboard</span>
            </NavLink>
          </li>
          <li>
            <NavLink to="/tracks" className={({ isActive }) => `${styles.navLink} ${isActive ? styles.activeLink : ""}`} onClick={toggleMenu}>
              <Map size={20} />
              <span>Trilhas</span>
            </NavLink>
          </li>
          <li>
            <NavLink to="/labs" className={({ isActive }) => `${styles.navLink} ${isActive ? styles.activeLink : ""}`} onClick={toggleMenu}>
              <Book size={20} />
              <span>Todos os Labs</span>
            </NavLink>
          </li>
          <li>
            <NavLink to="/docs" className={({ isActive }) => `${styles.navLink} ${isActive ? styles.activeLink : ""}`} onClick={toggleMenu}>
              <Book size={20} />
              <span>Documentação</span>
            </NavLink>
          </li>
          <li>
            <NavLink to="/tutorial" className={({ isActive }) => `${styles.navLink} ${isActive ? styles.activeLink : ""}`} onClick={toggleMenu}>
              <Book size={20} />
              <span>Tutorial</span>
            </NavLink>
          </li>
          <li>
            <NavLink to="/about" className={({ isActive }) => `${styles.navLink} ${isActive ? styles.activeLink : ""}`} onClick={toggleMenu}>
              <Book size={20} />
              <span>Sobre</span>
            </NavLink>
          </li>

          {/* Dynamic Tracks/Labs Section */}
          {tracks.length > 0 && (
            <li className={styles.sectionTitle}>Meus Cursos</li>
          )}

          {tracks.map(track => (
            <li key={track.id}>
              <NavLink to={`/tracks/${track.id}`} className={({ isActive }) => `${styles.navLink} ${isActive ? styles.activeLink : ""}`} onClick={toggleMenu}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  <span>{track.title}</span>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    {track.labs?.length || 0} Labs
                  </span>
                </div>
              </NavLink>
            </li>
          ))}

        </ul>
      </nav>
      <div className={styles.themeSwitcher}>
        <p className={styles.themeSwitcherTitle}>Theme</p>
        <div className={styles.themeButtons}>
          <button onClick={() => setTheme('light')} className={theme === 'light' ? styles.activeTheme : ''} title="Light theme">{themeIcons.light}</button>
          <button onClick={() => setTheme('dark')} className={theme === 'dark' ? styles.activeTheme : ''} title="Dark theme">{themeIcons.dark}</button>
          <button onClick={() => setTheme('system')} className={theme === 'system' ? styles.activeTheme : ''} title="System theme">{themeIcons.system}</button>
        </div>
      </div>
    </div>
  );
};

export default LayoutDropdownMenu;
