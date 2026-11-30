import { NavLink } from "react-router-dom";
import { FaHome, FaSearch, FaPlus, FaBell, FaUser } from "react-icons/fa";
import style from "./barraInferior.module.css";

// Barra de navegação inferior (só mobile/tablet — ver o CSS).
// As Mensagens ficam no ícone 💬 da barra de topo (NavMobile).
const ITENS = [
  { label: "Feed", to: "/feed", icon: FaHome },
  { label: "Explorar", to: "/explorar", icon: FaSearch },
  { label: "Publicar", to: "/publicar", icon: FaPlus, destaque: true },
  { label: "Notificações", to: "/notificacoes", icon: FaBell },
  { label: "Perfil", to: "/perfil", icon: FaUser },
];

function BarraInferior() {
  return (
    <nav className={style.barra} aria-label="Navegação principal">
      <ul className={style.lista}>
        {ITENS.map(({ label, to, icon: Icon, destaque }) => (
          <li key={to} className={style.item}>
            <NavLink
              to={to}
              aria-label={label}
              className={({ isActive }) =>
                [style.link, destaque && style.destaque, isActive && style.ativo]
                  .filter(Boolean)
                  .join(" ")
              }
            >
              <span className={style.icone}>
                <Icon aria-hidden="true" />
              </span>
              <span className={style.rotulo}>{label}</span>
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default BarraInferior;