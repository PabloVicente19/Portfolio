import { FaGithub, FaLinkedinIn } from "react-icons/fa"
import styles from "./footer.module.css"

const Footer = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className={styles.footer} aria-label="Pie de página">
      <div className={styles.footerInner}>
        <p className={styles.copyright}>© {currentYear} Pablo Vicente. Todos los derechos reservados.</p>

        <ul className={styles.socialList} aria-label="Redes sociales">
          <li>
            <a
              href="https://github.com/PabloVicente19"
              target="_blank"
              rel="noreferrer"
              className={styles.socialLink}
              aria-label="GitHub"
            >
              <FaGithub aria-hidden="true" />
            </a>
          </li>
          <li>
            <a
              href="https://www.linkedin.com/in/pablo-martin-vicente/"
              target="_blank"
              rel="noreferrer"
              className={styles.socialLink}
              aria-label="LinkedIn"
            >
              <FaLinkedinIn aria-hidden="true" />
            </a>
          </li>
        </ul>
      </div>
    </footer>
  )
}

export default Footer