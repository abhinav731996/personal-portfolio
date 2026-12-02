
import {
  FiArrowUp,
  FiGithub,
  FiLinkedin,
  FiMail,
} from "react-icons/fi";

import { contactInfo } from "@/data/contact";
import styles from "./Footer.module.scss";

export default function Footer() {
  const currentYear = 2026;

  const footerLinks = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Services", href: "#services" },
    { label: "Projects", href: "#projects" },
    { label: "Contact", href: "#contact" },
  ];


  return (
    <footer className={styles.footer}>
      <div className={styles.container}>

        <div className={styles.footerTop}>

          <div className={styles.brand}>
            <a href="#home">
              Abhinav<span>.</span>
            </a>

            <p>
              Full Stack & Cloud Developer building
              modern digital experiences and reliable
              software solutions.
            </p>
          </div>

          <div className={styles.navigation}>
            <h4>Quick Links</h4>

            <div>
              {footerLinks.map((link) => (
                <a key={link.label} href={link.href}>
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          <div className={styles.connect}>
            <h4>Let's Connect</h4>

            <a href={`mailto:${contactInfo.email}`}>
              <FiMail />
              Email Me
            </a>

            <a
              href={contactInfo.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              <FiGithub />
              GitHub
            </a>

            <a
              href={contactInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
            >
              <FiLinkedin />
              LinkedIn
            </a>
          </div>

        </div>

        <div className={styles.footerBottom}>

          <p>
            © {currentYear} Abhinav Sharma.
            All rights reserved.
          </p>

          <span>
            Designed & Developed with care.
          </span>

          <a href="#home" aria-label="Back to top">
            Back to Top
            <FiArrowUp />
          </a>

        </div>

      </div>
    </footer>
  );
}


