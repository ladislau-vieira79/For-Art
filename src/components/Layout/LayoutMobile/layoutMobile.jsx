import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import NavMobile from "../NavMobile/NavMobile";
import BarraInferior from "../BarraInferior/barraInferior";
import style from "./layoutMobile.module.css";

// Páginas SEM as barras mobile/tablet (Home, Login e Cadastro)
const SEM_BARRAS = ["/", "/home", "/login", "/cadastro"];

// Uso (uma única vez, à volta das rotas):
//   <LayoutMobile><Routes>...</Routes></LayoutMobile>
//
// Em mobile/tablet (≤ 1024px) mostra a barra de topo (NavMobile) e a barra
// inferior em todas as páginas, menos na Home. Em desktop não aparece nada.
function LayoutMobile({ children }) {
  const { pathname } = useLocation();
  const comBarras = !SEM_BARRAS.includes(pathname);

  // marca o <body> para o CSS esconder a NavBar clássica em mobile/tablet
  // (senão a página ficava com duas barras de topo)
  useEffect(() => {
    if (comBarras) document.body.setAttribute("data-barras-mobile", "");
    else document.body.removeAttribute("data-barras-mobile");
    return () => document.body.removeAttribute("data-barras-mobile");
  }, [comBarras]);

  if (!comBarras) return children;

  return (
    <>
      <NavMobile />
      <div className={style.conteudo}>{children}</div>
      <BarraInferior />
    </>
  );
}

export default LayoutMobile;