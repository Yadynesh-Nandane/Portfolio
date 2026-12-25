import { profile } from '../data/content';
import styles from './Nav.module.css';

const links = [
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#experience', label: 'Experience' },
  { href: '#contact', label: 'Contact' },
];

const initials = profile.name
  .split(' ')
  .map((word) => word[0])
  .join('');

export default function Nav() {
  return (
    <nav className={`wrap ${styles.nav}`} aria-label="Main">
      <a className={styles.logo} href="#top">
        {initials}.
      </a>
      <ul className={styles.links}>
        {links.map((link) => (
          <li key={link.href}>
            <a href={link.href}>{link.label}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
