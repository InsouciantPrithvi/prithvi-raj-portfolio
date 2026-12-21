"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { Check, Copy, FileText, Mail, Send } from "lucide-react";
import { PORTFOLIO } from "@/data/portfolio";
import { useToast } from "./ToastProvider";
import styles from "./ContactSection.module.css";

export function ContactSection() {
  const { showToast } = useToast();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(PORTFOLIO.profile.email);
    showToast(`Copied ${PORTFOLIO.profile.email}`);
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError("Please fill in your name, email, and a brief note.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please provide a valid work or personal email address.");
      return;
    }
    setError(null);
    setSubmitted(true);
    showToast("Draft inquiry prepared—ready to send via email");
  };

  const mailtoHref = `mailto:${PORTFOLIO.profile.email}?subject=${encodeURIComponent(
    `Hiring Inquiry${company ? ` — ${company}` : ""} (${name || "Recruiter"})`
  )}&body=${encodeURIComponent(
    `${message}\n\n—\n${name}\n${company ? `${company}\n` : ""}${email}`
  )}`;

  return (
    <section id="contact" className="section" aria-labelledby="contact-heading">
      <div className="container">
        <div className={styles.grid}>
          <div className={styles.infoCol}>
            <div className="section-header" style={{ marginBottom: 0 }}>
              <p className="section-eyebrow">Contact</p>
              <h2 id="contact-heading" className="section-title">
                Ready to build high-craft UI with your team.
              </h2>
              <p className="section-description">
                {PORTFOLIO.profile.availability}. Reach out directly for Senior
                or Staff Frontend / React UI Engineer interviews.
              </p>
            </div>

            <div className={styles.infoList}>
              <div className={styles.infoRow}>
                <span className={styles.infoLabel}>Email</span>
                <span className={styles.infoValue}>
                  {PORTFOLIO.profile.email}
                </span>
              </div>
              <div className={styles.infoRow}>
                <span className={styles.infoLabel}>Location &amp; Mode</span>
                <span className={styles.infoValue}>
                  {PORTFOLIO.profile.preferredLocations}
                </span>
              </div>
              <div className={styles.infoRow}>
                <span className={styles.infoLabel}>Notice Period</span>
                <span className={styles.infoValue}>
                  {PORTFOLIO.profile.noticePeriod}
                </span>
              </div>
            </div>

            <div className={styles.quickActions}>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={handleCopyEmail}
              >
                <Copy size={14} aria-hidden="true" />
                <span>Copy Email</span>
              </button>
              <Link href="/resume" className="btn btn-secondary">
                <FileText size={14} aria-hidden="true" />
                <span>Print Resume (PDF)</span>
              </Link>
            </div>
          </div>

          <div className={styles.formCard}>
            {submitted ? (
              <div className={styles.sentState} role="status">
                <div
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: "var(--radius-sm)",
                    background: "var(--success-soft)",
                    color: "var(--success)",
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Check size={20} aria-hidden="true" />
                </div>
                <h3 className={styles.sentTitle}>Message prepared for {PORTFOLIO.profile.firstName}</h3>
                <p className={styles.sentBody}>
                  Thanks, {name}. Click below to send this directly in your email
                  client—no third-party backend needed on static Vercel hosting.
                </p>
                <div className={styles.quickActions}>
                  <a href={mailtoHref} className="btn btn-primary">
                    <Mail size={15} aria-hidden="true" />
                    <span>Send via Email Client</span>
                  </a>
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => {
                      setSubmitted(false);
                      setName("");
                      setEmail("");
                      setCompany("");
                      setMessage("");
                    }}
                  >
                    Write Another
                  </button>
                </div>
              </div>
            ) : (
              <form className={styles.form} onSubmit={handleSubmit} noValidate>
                <div className={styles.formRow}>
                  <div className={styles.field}>
                    <label htmlFor="contact-name" className={styles.label}>
                      Your Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      className={styles.input}
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Priya Sharma"
                      required
                    />
                  </div>
                  <div className={styles.field}>
                    <label htmlFor="contact-email" className={styles.label}>
                      Email *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      className={styles.input}
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="priya@company.com"
                      required
                    />
                  </div>
                </div>

                <div className={styles.field}>
                  <label htmlFor="contact-company" className={styles.label}>
                    Company / Role
                  </label>
                  <input
                    id="contact-company"
                    type="text"
                    className={styles.input}
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Acme Inc. — Senior UI Engineer"
                  />
                </div>

                <div className={styles.field}>
                  <label htmlFor="contact-message" className={styles.label}>
                    Message *
                  </label>
                  <textarea
                    id="contact-message"
                    className={styles.textarea}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share a bit about the team, role, or interview timeline…"
                    required
                  />
                </div>

                {error && (
                  <p className={styles.errorMsg} role="alert">
                    {error}
                  </p>
                )}

                <div className={styles.formFooter}>
                  <span className={styles.hint}>
                    Replies within 24 hours on weekdays.
                  </span>
                  <button
                    type="submit"
                    className="btn btn-primary"
                    id="contact-submit-btn"
                  >
                    <Send size={14} aria-hidden="true" />
                    <span>Prepare Message</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
