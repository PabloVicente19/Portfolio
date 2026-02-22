import { MdOutlineMailOutline } from 'react-icons/md';
import styles from './hero.module.css';
import { FaArrowDown } from 'react-icons/fa';

const Hero = () => {
  return (
    <section className={styles.hero} id="home">
      <h1 className={styles.title}>Hola, soy <span className={styles.highlight}>Pablo Vicente</span></h1>
      <h2 className={styles.subtitle}>Programador full stack</h2>
      <p className={styles.description}>Desarrollo aplicaciones web y de escritorio. Mi objetivo es crear soluciones innovadoras que ayuden a las personas y empresas a automatizar tareas y mejorar su eficiencia.</p>

      <div className={styles.buttons}>
        <a className={styles.button} href="#projects"> <FaArrowDown aria-hidden="true" /> Ver proyectos</a>
        <a className={styles.button} href="#contact"> <MdOutlineMailOutline aria-hidden="true" /> Contacto </a>
      </div>
    </section>
  )
}

export default Hero