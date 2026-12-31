import { profile } from '../data/content';
import styles from './Hero.module.css';

export default function Hero() {
  return (
    <header className={`wrap ${styles.hero}`} id="top">
      <p className={styles.status}>Open to full stack roles</p>
      <h1 className={styles.title}>
        {profile.name}.
        <br />
        {profile.headline}
      </h1>
      <p className={styles.intro}>{profile.intro}</p>
      <div className={styles.actions}>
        <a className="btn btn-primary" href="#projects">
          See my work
        </a>
        <a className="btn" href="/resume.pdf" download="resume.pdf">
          Download resume
        </a>
      </div>
    </header>
  );
}
