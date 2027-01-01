"use client";

import Link from "next/link";
import css from "./Header.module.css";
import AuthNavigation from "../AuthNavigation/AuthNavigation";
import Container from "../Container/Container";
import { useState } from "react";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(prev => !prev);
  };
  const closeMenu = () => {
    setIsMenuOpen(false);
  };
  return (
    <header>
      <Container className={css.container}>
        <Link className={css.logo_text} href="/">
          <svg className={css.logo_svg} width="28" height="28">
            <use href="/symbol-defs.svg#ukraine"></use>
          </svg>
          LearnLingo
        </Link>
        <button
          type="button"
          className={css.burger}
          onClick={toggleMenu}
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
        >
          {isMenuOpen ? (
            <svg className={css.close_svg} width="20" height="20">
              <use href="/symbol-defs.svg#close"></use>
            </svg>
          ) : (
            <svg className={css.burger_svg} width="32" height="32">
              <use href="/symbol-defs.svg#burger_btn"></use>
            </svg>
          )}
        </button>
        <nav className={`${css.wrap} ${css.desktopMenu}`}>
          <Link href="/" className={css.link}>
            Home
          </Link>
          <Link href="/teachers" className={css.link}>
            Teachers
          </Link>
        </nav>
        <nav className={css.desktopMenu}>
          <AuthNavigation onClick={closeMenu} />
        </nav>
      </Container>

      {isMenuOpen && (
        <Container className={css.mobile_container}>
          <nav
            className={`${css.wrap} ${css.mobileMenu}`}
            aria-hidden={!isMenuOpen}
          >
            <Link href="/" className={css.link} onClick={closeMenu}>
              Home
            </Link>
            <Link href="/teachers" className={css.link} onClick={closeMenu}>
              Teachers
            </Link>
            <AuthNavigation onClick={closeMenu} />
          </nav>
        </Container>
      )}
    </header>
  );
}
