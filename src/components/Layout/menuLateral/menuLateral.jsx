import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { NavLink } from "react-router-dom";
import style from "./menuLateral.module.css";

// Menu lateral (gaveta) que abre ao clicar no hambúrguer, só em mobile/tablet.
// - Desliza da esquerda, por baixo da barra de topo, com fundo escurecido
// - Clicar no fundo, carregar em Esc ou escolher um link fecha o menu
// - O scroll da página fica bloqueado enquanto está aberto
//
// Props:
//   aberto      boolean
//   aoFechar    função
//   links       [{ label, to, icone: <Icone /> }]
//   ancoraRef   ref da barra de topo (o menu começa logo abaixo dela)
//   gatilhoRef  ref do botão hambúrguer (recebe o foco ao fechar)
function MenuLateral({ aberto, aoFechar, links, ancoraRef, gatilhoRef }) {
  const [topo, setTopo] = useState(72);
  const primeiroRef = useRef(null);

  // o menu começa exatamente onde acaba a barra de topo, mesmo que a
  // página esteja rolada (a NavBar da Home não é fixa)
  useLayoutEffect(() => {
    if (!aberto || !ancoraRef?.current) return;
    setTopo(Math.max(0, Math.round(ancoraRef.current.getBoundingClientRect().bottom)));
  }, [aberto, ancoraRef]);

  useEffect(() => {
    if (!aberto) return;

    const overflowAnterior = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    primeiroRef.current?.focus();

    function aoTecla(e) {
      if (e.key === "Escape") aoFechar();
    }

    // se o ecrã passar a desktop com o menu aberto (ex: rodar o tablet),
    // fecha e liberta o scroll
    const mq = window.matchMedia("(min-width: 1025px)");
    function aoMudarLargura(e) {
      if (e.matches) aoFechar();
    }

    document.addEventListener("keydown", aoTecla);
    mq.addEventListener("change", aoMudarLargura);

    const gatilho = gatilhoRef?.current;
    return () => {
      document.body.style.overflow = overflowAnterior;
      document.removeEventListener("keydown", aoTecla);
      mq.removeEventListener("change", aoMudarLargura);
      gatilho?.focus?.();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [aberto]);

  return createPortal(
    <div
      className={aberto ? `${style.raiz} ${style.aberto}` : style.raiz}
      style={{ "--topo": `${topo}px` }}
    >
      <div className={style.fundo} onClick={aoFechar} aria-hidden="true" />

      <nav className={style.painel} aria-label="Menu principal" aria-hidden={!aberto}>
        <ul>
          {links.map((link, i) => (
            <li key={link.to}>
              <NavLink
                to={link.to}
                ref={i === 0 ? primeiroRef : undefined}
                className={({ isActive }) =>
                  isActive ? `${style.item} ${style.ativo}` : style.item
                }
                onClick={aoFechar}
                tabIndex={aberto ? 0 : -1}
              >
                <span className={style.icone} aria-hidden="true">
                  {link.icone}
                </span>
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </div>,
    document.body
  );
}

export default MenuLateral;