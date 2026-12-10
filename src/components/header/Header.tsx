import { NavLink, Link } from 'react-router-dom';
import './Header.css';

export default function Header() {
  return (
    <header className="cabecalho">
      <div className="container_cabecalho">
        <Link to="/" className="logo" aria-label="Pequeno Forno, página inicial">
          <svg viewBox="284 36 112 112" aria-hidden="true">
            <rect
              x={288}
              y={40}
              width={104}
              height={104}
              rx={16}
              fill="none"
              stroke="currentColor"
              strokeWidth={3}
            />
            <line
              x1={306}
              y1={62}
              x2={374}
              y2={62}
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <path
              d="M308 130 V102 a32 32 0 0 1 64 0 V130 Z"
              fill="none"
              stroke="currentColor"
              strokeWidth={3}
              strokeLinejoin="round"
            />
            <ellipse cx={340} cy={118} rx={17} ry={9} fill="currentColor" />
            <line
              x1={332}
              y1={114}
              x2={336}
              y2={122}
              stroke="#fff"
              strokeWidth={2}
              strokeLinecap="round"
            />
            <line
              x1={340}
              y1={113}
              x2={344}
              y2={121}
              stroke="#fff"
              strokeWidth={2}
              strokeLinecap="round"
            />
          </svg>

          <span className="logo-texto">
            <strong>pequeno forno</strong>
            <small>pães artesanais</small>
          </span>
        </Link>

        <nav className="menu" aria-label="Menu principal">
          <NavLink to="/" end>
            Início
          </NavLink>
          <NavLink to="/login" className="btn_login">
            Login
          </NavLink>
        </nav>
      </div>
    </header>
  );
}