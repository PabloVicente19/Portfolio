import styles from "./card.module.css";

const Card = ({ title, children }) => {
  return (
    <article className={styles.cardContainer}>
      <h3 className={styles.cardTitle}>{title}</h3>
      <div className={styles.cardsContent}>
        {children}
      </div>
    </article>
  )
}

export default Card