import { Link } from 'react-router-dom';
import styles from './style.module.css';
import TypingEffect from '../../components/TypingEffect';

export default function HomePage() {
    return (
        <div className={styles.container}>
            <nav className={styles.nav}>
                <div className={styles.navLinks}>
                    <Link to="/docs" className={styles.navLink}>Docs</Link>
                    <Link to="/about" className={styles.navLink}>About</Link>
                    <Link to="/tutorial" className={styles.navLink}>Tutorial</Link>
                </div>
            </nav>

            <div className={styles.hero}>
                <img
                    src="/support-io_labs-logo.png"
                    alt="Support.io Labs Logo"
                    className={styles.mainLogo}
                />
                <TypingEffect
                    text="Next-level tools for learning DevOps"
                    speed={50}
                    className={styles.subtitle}
                />

                <div className={styles.actions}>
                    <Link to="/tracks" className={styles.ctaButton}>
                        Start exploring
                    </Link>
                </div>
            </div>
        </div>
    );
}
