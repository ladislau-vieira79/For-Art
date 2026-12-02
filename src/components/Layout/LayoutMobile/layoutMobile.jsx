import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import NavBar from "../NavBar/NavBar";
import { NavBarContext } from "../NavBar/NavBarContext";
import NavMobile from "../../Layout/NavMobile/NavMobile";
import BarraInferior from "../BarraInferior/barraInferior";
import style from "./layoutMobile.module.css";

// Sem NavBar global (têm o seu próprio ecrã): Login e Cadastro
const SEM_NAVBAR = ["/login", "/cadastro"];

// Sem as barras de mobile/tablet (NavMobile + barra inferior):
// Home (usa a NavBar com hambúrguer), Login e Cadastro
const SEM_BARRAS_MOBILE = ["/", "/home", ...SEM_NAVBAR];

// Uso (uma única vez, à volta das rotas):
//   <LayoutMobile><Routes>...</Routes></LayoutMobile>
//
// - Desktop: NavBar única no topo de todas as páginas (menos Login/Cadastro).
// - Mobile/tablet (≤ 1024px): NavMobile em cima + barra inferior, exceto na
//   Home (NavBar com hambúrguer), Login e Cadastro (sem barras).
function LayoutMobile({ children }) {
  const { pathname } = useLocation();
  const comNavBar = !SEM_NAVBAR.includes(pathname);
  const comBarrasMobile = !SEM_BARRAS_MOBILE.includes(pathname);

  // marca o <body> para o CSS esconder a NavBar em mobile/tablet quando o
  // NavMobile a substitui (senão ficavam duas barras de topo)
  useEffect(() => {
    if (comBarrasMobile) document.body.setAttribute("data-barras-mobile", "");
    else document.body.removeAttribute("data-barras-mobile");
    return () => document.body.removeAttribute("data-barras-mobile");
  }, [comBarrasMobile]);

  return (
    <NavBarContext.Provider value={comNavBar}>
      {comNavBar && <NavBar global />}
      {comBarrasMobile && <NavMobile />}
      <div className={comBarrasMobile ? style.conteudo : undefined}>{children}</div>
      {comBarrasMobile && <BarraInferior />}
    </NavBarContext.Provider>
  );
}

export default LayoutMobile;