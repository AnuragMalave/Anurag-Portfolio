import { profile } from "@/lib/profile";
import links from "../LinkStyles.module.css";
import styles from "./FooterSection.module.css";

export default function FooterSection() {
  return (
    <footer id="contact" className={styles.footer}>
      <div className={styles.container}>
        <div
          data-sr="true"
          data-sr-delay="0"
          className={styles.topBar}
        >
          <span className={`${styles.barText} ${styles.copyright}`}>{profile.name} 2026</span>
          <a href={`mailto:${profile.email}`} className={`${styles.barText} ${styles.cta} ${links.link}`}>
            <span className={links.plus}>+</span> send me a message
          </a>
          <div className={styles.social}>
            {profile.socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`${styles.barText} ${styles.socialLink} ${links.link}`}
              >
                <span className={links.plus}>+</span> {social.label}
              </a>
            ))}
          </div>
        </div>
        <div data-sr="true" data-sr-delay="150" className={styles.wordmark}>
          <a
            href={`mailto:${profile.email}`}
            data-cursor="contact"
            className={styles.name}
            aria-label={`Send email to ${profile.name}`}
          >
            {profile.name}
          </a>
        </div>
      </div>
    </footer>
  );
}
