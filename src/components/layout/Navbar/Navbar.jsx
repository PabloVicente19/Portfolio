import { FaBars } from "react-icons/fa"
import styles from "./navbar.module.css"
import { MdClose } from "react-icons/md"
import { useState } from "react"


const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false)

  const toggleMenu = () => {
    setMenuOpen(!menuOpen)
  }


  return (
    <nav className={styles.navbar} role="navigation" aria-label="Menú de navegación">
      <a href="#home" className={styles.navbarLogo}>Pablo Vicente</a>

      <button className={styles.burgerMenuContent} onClick={toggleMenu} aria-controls="navbar-list" aria-expanded={menuOpen} aria-label="abrir o cerrar menu">
        <FaBars className={`${styles.burgerMenu} ${menuOpen ? styles.menuHide : ""}`} aria-hidden="true" />
        <MdClose className={`${styles.closeMenu} ${menuOpen ? "" : styles.menuHide}`} aria-hidden="true" />
      </button>

      <ul className={`${styles.navbarList} ${menuOpen ? "" : styles.hide}`} id="navbar-list" >
        <li className={styles.navbarItem}><a href="#home" className={styles.navbarLink}>Inicio</a></li>
        <li className={styles.navbarItem}><a href="#about" className={styles.navbarLink}>Sobre mí</a></li>
        <li className={styles.navbarItem}><a href="#skills" className={styles.navbarLink}>Habilidades</a></li>
        <li className={styles.navbarItem}><a href="#projects" className={styles.navbarLink}>Proyectos</a></li>
        <li className={styles.navbarItem}><a href="#services" className={styles.navbarLink}>Servicios</a></li>
        <li className={styles.navbarItem}><a href="#contact" className={styles.navbarLink}>Contacto</a></li>
      </ul>
    </nav>
  )
}

export default Navbar