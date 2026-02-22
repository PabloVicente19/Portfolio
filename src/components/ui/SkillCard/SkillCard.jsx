import styles from "./skillcard.module.css";

const SkillCard = ({ name, icon }) => {
  return (
    <div className={styles.skillCard}>
      <div className={styles.iconWrapper}>
        <img src={icon} alt={name} className={styles.skillImage} loading="lazy" decoding="async" />
      </div>
      <p className={styles.skillName}>{name}</p>
    </div>
  )
}

export default SkillCard