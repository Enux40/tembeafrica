import { Link, useLocation } from "react-router";
import classNames from "classnames";
import styles from "./header.module.css";

export function Header() {
  const location = useLocation();

  const isActive = (path: string) => {
    return location.pathname === path;
  };

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <Link to="/" className={styles.logo}>
          <div className={styles.logoText}>
            TEMBE<span className={styles.logoAccent}>AFRICA</span>
          </div>
        </Link>
        <nav className={styles.nav}>
          <Link to="/" className={classNames(styles.navLink, { [styles.active]: isActive("/") })}>
            Plan
          </Link>
          <Link to="/explore" className={classNames(styles.navLink, { [styles.active]: isActive("/explore") })}>
            Explore
          </Link>
          <Link to="/itinerary" className={classNames(styles.navLink, { [styles.active]: isActive("/itinerary") })}>
            Itinerary
          </Link>
          <Link to="/about" className={classNames(styles.navLink, { [styles.active]: isActive("/about") })}>
            About
          </Link>
        </nav>
      </div>
    </header>
  );
}
