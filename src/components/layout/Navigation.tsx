import React from 'react';
import Link from 'next/link';
import { BookOpen, User, Home } from 'lucide-react';
import styles from './Navigation.module.css';

export const Navigation = () => {
  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <div className={styles.logo}>
          <Link href="/">
            Kako Archi
          </Link>
        </div>
        <nav className={styles.nav}>
          <Link href="/" className={styles.navItem}>
            <Home className={styles.icon} size={20} />
            <span className={styles.label}>Accueil</span>
          </Link>
          <Link href="/modules" className={styles.navItem}>
            <BookOpen className={styles.icon} size={20} />
            <span className={styles.label}>Modules</span>
          </Link>
          <Link href="/profil" className={styles.navItem}>
            <User className={styles.icon} size={20} />
            <span className={styles.label}>Profil</span>
          </Link>
        </nav>
      </div>
    </header>
  );
};
