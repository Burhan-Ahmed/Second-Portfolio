import React, { useState } from "react";
import Head from "next/head";
import Image from "next/image";
import { motion } from "framer-motion";
import { achievements, credentials, experience, projects, skills } from "@/data/portfolio";
import {
  FaArrowRight,
  FaCopy,
  FaDownload,
  FaExternalLinkAlt,
  FaGithub,
  FaKaggle,
  FaLinkedinIn,
  FaMedium,
  FaOrcid,
} from "react-icons/fa";
import { HiOutlineMail } from "react-icons/hi";

export default function Home() {
  const email = "burhan.ahmed60090@gmail.com";
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    await navigator.clipboard.writeText(email);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <>
      <Head>
        <title>Muhammad Burhan Ahmed | AI & Computer Vision</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta
          name="description"
          content="Portfolio of Muhammad Burhan Ahmed, Computer Vision and AI engineer."
        />
      </Head>

      <main>
        <section id="home" className="hero-section">
          <div className="container hero-grid">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65 }}
              className="hero-copy"
            >
              <p className="eyebrow"><span /> Available for opportunities</p>
              <h1>
                I build intelligent
                <span> Machine Learning systems.</span>
              </h1>
              <p className="hero-lede">
                Computer Engineering graduate building production APIs and
                deploying AI on edge devices.
              </p>

              <div className="hero-actions">
                <a className="button button-primary" href="#projects">
                  Explore my work <FaArrowRight />
                </a>
                <a
                  className="button button-secondary"
                  href="/files/Muhammad_Burhan_Ahmed_Resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FaDownload /> Download CV
                </a>
              </div>

              <div className="hero-socials" aria-label="Social links">
                <a href="https://www.linkedin.com/in/muhammad-burhan-ahmed-86ab7b10a/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                  <FaLinkedinIn />
                </a>
                <a href="https://github.com/Burhan-Ahmed" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                  <FaGithub />
                </a>
                <a href="https://orcid.org/my-orcid?orcid=0009-0007-9355-8570" target="_blank" rel="noopener noreferrer" aria-label="ORCID">
                  <FaOrcid />
                </a>
                <a href="https://www.kaggle.com/muhammadburhanahmed" target="_blank" rel="noopener noreferrer" aria-label="Kaggle">
                  <FaKaggle />
                </a>
                <a href="https://medium.com/@burhan.ahmed60090" target="_blank" rel="noopener noreferrer" aria-label="Medium">
                  <FaMedium />
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.12 }}
              className="portrait-wrap"
            >
              <div className="portrait-frame">
                <Image
                  src="/images/profile.jpeg"
                  alt="Muhammad Burhan Ahmed"
                  fill
                  priority
                  unoptimized
                  sizes="(max-width: 900px) 100vw, 45vw"
                />
                <div className="portrait-label">
                  <span>Pakistan</span>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        <section id="about" className="section">
          <div className="container">
            <div className="section-heading">
              <p>01 / About</p>
              <h2>Turning visual data into useful intelligence.</h2>
            </div>
            <div className="about-grid">
              <div>
                <p className="about-lede">
                  I specialize in machine learning and deep learning, with nearly two
                  years of professional experience across software development, applied
                  AI, and research-driven projects.
                </p>
                <p className="about-body">
                  My long-term goal is to become an AI researcher, exploring medical
                  imaging and practical intelligent systems that address real-world needs.
                </p>
                <button className="email-copy" onClick={copyEmail} type="button">
                  <HiOutlineMail />
                  <span>{email}</span>
                  <FaCopy />
                  <b>{copied ? "Copied" : "Copy"}</b>
                </button>
              </div>
              <div className="skills-panel">
                <div className="skills-panel-heading">
                  <div>
                    <p className="skills-panel-title">Technical toolkit</p>
                    <h3>My working stack</h3>
                  </div>
                  <span className="skills-total">
                    {skills.reduce((total, group) => total + group.items.length, 0)} skills
                  </span>
                </div>
                <div className="skill-groups">
                  {skills.map((group, index) => (
                    <section className="skill-group" key={group.category}>
                      <div className="skill-group-heading">
                        <span className="skill-group-index">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <h4>{group.category}</h4>
                        <span className="skill-group-count">{group.items.length}</span>
                      </div>
                      <div className="skill-list">
                        {group.items.map((skill) => (
                          <span key={skill}>{skill}</span>
                        ))}
                      </div>
                    </section>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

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
                        <div>
                          {project.visual.items.map((item) => (
                            <span key={item}>{item}</span>
                          ))}
                        </div>
                      </div>
                    )}
                    <span>{String(index + 1).padStart(2, "0")}</span>
                  </div>
                  <p className="project-category">{project.category}</p>
                  <h3>{project.title}</h3>
                  <p className="project-description">{project.description}</p>
                  <div className="project-tags" aria-label="Project technologies">
                    {project.technologies.map((technology) => (
                      <span key={technology}>{technology}</span>
                    ))}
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
                          unoptimized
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

        <section id="research" className="section section-dark">
          <div className="container research-grid">
            <div>
              <p className="section-kicker">04 / Research</p>
              <h2>Applied research for real-world environments.</h2>
            </div>
            <div className="research-list">
              <article className="research-card">
                <span>Publication</span>
                <h3>SWiM3: Solid Waste Mapping Dataset</h3>
                <p>
                  Ahmed, M. B., Razzaq, J., &amp; Razeen, S. (2025).
                  Presented at the 5th International Conference on Digital Futures
                  and Transformative Technologies (ICoDT2). IEEE.
                </p>
                <a
                  href="https://doi.org/10.1109/ICoDT269104.2025.11360732"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View DOI <FaExternalLinkAlt />
                </a>
              </article>
              <article className="research-card">
                <span>Book</span>
                <h3>The Afghan Hitchhiker</h3>
                <p>A published title available through Amazon.</p>
                <a
                  href="https://www.amazon.com/dp/B0HRP75CZL"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View on Amazon <FaExternalLinkAlt />
                </a>
              </article>
              <article className="research-card">
                <span>In Review</span>
                <h3>An Explainable and Edge-Deployable Deep Learning Framework for Smart Waste Classification</h3>
                <p>
                  A comparative study of modern object detectors, Raspberry Pi deployment,
                  and explainable AI methods for interpretable edge inference.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section id="achievements" className="section">
          <div className="container">
            <div className="section-heading split-heading">
              <div>
                <p>05 / Honors &amp; Awards</p>
                <h2>Recognition along the way.</h2>
              </div>
              <span className="achievement-count">{achievements.length} achievements</span>
            </div>
            <div className="achievement-grid">
              {achievements.map((achievement, index) => (
                <motion.article
                  key={achievement.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: Math.min(index * 0.04, 0.32) }}
                  className="achievement-card"
                >
                  <div className="achievement-topline">
                    <div className="achievement-brand" aria-label={`${achievement.title} mark`}>
                      {achievement.logo ? (
                        <Image
                          src={achievement.logo}
                          alt=""
                          width={44}
                          height={44}
                          unoptimized
                        />
                      ) : (
                        <span>{achievement.mark}</span>
                      )}
                    </div>
                    <span>{achievement.category}</span>
                  </div>
                  <h3>{achievement.title}</h3>
                  <p>{achievement.detail}</p>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        <section id="credentials" className="section section-tinted">
          <div className="container">
            <div className="section-heading">
              <p>06 / Certifications &amp; recognition</p>
              <h2>Credentials built on practice.</h2>
            </div>
            <div className="credential-grid">
              {credentials.map((credential) => (
                <article className="credential-card" key={credential.title}>
                  <div className="credential-topline">
                    <div className="credential-issuer">
                      {credential.logo && (
                        <div className="credential-brand">
                          <Image
                            src={credential.logo}
                            alt=""
                            width={36}
                            height={36}
                            unoptimized
                          />
                        </div>
                      )}
                      <span>{credential.issuer}</span>
                    </div>
                    <span>{credential.type}</span>
                  </div>
                  <h3>{credential.title}</h3>
                  <p>{credential.detail}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <footer id="contact">
          <div className="container footer-inner">
            <div>
              <p>Have a project in mind?</p>
              <h2>Let’s build something intelligent.</h2>
            </div>
            <a className="button button-primary" href={`mailto:${email}`}>
              <HiOutlineMail /> Get in touch
            </a>
          </div>
        </footer>
      </main>
    </>
  );
}
