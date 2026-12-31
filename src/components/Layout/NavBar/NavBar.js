import { useEffect, useRef, useState, useContext } from "react";
import { NavLink, Link, useNavigate } from "react-router-dom";
import Logo from "../../img/Logo.png";
import style from "./NavBar.module.css";
import {
  FaUser,
  FaBars,
  FaArrowLeft,
  FaPlus,
  FaBell,
  FaRegComment,
  FaSignOutAlt,
} from "react-icons/fa";
import { FiHome, FiImage, FiCompass, FiUsers, FiInfo, FiBookOpen, FiShoppingBag, FiCalendar } from "react-icons/fi";
import MenuLateral from "../menuLateral/menuLateral";
import { NavBarContext } from "./NavBarContext";
import { mockUsuario } from "./mockSessao";

const LINKS = [
  { label: "Feed", to: "/feed", icone: <FiHome /> },
  { label: "Galerias", to: "/galerias", icone: <FiImage /> },
  { label: "Explorar", to: "/explorar", icone: <FiCompass /> },
  { label: "Artistas", to: "/artistas", icone: <FiUsers /> },
  { label: "Cursos", to: "/cursos", icone: <FiBookOpen /> },
  { label: "Materiais", to: "/materiais", icone: <FiShoppingBag /> },   
  { label: "Eventos", to: "/eventos-noticias", icone: <FiCalendar /> },
  { label: "Sobre nós", to: "/sobre", icone: <FiInfo /> },
];

function getIniciais(nome = "") {
  return nome.trim().split(" ").filter(Boolean).slice(0, 2).map((p) => p[0].toUpperCase()).join("");
}

// NavBar única da plataforma (desktop; em mobile/tablet quem aparece é o
// NavMobile, exceto na Home onde esta assume o layout com hambúrguer).
// É renderizada UMA vez pelo LayoutMobile — as páginas não precisam de a
// importar. `global` é passado só pelo LayoutMobile.
function NavBar({ global = false }) {
  const jaExisteGlobal = useContext(NavBarContext);
  const navigate = useNavigate();
  const usuario = mockUsuario; // TODO (API): utilizador autenticado
  const [isOpen, setIsOpen] = useState(false);
  const [menuAberto, setMenuAberto] = useState(false);
  const menuRef = useRef(null);
  const navRef = useRef(null);
  const hamburgerRef = useRef(null);

  // fecha o menu do avatar ao clicar fora ou com Esc
  useEffect(() => {
    if (!menuAberto) return;
    function fora(e) {
      if (menuRef.current && !menuRef.current.contains(e.target)) setMenuAberto(false);
    }
    function tecla(e) {
      if (e.key === "Escape") setMenuAberto(false);
    }
    document.addEventListener("mousedown", fora);
    document.addEventListener("keydown", tecla);
    return () => {
      document.removeEventListener("mousedown", fora);
      document.removeEventListener("keydown", tecla);
    };
  }, [menuAberto]);

  // página que ainda importa a sua própria NavBar: não duplica
  if (jaExisteGlobal && !global) return null;

  function closeMenu() {
    setIsOpen(false);
  }

  function sair() {
    // TODO (API): terminar a sessão (logout) antes de navegar
    setMenuAberto(false);
    navigate("/login");
  }

  return (
    <nav className={style.Container} aria-label="Navegação principal" ref={navRef}>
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

      <ul className={style.Navbar_links}>
        {LINKS.map((link) => (
          <li key={link.to}>
            <NavLink
              className={({ isActive }) =>
                isActive ? `${style.links} ${style.active}` : style.links
              }
              to={link.to}
              onClick={closeMenu}
            >
              {link.label}
            </NavLink>
          </li>
        ))}
      </ul>

      {/* Menu lateral (só mobile/tablet) */}
      <MenuLateral
        aberto={isOpen}
        aoFechar={closeMenu}
        links={LINKS}
        ancoraRef={navRef}
        gatilhoRef={hamburgerRef}
      />

      {/* ===== Ações (desktop) ===== */}
      <div className={style.acoes}>
        {usuario ? (
          <>
            <Link to="/publicar" className={style.btnPublicar}>
              <FaPlus aria-hidden="true" /> Publicar
            </Link>

            <Link
              to="/notificacoes"
              className={style.iconeBtn}
              aria-label={`Notificações${usuario.notificacoesNaoLidas ? `, ${usuario.notificacoesNaoLidas} novas` : ""}`}
            >
              <FaBell />
              {usuario.notificacoesNaoLidas > 0 && (
                <span className={style.contador}>{usuario.notificacoesNaoLidas}</span>
              )}
            </Link>

            <Link
              to="/mensagens"
              className={style.iconeBtn}
              aria-label={`Mensagens${usuario.mensagensNaoLidas ? `, ${usuario.mensagensNaoLidas} novas` : ""}`}
            >
              <FaRegComment />
              {usuario.mensagensNaoLidas > 0 && (
                <span className={style.contador}>{usuario.mensagensNaoLidas}</span>
              )}
            </Link>

            <div className={style.perfilWrap} ref={menuRef}>
              <button
                className={style.avatarBtn}
                onClick={() => setMenuAberto((o) => !o)}
                aria-haspopup="menu"
                aria-expanded={menuAberto}
                aria-label="Menu do perfil"
              >
                {usuario.foto ? (
                  <img src={usuario.foto} alt="" />
                ) : (
                  <span>{getIniciais(usuario.nome)}</span>
                )}
              </button>

              {menuAberto && (
                <div className={style.menuPerfil} role="menu">
                  <span className={style.menuNome}>{usuario.nome}</span>
                  <Link
                    to={usuario.perfilTo}
                    role="menuitem"
                    className={style.menuItem}
                    onClick={() => setMenuAberto(false)}
                  >
                    <FaUser aria-hidden="true" /> O meu perfil
                  </Link>
                  <button role="menuitem" className={style.menuItem} onClick={sair}>
                    <FaSignOutAlt aria-hidden="true" /> Sair
                  </button>
                </div>
              )}
            </div>
          </>
        ) : (
          <>
            <Link to="/login" className={style.btnEntrar}>
              Entrar
            </Link>
            <Link to="/cadastro" className={style.btnPublicar}>
              Cadastrar
            </Link>
          </>
        )}
      </div>

      {/* ===== Ação única (mobile/tablet na Home) ===== */}
      <Link
        to={usuario ? "/mensagens" : "/login"}
        className={style.acaoMobile}
        aria-label={usuario ? "Mensagens" : "Entrar"}
        onClick={closeMenu}
      >
        {usuario ? <FaRegComment /> : <FaUser />}
      </Link>
    </nav>
  );
}

export default NavBar;