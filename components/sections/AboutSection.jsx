import { useState } from "react";
import { FaCopy } from "react-icons/fa";
import { HiOutlineMail } from "react-icons/hi";
import { skills } from "@/data/skills";

const email = "burhan.ahmed60090@gmail.com";

export default function AboutSection() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    await navigator.clipboard.writeText(email);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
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
                    {group.items.map((skill) => <span key={skill}>{skill}</span>)}
                  </div>
                </section>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
