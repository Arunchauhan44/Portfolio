import { personalInfo } from '../data';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__top">
        <a href="#home" className="footer__logo">
          Arun<span className="footer__logo-dot">.</span>
        </a>
        <div className="footer__email">
          <span>📧</span>
          <span>{personalInfo.email}</span>
        </div>
      </div>

      <div className="footer__bottom">
        <p className="footer__copy">© 2025 Arun Chauhan. All rights reserved.</p>
        <ul className="footer__links">
          <li>
            <a href={personalInfo.github} target="_blank" rel="noreferrer" className="footer__link">
              GitHub
            </a>
          </li>
          <li>
            <a href={personalInfo.linkedin} target="_blank" rel="noreferrer" className="footer__link">
              LinkedIn
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
