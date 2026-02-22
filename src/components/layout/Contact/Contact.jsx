import { MdOutlineMailOutline } from "react-icons/md"
import { FaLinkedinIn, FaGithub } from "react-icons/fa"
import { IoPaperPlaneOutline } from "react-icons/io5"
import { useForm, ValidationError } from "@formspree/react"
import styles from "./contact.module.css"

const CONTACT_ITEMS = [
  {
    id: "email",
    title: "Email",
    value: "pablomarvicente@gmail.com",
    href: "mailto:pablomarvicente@gmail.com",
    icon: <MdOutlineMailOutline aria-hidden="true" />
  },
  {
    id: "linkedin",
    title: "LinkedIn",
    value: "pablo martin vicente",
    href: "https://www.linkedin.com/in/pablo-martin-vicente/",
    icon: <FaLinkedinIn aria-hidden="true" />
  },
  {
    id: "github",
    title: "GitHub",
    value: "PabloVicente19",
    href: "https://github.com/PabloVicente19",
    icon: <FaGithub aria-hidden="true" />
  }
]



const Contact = () => {
  const [state, handleSubmit] = useForm("xjgealpj")

  return (
    <section className={styles.contactSection} id="contact" aria-labelledby="contact-title">
      <h2 className={styles.title} id="contact-title">Contacto</h2>
      <p className={styles.description}>
        ¿Tienes un proyecto en mente o una oportunidad laboral?<br />
        ¡Hablemos!
      </p>

      {state.succeeded && (
        <div className={styles.successModal} role="status" aria-live="polite" aria-atomic="true">
          Mensaje enviado correctamente, me pondre en contacto a la brevedad
        </div>
      )}

      <div className={styles.contactContent}>
        <form className={styles.form} aria-label="Formulario de contacto" onSubmit={handleSubmit}>
          <label htmlFor="name" className={styles.srOnly}>Tu nombre</label>
          <input
            id="name"
            name="name"
            type="text"
            className={styles.input}
            placeholder="Tu nombre"
            autoComplete="name"
            required
          />
          <ValidationError
            prefix="Nombre"
            field="name"
            errors={state.errors}
            className={styles.errorMessage}
          />

          <label htmlFor="email" className={styles.srOnly}>Tu email</label>
          <input
            id="email"
            name="email"
            type="email"
            className={styles.input}
            placeholder="Tu email"
            autoComplete="email"
            required
          />
          <ValidationError
            prefix="Email"
            field="email"
            errors={state.errors}
            className={styles.errorMessage}
          />

          <label htmlFor="message" className={styles.srOnly}>Tu mensaje</label>
          <textarea
            id="message"
            name="message"
            className={styles.textarea}
            placeholder="Tu mensaje"
            required
          />
          <ValidationError
            prefix="Mensaje"
            field="message"
            errors={state.errors}
            className={styles.errorMessage}
          />

          <button type="submit" className={styles.submitButton} disabled={state.submitting}>
            <IoPaperPlaneOutline aria-hidden="true" />
            {state.submitting ? "Enviando..." : "Enviar mensaje"}
          </button>
        </form>

        <aside className={styles.contactInfo} aria-label="Información de contacto">
          {CONTACT_ITEMS.map((item) => (
            <article className={styles.infoItem} key={item.id}>
              <span className={styles.infoIcon}>{item.icon}</span>
              <div className={styles.infoContent}>
                <h3 className={styles.infoTitle}>{item.title}</h3>
                <a href={item.href} className={styles.infoValue} target={item.id !== "email" ? "_blank" : undefined} rel={item.id !== "email" ? "noreferrer" : undefined}>
                  {item.value}
                </a>
              </div>
            </article>
          ))}
        </aside>
      </div>
    </section>
  )
}

export default Contact