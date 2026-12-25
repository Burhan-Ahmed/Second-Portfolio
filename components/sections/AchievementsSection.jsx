import Image from "next/image";
import { motion } from "framer-motion";
import { achievements } from "@/data/achievements";

export default function AchievementsSection() {
  return (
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
                    <Image src={achievement.logo} alt="" width={60} height={60} sizes="60px" />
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
  );
}
