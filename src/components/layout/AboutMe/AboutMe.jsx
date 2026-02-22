import styles from './aboutme.module.css';
import imageProfile from '../../../assets/images/profile.png';
const AboutMe = () => {
  /*
    En esta sección, se incluira información sobre mi persona,

    La sección se compone:
      - Imagen de perfil centrada.
      - Descripción 
  */
  return (
    <section className={styles.aboutMe} id="about" aria-labelledby="about-title">
      <div className={styles.imgContainer}>
        <img
          src={imageProfile}
          alt="Foto de perfil de Pablo Vicente"
          className={styles.profileImage}
          loading="lazy"
          decoding="async"
        />
      </div>
      <h2 className={styles.aboutMeTitle} id="about-title">Sobre mí</h2>
      <p className={styles.aboutMeDescription}>
        Soy un programador Full-Stack apasionado por crear soluciones digitales que resuelvan problemas reales. Me especializo en tecnologías web modernas y disfruto tanto del desarrollo frontend como del backend.
      </p>

      <p className={styles.aboutMeDescription}>
        Actualmente busco mi primera oportunidad laboral en el sector tecnológico, y en paralelo ofrezco servicios freelance de desarrollo web para emprendedores y pequeñas empresas.
      </p>

      <p className={styles.aboutMeDescription}>
        Mi objetivo es seguir creciendo profesionalmente, aprender de equipos con experiencia y contribuir con código limpio, eficiente y bien documentado.
      </p>
    </section>
  )
}

export default AboutMe