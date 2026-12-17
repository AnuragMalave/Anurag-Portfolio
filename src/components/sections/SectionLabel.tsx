export default function SectionLabel({ n, text }: { n: string; text: string }) {
  return (
    <div data-sr="true" data-sr-delay="0" className={styles.row}>
      <span className={styles.text}>{n}</span>
      <span className={styles.text}>{text}</span>
    </div>
  );
}

import styles from "./SectionLabel.module.css";

