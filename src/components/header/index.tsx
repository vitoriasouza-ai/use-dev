import { useState } from "react";
import styles from "./header.module.css";

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  function handleMenu(){
    setMenuOpen(!menuOpen);
  }
  function closeMenu(){
    setMenuOpen(false);
  }

  return (
    <header className={styles.header}>
      <button
        type="button"
        className={styles.menuButton}
        onClick={handleMenu}
        aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
        aria-expanded={menuOpen}
        aria-controls="mobile-menu"
      >
        <span></span>
        <span></span>
        <span></span>
      </button>

      <a href="#" title="Página inicial">
        <img src="/logo.svg" alt="logo" className={styles.logo} />
      </a>

      <nav className={`${styles.navItens} ${styles.navAbout}`}>
        <a className={styles.item} href="#" title="Home">
          Sobre Nós
        </a>
      </nav>
      
      <div className={styles.search}>
        <input
          id="search"
          className={styles.searchInput}
          type="text"
          placeholder="O que você procura?"
        />
        <button type="button">
          <img src="/icons/search.svg" alt="Pesquisar" />
        </button>
      </div>
      
      <nav className={`${styles.navItens} ${styles.navActions}`}>
        <a className={styles.item} href="#" title="">
          Login
        </a>
        
        <a className={styles.item} href="#" title="Perfil">
          <img src="/icons/perfil.svg" alt="perfil" />
        </a>
        
        <a className={styles.item} href="#" title="Carrinho">
          <img src="/icons/carrinho.svg" alt="carrinho" />
        </a>
      </nav>

      
      <nav
        id="mobile-menu"
        className={`${styles.mobileMenu} ${
          menuOpen ? styles.mobileMenuOpen : ""
        }`}
        aria-hidden={!menuOpen}
        inert={!menuOpen}>
          <a href="#" onClick={closeMenu}>
          Sobre Nós
        </a>
        </nav>
      
    </header>
  );
}
