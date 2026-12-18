import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { FiX } from "react-icons/fi";
import LinhaTop from "./LinhaTop";
import { mockTopArtistas } from "./mockTopArtistas";
import style from "./TopArtistasModal.module.css";
import linhaStyle from "./TopArtistas.module.css";

// Ranking completo. Janela centrada no desktop, painel que sobe de baixo no mobile.
// Esc / clicar fora / X fecham · Tab fica preso dentro · scroll da página bloqueado.
function TopArtistasModal({ aoFechar }) {
  const dialogRef = useRef(null);
  const fecharRef = useRef(null);

  // TODO (API): carregar o ranking completo (com paginação, se passar de ~50)
  const lista = mockTopArtistas;

  useEffect(() => {
    const focoAnterior = document.activeElement;
    const overflowAnterior = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    fecharRef.current?.focus();
    return () => {
      document.body.style.overflow = overflowAnterior;
      focoAnterior?.focus?.();
    };
  }, []);

  useEffect(() => {
    function aoTecla(e) {
      if (e.key === "Escape") return aoFechar();
      if (e.key !== "Tab") return;
      const focaveis = dialogRef.current?.querySelectorAll("button:not([disabled]), a[href]");
      if (!focaveis?.length) return;
      const primeiro = focaveis[0];
      const ultimo = focaveis[focaveis.length - 1];
      if (e.shiftKey && document.activeElement === primeiro) {
        e.preventDefault();
        ultimo.focus();
      } else if (!e.shiftKey && document.activeElement === ultimo) {
        e.preventDefault();
        primeiro.focus();
      }
    }
    document.addEventListener("keydown", aoTecla);
    return () => document.removeEventListener("keydown", aoTecla);
  }, [aoFechar]);

  return createPortal(
    <div className={style.fundo} onMouseDown={(e) => e.target === e.currentTarget && aoFechar()}>
      <div
        ref={dialogRef}
        className={style.janela}
        role="dialog"
        aria-modal="true"
        aria-labelledby="top-titulo"
      >
        <span className={style.pega} aria-hidden="true" />
        <header className={style.topo}>
          <div>
            <h2 id="top-titulo">Top artistas da semana</h2>
            <p>Os artistas mais vistos nos últimos 7 dias</p>
          </div>
          <button ref={fecharRef} type="button" className={style.fechar} onClick={aoFechar} aria-label="Fechar">
            <FiX />
          </button>
        </header>

        <div className={`${style.lista} ${linhaStyle.compacto}`}>
          {lista.map((a, i) => (
            <LinhaTop key={a.id} artista={a} posicao={i + 1} />
          ))}
        </div>
      </div>
    </div>,
    document.body
  );
}

export default TopArtistasModal;