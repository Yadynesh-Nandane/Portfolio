import type { ReactNode } from 'react';
import styles from './Section.module.css';

interface Props {
  id: string;
  title: string;
  children: ReactNode;
}

export default function Section({ id, title, children }: Props) {
  return (
    <section id={id} className={`wrap ${styles.section}`}>
      <h2>{title}</h2>
      {children}
    </section>
  );
}
