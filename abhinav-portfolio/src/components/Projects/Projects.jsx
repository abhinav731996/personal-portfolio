
"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

import {
  FiExternalLink,
  FiGithub,
  FiArrowUpRight,
} from "react-icons/fi";

import { projects } from "@/data/projects";
import styles from "./Projects.module.scss";

const filters = [
  "All",
  "Frontend",
  "Backend & Cloud",
  "Full Stack",
];

function getFilter(project) {
  if (project.type === "Backend & Cloud") {
    return "Backend & Cloud";
  }

  if (project.type === "Full Stack") {
    return "Full Stack";
  }

  return "Frontend";
}

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredProjects = projects.filter((project) => {
    return (
      activeFilter === "All" ||
      getFilter(project) === activeFilter
    );
  });

  return (
    <section className={styles.projects} id="projects">
      <div className={styles.container}>

        {/* Section Heading */}

        <motion.div
          className={styles.heading}
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-label">
            MY RECENT WORK
          </span>

          <h2 className="section-title">
            Featured <span>Projects</span>
          </h2>

          <p className="section-description">
            A selection of my development projects,
            showcasing my experience in building modern
            web applications and digital solutions.
          </p>
        </motion.div>

        {/* Project Filters */}

        <div className={styles.filters}>
          {filters.map((filter) => (
            <button
              key={filter}
              type="button"
              onClick={() => setActiveFilter(filter)}
              className={
                activeFilter === filter
                  ? styles.activeFilter
                  : styles.filterButton
              }
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Project Cards */}

        <motion.div layout className={styles.projectGrid}>
          <AnimatePresence mode="popLayout">

            {filteredProjects.map((project, index) => (
              <motion.article
                layout
                key={project.id}
                className={styles.projectCard}
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{
                  duration: 0.4,
                  delay: index * 0.05,
                }}
              >

                {/* Actual Project Screenshot */}

                <div className={styles.projectPreview}>

                  <img
                    src={project.image}
                    alt={`${project.title} project screenshot`}
                    className={styles.projectImage}
                    loading="lazy"
                    onError={(event) => {
                      event.currentTarget.style.display = "none";
                    }}
                  />

                  <div className={styles.imageOverlay}>
                    <span className={styles.previewCategory}>
                      {project.category}
                    </span>

                    <h3>{project.title}</h3>

                    <span className={styles.previewNumber}>
                      PROJECT {project.id}
                    </span>
                  </div>

                  <span className={styles.previewBadge}>
                    {project.status}
                  </span>

                </div>

                {/* Project Information */}

                <div className={styles.projectContent}>

                  <div className={styles.projectMeta}>
                    <span>{project.type}</span>
                    <span className={styles.status}>
                      {project.status}
                    </span>
                  </div>

                  <h3>{project.title}</h3>

                  <p>{project.description}</p>

                  {/* Technology Stack */}

                  <div className={styles.technologies}>
                    {project.technologies.map((technology) => (
                      <span key={technology}>
                        {technology}
                      </span>
                    ))}
                  </div>

                  {/* Project Actions */}

                  <div className={styles.projectLinks}>

                    <div className={styles.externalLinks}>

                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`View ${project.title} GitHub repository`}
                        >
                          <FiGithub />
                          GitHub
                        </a>
                      )}

                      {project.live && (
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`View ${project.title} live demo`}
                        >
                          <FiExternalLink />
                          Live Demo
                        </a>
                      )}

                    </div>

                    <a
                      href="#contact"
                      className={styles.discussLink}
                    >
                      Discuss
                      <FiArrowUpRight />
                    </a>

                  </div>

                </div>

              </motion.article>
            ))}

          </AnimatePresence>
        </motion.div>

        {/* Bottom CTA */}

        <motion.div
          className={styles.bottomCTA}
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h3>
            Have an idea for your next project?
          </h3>

          <p>
            Let's collaborate and build something meaningful.
          </p>

          <a href="#contact">
            Let's Discuss
            <FiArrowUpRight />
          </a>
        </motion.div>

      </div>
    </section>
  );
}
