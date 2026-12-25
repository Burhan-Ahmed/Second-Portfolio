import { FaExternalLinkAlt } from "react-icons/fa";

export default function ResearchSection() {
  return (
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
            <a href="https://doi.org/10.1109/ICoDT269104.2025.11360732" target="_blank" rel="noopener noreferrer">
              View DOI <FaExternalLinkAlt />
            </a>
          </article>
          <article className="research-card">
            <span>Book</span>
            <h3>The Afghan Hitchhiker</h3>
            <p>A published title available through Amazon.</p>
            <a href="https://www.amazon.com/dp/B0HRP75CZL" target="_blank" rel="noopener noreferrer">
              View on Amazon <FaExternalLinkAlt />
            </a>
          </article>
          <article className="research-card">
            <span>In Review</span>
            <h3>GreenBot: An Edge-Deployable Deep Learning-Based Pick-and-Place Robot for Smart Waste Sorting</h3>
            <p>
              Developed and evaluated a pick-and-place robotic system, integrating the SWiM3 dataset, for intelligent waste classification.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
