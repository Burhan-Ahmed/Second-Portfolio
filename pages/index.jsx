import React, { useState } from "react";
import Head from "next/head";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  FaArrowRight,
  FaCopy,
  FaDownload,
  FaExternalLinkAlt,
  FaGithub,
  FaKaggle,
  FaLinkedinIn,
} from "react-icons/fa";
import { HiOutlineMail } from "react-icons/hi";

const projects = [
  {
    title: "SWiM3 Waste Mapping",
    category: "Computer vision",
    description:
      "A 6,429-image waste dataset with 25,234 annotations, built for intelligent solid-waste mapping.",
    image: "/Projects/sample1.png",
  },
  {
    title: "Smart Waste Classification",
    category: "Edge AI",
    description:
      "Explainable, real-time waste classification deployed on Raspberry Pi for practical edge inference.",
    image: "/Projects/sample2.png",
  },
  {
    title: "Visual Safety Intelligence",
    category: "Deep learning",
    description:
      "An industrial scene-understanding pipeline for identifying safety risks and improving response.",
    image: "/Projects/sample3.png",
  },
];

const skills = [
  "Computer Vision",
  "Deep Learning",
  "MLOps",
  "Edge AI",
  "FastAPI",
  "Python",
  "OpenCV",
];

export default function Home() {
  const interests = ["Machine Learning", "Data Engineering"];
  const fullName = "Muhammad Burhan Ahmed";
  const email = "burhan.ahmed60090@gmail.com";
  const [copied, setCopied] = useState(false);

  const experienceList = [
    {
      role: "Junior Data Scientist",
      company: "OIRRC ",
      period: "November 2025 - February 2026",
      description: "Contributing to data-driven R&D projects in healthcare, focusing on ocular imaging. Built and evaluated deep learning models and deployed services to support various tools and applications within the institute."
    },
    {
      role: "AI Intern",
      company: "Jantah Tech ",
      period: "July 2023 - September 2023",
      description: "Developed chatbots using Flask and SQLite for local datasets, enabling features such as appointment booking and patient query handling. Gained practical experience with Cloudinary, Git for version control, and Postman for API testing."
    },
    {
      role: "Computer Vision Engineer & GenAI Intern",
      company: "Botmer International ",
      period: "April 2025 - June 2025",
      description: "Worked on an AI-powered application for visual scene understanding in industrial safety environments. Managed the end-to-end DL pipeline for real-time inference. Deployed models using FastAPI. Leveraged tools including Ultralytics YOLO, Roboflow, TensorBoard and OpenCV."
    },
  ];

  const researchWorkList = [
    {
      title: "SWiM3: Solid Waste Mapping Dataset",
      publishedAt: "5th International IEEE Conference on Digital Futures and Transformative Technologies",
      status: "Submitted/Done",
      description: "Developed a solid waste dataset containing 6,429 images and 25,234 annotated instances across 3 categories."
    },
    {
      title: "An Explainable and Edge-Deployable Deep Learning Framework for Smart Waste Classification",
      publishedAt: "Journal",
      status: "In Review",
      description: "Designed and deployed a deep learning-based smart waste classification system on a Raspberry Pi, enabling edge inference. Conducted a comparative study of state-of-the-art object detection models to identify the most effective architecture for real-time performance. Integrated explainable AI techniques to interpret model predictions."
    },
  ];

  const copyEmail = async () => {
    await navigator.clipboard.writeText(email);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <>
      <Head>
        <title>Muhammad Burhan Ahmed | AI & Computer Vision</title>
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
                <span> computer vision systems.</span>
              </h1>
              <p className="hero-lede">
                Computer Engineering graduate specializing in deep learning,
                production APIs, and edge-deployable AI solutions.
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
                <a href="https://www.kaggle.com/muhammadburhanahmed" target="_blank" rel="noopener noreferrer" aria-label="Kaggle">
                  <FaKaggle />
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
                  src="/Home/Me.jpeg"
                  alt="Muhammad Burhan Ahmed"
                  fill
                  priority
                  sizes="(max-width: 900px) 100vw, 45vw"
                />
                <div className="portrait-label">
                  <strong>Based in Islamabad</strong>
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
                  I’m a Computer Engineering graduate from Air University, focused on
                  building practical AI systems that perform reliably beyond the notebook.
                </p>
                <p className="about-body">
                  My work spans dataset development, model training, evaluation,
                  explainability, API deployment, and real-time edge inference.
                  I care about the complete pipeline—from the first annotation to a system people can use.
                </p>
                <button className="email-copy" onClick={copyEmail} type="button">
                  <HiOutlineMail />
                  <span>{email}</span>
                  <FaCopy />
                  <b>{copied ? "Copied" : "Copy"}</b>
                </button>
              </div>
              <div className="skills-panel">
                <p>Core expertise</p>
                <div className="skill-list">
                  {skills.map((skill) => (
                    <span key={skill}>{skill}</span>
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
                    <Image
                      src={project.image}
                      alt=""
                      fill
                      sizes="(max-width: 600px) 100vw, (max-width: 900px) 50vw, 33vw"
                    />
                    <span>{String(index + 1).padStart(2, "0")}</span>
                  </div>
                  <p className="project-category">{project.category}</p>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        <section id="experience" className="section">
          <div className="container experience-grid">
            <div className="section-heading sticky-heading">
              <p>03 / Experience</p>
              <h2>Building, teaching, and learning.</h2>
            </div>
            <div className="timeline">
              {experienceList.map((item) => (
                <article className="timeline-item" key={`${item.company}-${item.role}`}>
                  <div className="timeline-meta">
                    <span>{item.period}</span>
                    <strong>{item.company}</strong>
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
            <div className="research-card">
              <span>In progress</span>
              <h3>An Explainable and Edge-Deployable Deep Learning Framework for Smart Waste Classification</h3>
              <p>
                A comparative study of modern object detectors, Raspberry Pi deployment,
                and explainable AI methods for interpretable edge inference.
              </p>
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
