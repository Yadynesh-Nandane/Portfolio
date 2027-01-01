import { skills } from '../../data/content';
import Section from '../Section';
import styles from './Skills.module.css';

export default function Skills() {
  return (
    <Section id="skills" title="Skills">
      <div className="grid">
        {Object.entries(skills).map(([group, items]) => (
          <div className="card" key={group}>
            <h3 className={styles.group}>{group}</h3>
            <ul className="chips">
              {items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
