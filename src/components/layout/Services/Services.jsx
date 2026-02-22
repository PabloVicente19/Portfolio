import { SERVICES_DATA } from "../../../data/servicesData";
import styles from "./services.module.css";

const Services = () => {
  return (
    <section className={styles.servicesSection} id="services" aria-labelledby="services-title">
      <h2 className={styles.title} id="services-title">Servicios Freelance</h2>
      <p className={styles.description}>
        Ofrezco soluciones de desarrollo a medida para emprendedores y pequeñas empresas.
      </p>

      <div className={styles.servicesGrid}>
        {SERVICES_DATA.map((service) => (
          <article className={styles.serviceCard} key={service.id}>
            <div className={styles.iconContainer}>
              <span className={styles.serviceIcon}>{service.icon}</span>
            </div>
            <h3 className={styles.serviceName}>{service.name}</h3>
            <p className={styles.serviceDescription}>{service.description}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Services
