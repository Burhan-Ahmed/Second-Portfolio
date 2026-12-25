import Image from "next/image";
import { experience } from "@/data/experience";

export default function ExperienceSection() {
  return (
    <section id="experience" className="section">
      <div className="container experience-grid">
        <div className="section-heading sticky-heading">
          <p>03 / Experience</p>
          <h2>Building, teaching and learning.</h2>
        </div>
        <div className="timeline">
          {experience.map((item) => (
            <article className="timeline-item" key={`${item.company}-${item.role}`}>
              <div className="timeline-meta">
                {item.logo && (
                  <div className="experience-brand">
                    <Image
                      src={item.logo}
                      alt={`${item.company} logo`}
                      width={64}
                      height={64}
                      sizes="72px"
                    />
                  </div>
                )}
                <div>
                  <span>{item.period}</span>
                  <strong>{item.company}</strong>
                </div>
              </div>
              <div>
                <h3>{item.role}</h3>
                <p>{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
