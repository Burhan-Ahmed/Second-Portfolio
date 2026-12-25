import Image from "next/image";
import { motion } from "framer-motion";
import {
  FaArrowRight,
  FaDownload,
  FaGithub,
  FaKaggle,
  FaLinkedinIn,
  FaMedium,
  FaOrcid,
} from "react-icons/fa";

export default function HeroSection() {
  return (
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
            Computer Engineering graduate building production APIs and deploying AI on edge devices.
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
            <div className="portrait-label"><span>Pakistan</span></div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
