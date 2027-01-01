import { projects } from '../../data/content';
import Section from '../Section';
import styles from './Projects.module.css';

export default function Projects() {
  return (
    <Section id="projects" title="Projects">
      <div className={styles.list}>
        {projects.map((project) => (
          <article className="card" key={project.title}>
            <p className={styles.period}>{project.period}</p>
            <h3 className={styles.title}>{project.title}</h3>
            <dl className={styles.details}>
              <dt>Problem</dt>
              <dd>{project.problem}</dd>
              <dt>My role</dt>
              <dd>{project.role}</dd>
              <dt>Result</dt>
              <dd>{project.result}</dd>
            </dl>
            <ul className="chips">
              {project.tags.map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>
            <p className={styles.links}>
              {project.live && (
                <a href={project.live} target="_blank" rel="noopener noreferrer">
                  Live demo
                </a>
              )}
              {project.repo && (
                <a href={project.repo} target="_blank" rel="noopener noreferrer">
                  Source Code
                </a>
              )}
              {project.note && <span className={styles.note}>{project.note}</span>}
            </p>
          </article>
        ))}
      </div>
    </Section>
  );
}
