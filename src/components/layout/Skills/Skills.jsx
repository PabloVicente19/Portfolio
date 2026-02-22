import Card from "../../ui/Card/Card";
import SkillCard from "../../ui/SkillCard/SkillCard";
import { SKILLS_DATA } from "../../../data/skillsData";
import styles from "./skills.module.css";

const Skills = () => {
  return (
    <section className={styles.skillsSection} id="skills" aria-labelledby="skills-title">
      <h2 className={styles.title} id="skills-title">Habilidades Técnicas</h2>
      <p className={styles.description}>
        Tecnologías y herramientas con las que trabajo para crear soluciones web completas.
      </p>

      <div className={styles.categories}>
        {SKILLS_DATA.map(({ category, skills }) => (
          <Card key={category} title={category}>
            {skills.map((skill) => (
              <SkillCard key={skill.name} name={skill.name} icon={skill.icon} />
            ))}
          </Card>
        ))}
      </div>
    </section>
  )
}

export default Skills
