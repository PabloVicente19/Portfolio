import projectHooksoftImage from "../assets/images/project-hooksoft.png";
import projectHookWebImage from "../assets/images/project-hook-web.png";

export const PROJECTS_DATA = [
  {
    type: "desktop",
    name: "Hooksoft",
    description: "Sistema para le gestión operativa de un gimnasio, administra clientes, pagos, reportes, alertas, entre otras funcionalides.",
    technologies: ["C#", ".NET", "SQL Server"],
    image: projectHooksoftImage,
    demoUrl: null,
    codeUrl: null
  },
  {
    type: "web",
    name: "Hook Web",
    description: "Landing para el gimnasio Hooksoft, con información de servicios, contacto y formulario de inscripción.",
    technologies: ["HTML", "CSS", "JavaScript", "React"],
    image: projectHookWebImage,
    demoUrl: "https://gimnasiohook.vercel.app/",
    codeUrl: null
  }
]