import Image from "next/image";
import { motion } from "framer-motion";
import { FaExternalLinkAlt } from "react-icons/fa";
import { projects } from "@/data/projects";

export default function ProjectsSection() {
  return (
    <section id="projects" className="section section-tinted">
      <div className="container">
        <div className="section-heading split-heading">
          <div>
            <p>02 / Selected work</p>
            <h2>Projects with purpose.</h2>
          </div>
          <a href="https://github.com/Burhan-Ahmed" target="_blank" rel="noopener noreferrer">
            View GitHub <FaExternalLinkAlt />
          </a>
        </div>
        <div className="project-grid">
          {projects.map((project, index) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              className="project-card"
            >
              <div className="project-image">
                {project.image ? (
                  <Image
                    src={project.image}
                    alt={project.imageAlt}
                    fill
                    unoptimized
                    sizes="(max-width: 600px) 100vw, (max-width: 900px) 50vw, 33vw"
                  />
                ) : (
                  <div
                    className={`project-visual project-visual-${project.visual.variant}`}
                    role="img"
                    aria-label={project.visual.label}
                  >
                    <strong>{project.visual.title}</strong>
                    <div>{project.visual.items.map((item) => <span key={item}>{item}</span>)}</div>
                  </div>
                )}
                <span>{String(index + 1).padStart(2, "0")}</span>
              </div>
              <p className="project-category">{project.category}</p>
              <h3>{project.title}</h3>
              <p className="project-description">{project.description}</p>
              <div className="project-tags" aria-label="Project technologies">
                {project.technologies.map((technology) => <span key={technology}>{technology}</span>)}
              </div>
              <a
                className="project-link"
                href={project.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                View on GitHub <FaExternalLinkAlt />
              </a>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
