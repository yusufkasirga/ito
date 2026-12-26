import styles from './HealthGuideVisual.module.css';

export default function HealthGuideVisual() {
  return (
    <div className={styles.visual} aria-hidden="true">
      <div className={styles.documents}>
        <div className={`${styles.sheet} ${styles.quote}`}>
          <span className={styles.quoteRows} />
        </div>
        <div className={`${styles.sheet} ${styles.followUp}`}>
          <span className={styles.followUpSteps} />
        </div>
        <div className={`${styles.sheet} ${styles.verification}`}>
          <span className={styles.check} />
          <span className={styles.verificationLines} />
        </div>
      </div>
    </div>
  );
}
