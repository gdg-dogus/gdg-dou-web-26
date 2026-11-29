import styles from "./team-particles.module.css";

const colors = [styles.blue, styles.red, styles.yellow, styles.green] as const;
const paths = [styles.northEast, styles.southWest, styles.eastSouth, styles.westNorth] as const;

/** Lightweight CSS-only decoration, rendered behind the team page content. */
export function TeamParticles() {
  return (
    <div className={styles.particles} aria-hidden="true">
      <span className={`${styles.aurora} ${styles.auroraCool}`} />
      <span className={`${styles.aurora} ${styles.auroraWarm}`} />
      {Array.from({ length: 22 }, (_, index) => (
        <span
          // biome-ignore lint/suspicious/noArrayIndexKey: this fixed decorative array never reorders
          key={index}
          className={`${styles.particle} ${colors[index % colors.length]} ${paths[index % paths.length]}`}
          style={{
            left: `${(index * 37 + 13) % 97}%`,
            top: `${(index * 61 + 8) % 95}%`,
            width: `${2 + (index % 3)}px`,
            height: `${2 + (index % 3)}px`,
            animationDuration: `${27 + ((index * 7) % 14)}s`,
            animationDelay: `${index * -1.3}s`,
          }}
        />
      ))}
    </div>
  );
}
