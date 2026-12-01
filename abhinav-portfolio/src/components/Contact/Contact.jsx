
"use client";

import { useState } from "react";
import { motion } from "framer-motion";

import {
  FiMail,
  FiMapPin,
  FiPhone,
  FiArrowUpRight,
  FiSend,
  FiGithub,
  FiLinkedin,
} from "react-icons/fi";

import { contactInfo } from "@/data/contact";
import styles from "./Contact.module.scss";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));

    setSuccess("");
  };

  const validateForm = () => {
    const newErrors = {};

    if (!form.name.trim()) {
      newErrors.name = "Please enter your name.";
    }

    if (!form.email.trim()) {
      newErrors.email = "Please enter your email.";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)
    ) {
      newErrors.email = "Please enter a valid email.";
    }

    if (!form.subject.trim()) {
      newErrors.subject = "Please enter a subject.";
    }

    if (!form.message.trim()) {
      newErrors.message = "Please enter your message.";
    }

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const validationErrors = validateForm();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    if (
      !contactInfo.email ||
      contactInfo.email === "YOUR_EMAIL_ADDRESS"
    ) {
      setSuccess("Please configure your email address first.");
      return;
    }

    const emailSubject = encodeURIComponent(form.subject);

    const emailBody = encodeURIComponent(
      `Hello Abhinav,

Name: ${form.name}
Email: ${form.email}

Message:
${form.message}`
    );

    const mailtoLink =
      `mailto:${contactInfo.email}` +
      `?subject=${emailSubject}&body=${emailBody}`;

    window.location.href = mailtoLink;

    setSuccess(
      "Your email application is opening. Please send your message there."
    );
  };

  const whatsappConfigured =
    contactInfo.whatsapp &&
    contactInfo.whatsapp !== "YOUR_WHATSAPP_NUMBER";

  return (
    <section className={styles.contact} id="contact">
      <div className={styles.container}>

        {/* Heading */}

        <motion.div
          className={styles.heading}
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-label">
            LET'S CONNECT
          </span>

          <h2 className="section-title">
            Let's Work <span>Together</span>
          </h2>

          <p className="section-description">
            Have a project in mind or looking for a
            developer? Let's discuss how we can work
            together to build something great.
          </p>
        </motion.div>

        <div className={styles.contactGrid}>

          {/* Left Side */}

          <motion.div
            className={styles.contactInfo}
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className={styles.eyebrow}>
              CONTACT INFORMATION
            </span>

            <h3>
              Let's discuss your
              <span> next project.</span>
            </h3>

            <p className={styles.infoDescription}>
              Whether you need a modern website,
              backend development or cloud deployment,
              I'm ready to help turn your ideas into
              reliable digital solutions.
            </p>

            <div className={styles.infoItems}>

              <div className={styles.infoItem}>
                <div className={styles.infoIcon}>
                  <FiMail />
                </div>

                <div>
                  <span>Email Me</span>
                  <p>{contactInfo.email}</p>
                </div>
              </div>

              <div className={styles.infoItem}>
                <div className={styles.infoIcon}>
                  <FiMapPin />
                </div>

                <div>
                  <span>Location</span>
                  <p>{contactInfo.location}</p>
                </div>
              </div>

              {contactInfo.phone &&
                contactInfo.phone !== "YOUR_PHONE_NUMBER" && (
                <div className={styles.infoItem}>
                  <div className={styles.infoIcon}>
                    <FiPhone />
                  </div>

                  <div>
                    <span>Phone</span>
                    <p>{contactInfo.phone}</p>
                  </div>
                </div>
              )}

            </div>

            <div className={styles.socialSection}>
              <span>FOLLOW ME</span>

              <div className={styles.socialLinks}>
                <a
                  href={contactInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                >
                  <FiGithub />
                </a>

                <a
                  href={contactInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                >
                  <FiLinkedin />
                </a>
              </div>
            </div>

            {whatsappConfigured && (
              <a
                className={styles.whatsappButton}
                href={`https://wa.me/${contactInfo.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                Contact on WhatsApp
                <FiArrowUpRight />
              </a>
            )}

          </motion.div>

          {/* Right Side - Contact Form */}

          <motion.div
            className={styles.formWrapper}
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <form onSubmit={handleSubmit} noValidate>

              <div className={styles.formHeading}>
                <h3>Send Me a Message</h3>
                <p>
                  Fill out the form and let's get started.
                </p>
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="name">Your Name</label>

                <input
                  id="name"
                  type="text"
                  name="name"
                  placeholder="Enter your name"
                  value={form.name}
                  onChange={handleChange}
                />

                {errors.name && (
                  <small>{errors.name}</small>
                )}
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="email">Email Address</label>

                <input
                  id="email"
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  value={form.email}
                  onChange={handleChange}
                />

                {errors.email && (
                  <small>{errors.email}</small>
                )}
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="subject">Subject</label>

                <input
                  id="subject"
                  type="text"
                  name="subject"
                  placeholder="Project inquiry"
                  value={form.subject}
                  onChange={handleChange}
                />

                {errors.subject && (
                  <small>{errors.subject}</small>
                )}
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="message">Your Message</label>

                <textarea
                  id="message"
                  name="message"
                  rows="5"
                  placeholder="Tell me about your project..."
                  value={form.message}
                  onChange={handleChange}
                />

                {errors.message && (
                  <small>{errors.message}</small>
                )}
              </div>

              {success && (
                <p className={styles.successMessage}>
                  {success}
                </p>
              )}

              <button
                type="submit"
                className={styles.submitButton}
              >
                Send Message
                <FiSend />
              </button>

            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
