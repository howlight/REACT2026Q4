import { Link, NavLink } from 'react-router';

import { CartBadge } from '../cart-badge';
import { ThemeToggle } from '../theme-toggle/ThemeToggle';
import logo from './assets/img/sprout.svg';

import styles from './Header.module.css';

export const Header = () => (
  <header className={styles.header}>
    <div className={styles.inner}>
      <Link to="/" className={styles.logo}>
        <img src={logo} alt="Ecobazar logo sprout" />
        Ecobazar
      </Link>
      <nav className={styles.nav}>
        <NavLink
          to="/"
          className={({ isActive }) => {
            return isActive ? `${styles.navLink} ${styles.isActive}` : styles.navLink;
          }}
        >
          Catalog
        </NavLink>
        <NavLink
          to="/about"
          className={({ isActive }) => {
            return isActive ? `${styles.navLink} ${styles.isActive}` : styles.navLink;
          }}
        >
          About
        </NavLink>
      </nav>
      <div className={styles.actions}>
        <ThemeToggle />
        <CartBadge />
      </div>
    </div>
  </header>
);
