import { HiOutlineExternalLink } from "react-icons/hi";
import { FaGithub } from "react-icons/fa";
import { PROJECTS_DATA } from "../../../data/projects";
import styles from "./projects.module.css";

const Projects = () => {
  return (
    <section className={styles.projectsSection} id="projects" aria-labelledby="projects-title">
      <h2 className={styles.title} id="projects-title">Proyectos Destacados</h2>
      <p className={styles.description}>
        Una selección de proyectos que demuestran mis habilidades y enfoque técnico.
      </p>

      <div className={styles.projectsGrid}>
        {PROJECTS_DATA.map((project) => (
          <article className={styles.projectCard} key={project.name}>
            <img
              src={project.image}
              alt={project.name}
              className={styles.projectImage}
              loading="lazy"
              decoding="async"
            />

            <div className={styles.projectContent}>
              <h3 className={styles.projectName}>{project.name}</h3>
              <p className={styles.projectDescription}>{project.description}</p>

              <ul className={styles.techList} aria-label={`Tecnologías de ${project.name}`}>
                {project.technologies.map((technology) => (
                  <li className={styles.techItem} key={technology}>{technology}</li>
                ))}
              </ul>

              <div className={styles.actions}>

                <a href={project.demoUrl || "#"} className={`${styles.actionButton} ${styles.demoButton} ${project.demoUrl ? "" : styles.hide} `} target="_blank" rel="noopener noreferrer">
                  <HiOutlineExternalLink aria-hidden="true" /> Demo
                </a>
                <a href={project.codeUrl || "#"} className={`${styles.actionButton} ${styles.codeButton} ${project.codeUrl ? "" : styles.hide} `} target="_blank" rel="noopener noreferrer">
                  <FaGithub aria-hidden="true" /> Código
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Projects
