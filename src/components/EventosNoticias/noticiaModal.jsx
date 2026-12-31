import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { Link } from "react-router-dom";
import { FaTimes, FaArrowRight, FaRegClock } from "react-icons/fa";
import { formatarHaQuanto } from "./mockEventosNoticias";
import style from "./noticiaModal.module.css";

function getIniciais(nome = "") {
  return nome.trim().split(" ").filter(Boolean).slice(0, 2).map((p) => p[0].toUpperCase()).join("");
}

// Leitor da notícia: Esc fecha, Tab fica preso dentro da janela, o scroll da
// página fica bloqueado e é renderizado no <body> (portal).
function NoticiaModal({ noticia, aoFechar }) {
  const dialogRef = useRef(null);
  const fecharRef = useRef(null);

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
      if (e.key === "Tab" && dialogRef.current) {
        const focaveis = dialogRef.current.querySelectorAll('a[href], button:not([disabled])');
        if (!focaveis.length) return;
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
    }
    document.addEventListener("keydown", aoTecla);
    return () => document.removeEventListener("keydown", aoTecla);
  });

  const { autor } = noticia;

  return createPortal(
    <div className={style.fundo} onMouseDown={(e) => e.target === e.currentTarget && aoFechar()}>
      <article
        className={style.janela}
        role="dialog"
        aria-modal="true"
        aria-labelledby="noticia-titulo"
        ref={dialogRef}
      >
        <button ref={fecharRef} type="button" className={style.fechar} onClick={aoFechar} aria-label="Fechar">
          <FaTimes />
        </button>

        <div className={style.capa}>
          <img src={noticia.capa} alt="" />
        </div>

        <div className={style.conteudo}>
          <span className={style.categoria}>{noticia.categoria}</span>
          <h2 id="noticia-titulo">{noticia.titulo}</h2>

          <div className={style.autor}>
            <span className={style.avatar} aria-hidden="true">{getIniciais(autor.nome)}</span>
            <div>
              {autor.to ? (
                <Link to={autor.to} onClick={aoFechar} className={style.autorNome}>{autor.nome}</Link>
              ) : (
                <span className={style.autorNome}>{autor.nome}</span>
              )}
              <span className={style.autorMeta}>
                {autor.tipo === "plataforma" ? "Equipa da plataforma" : autor.tipo === "galeria" ? "Galeria" : "Artista"} · {formatarHaQuanto(noticia.publicadaEm)} ·{" "}
                <FaRegClock aria-hidden="true" /> {noticia.leituraMin} min de leitura
              </span>
            </div>
          </div>

          <div className={style.texto}>
            {noticia.corpo.map((par, n) => (<p key={n}>{par}</p>))}
          </div>

          {autor.to ? (
            <Link to={autor.to} className={style.btnSec} onClick={aoFechar}>
              Ver {autor.tipo === "galeria" ? "galeria" : "artista"} <FaArrowRight aria-hidden="true" />
            </Link>
          ) : (
            <Link to="/eventos-noticias?aba=noticias" className={style.btnSec} onClick={aoFechar}>
              Mais notícias <FaArrowRight aria-hidden="true" />
            </Link>
          )}
        </div>
      </article>
    </div>,
    document.body
  );
}

export default NoticiaModal;