import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import Logo from "../../img/Logo.png";
import style from "./NavMobile.module.css";
import { FaBars, FaArrowLeft, FaRegComment } from "react-icons/fa";
import { FiImage, FiCompass, FiUsers, FiInfo, FiBookOpen, FiShoppingBag, FiCalendar } from "react-icons/fi";
import MenuLateral from "../menuLateral/menuLateral";

const LINKS = [
  { label: "Galerias", to: "/galerias", icone: <FiImage /> },
  { label: "Explorar", to: "/explorar", icone: <FiCompass /> },
  { label: "Artistas", to: "/artistas", icone: <FiUsers /> },
  { label: "Cursos", to: "/cursos", icone: <FiBookOpen /> },
  { label: "Materiais", to: "/materiais", icone: <FiShoppingBag /> },   // <- nova
  { label: "Eventos", to: "/eventos-noticias", icone: <FiCalendar /> },
  { label: "Sobre nós", to: "/sobre", icone: <FiInfo /> },
];

// Barra de topo exclusiva para mobile/tablet (ver NavMobile.module.css:
// em desktop fica completamente escondida).
// Layout: hambúrguer à esquerda (abre o menu lateral com os links),
// logo centrado (-> Home), ícone de mensagens à direita (-> Mensagens).
function NavMobile() {
  const [isOpen, setIsOpen] = useState(false);
  const navRef = useRef(null);
  const hamburgerRef = useRef(null);

  function closeMenu() {
    setIsOpen(false);
  }

  return (
    <nav className={style.Container} ref={navRef}>
      <button
        ref={hamburgerRef}
        className={style.hamburger}
        onClick={() => setIsOpen((o) => !o)}
        aria-label={isOpen ? "Fechar menu" : "Abrir menu"}
        aria-expanded={isOpen}
      >
        {isOpen ? <FaArrowLeft /> : <FaBars />}
      </button>

      <Link to="/" className={style.logoLink} onClick={closeMenu}>
        <img className={style.imag} src={Logo} alt="For Art" />
      </Link>

      <Link to="/mensagens" className={style.button_navbar} aria-label="Mensagens">
        <FaRegComment />
      </Link>

      <MenuLateral
        aberto={isOpen}
        aoFechar={closeMenu}
        links={LINKS}
        ancoraRef={navRef}
        gatilhoRef={hamburgerRef}
      />
    </nav>
  );
}

export default NavMobile;