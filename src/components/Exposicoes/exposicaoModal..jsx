import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Link } from "react-router-dom";
import {
  FaTimes,
  FaChevronLeft,
  FaChevronRight,
  FaPlay,
  FaMapMarkerAlt,
  FaRegCalendarAlt,
  FaBell,
  FaRegBell,
  FaArrowRight,
} from "react-icons/fa";
import { formatarPeriodo } from "./mockExposicoes";
import style from "./exposicaoModal.module.css";

// Janela com as fotos e o vídeo da exposição.
// - Esc fecha, ← → mudam de foto, Tab fica preso dentro da janela
// - o scroll da página por trás fica bloqueado enquanto está aberta
// - é renderizada no <body> (portal) para não ser cortada por nenhum
//   contentor do Feed
function ExposicaoModal({ exposicao, lembrar, aoLembrar, aoFechar }) {
  const { estado } = exposicao;

  // mídia unificada: vídeo primeiro (se existir), depois as fotos
  const midias = useMemo(() => {
    const lista = exposicao.fotos.map((src, i) => ({
      tipo: "foto",
      src,
      alt: `${exposicao.titulo} — foto ${i + 1}`,
    }));
    if (exposicao.video) {
      lista.unshift({
        tipo: "video",
        src: exposicao.video.src,
        poster: exposicao.video.poster,
        alt: exposicao.video.titulo || `Vídeo de ${exposicao.titulo}`,
      });
    }
    return lista;
  }, [exposicao]);

  const [i, setI] = useState(0);
  const dialogRef = useRef(null);
  const fecharRef = useRef(null);
  const miniRef = useRef(null);
  const atual = midias[i];

  const irPara = (n) => setI((n + midias.length) % midias.length);

  // bloqueia o scroll, devolve o foco ao botão que abriu a janela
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

  // teclado: Esc, setas e "armadilha" de foco
  useEffect(() => {
    function aoTecla(e) {
      if (e.key === "Escape") return aoFechar();
      if (e.key === "ArrowLeft" && e.target.tagName !== "VIDEO") irPara(i - 1);
      if (e.key === "ArrowRight" && e.target.tagName !== "VIDEO") irPara(i + 1);
      if (e.key === "Tab" && dialogRef.current) {
        const focaveis = dialogRef.current.querySelectorAll(
          'a[href], button:not([disabled]), video[controls], [tabindex]:not([tabindex="-1"])'
        );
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

  // mantém a miniatura ativa visível na tira
  useEffect(() => {
    miniRef.current?.children[i]?.scrollIntoView({ block: "nearest", inline: "center" });
  }, [i]);

  return createPortal(
    <div
      className={style.fundo}
      onMouseDown={(e) => e.target === e.currentTarget && aoFechar()}
    >
      <div
        className={style.janela}
        role="dialog"
        aria-modal="true"
        aria-labelledby="exp-titulo"
        ref={dialogRef}
      >
        <button
          ref={fecharRef}
          type="button"
          className={style.fechar}
          onClick={aoFechar}
          aria-label="Fechar"
        >
          <FaTimes />
        </button>

        {/* ===== Palco: foto ou vídeo ===== */}
        <div className={style.palco}>
          <div className={style.midia}>
            {atual.tipo === "video" ? (
              // Para YouTube/Vimeo troca este <video> por:
              // <iframe src="https://www.youtube.com/embed/ID" title={atual.alt}
              //   allow="fullscreen" allowFullScreen />
              <video
                key={atual.src}
                src={atual.src}
                poster={atual.poster}
                controls
                playsInline
                preload="metadata"
              >
                O teu navegador não suporta vídeo.
              </video>
            ) : (
              <img key={atual.src} src={atual.src} alt={atual.alt} />
            )}
          </div>

          {midias.length > 1 && (
            <>
              <button
                type="button"
                className={`${style.seta} ${style.anterior}`}
                onClick={() => irPara(i - 1)}
                aria-label="Anterior"
              >
                <FaChevronLeft />
              </button>
              <button
                type="button"
                className={`${style.seta} ${style.seguinte}`}
                onClick={() => irPara(i + 1)}
                aria-label="Seguinte"
              >
                <FaChevronRight />
              </button>
            </>
          )}

          <span className={style.contador} aria-live="polite">
            {i + 1} / {midias.length}
          </span>

          {midias.length > 1 && (
            <div className={style.minis} ref={miniRef}>
              {midias.map((m, n) => (
                <button
                  type="button"
                  key={m.src}
                  className={n === i ? `${style.mini} ${style.miniAtiva}` : style.mini}
                  onClick={() => setI(n)}
                  aria-label={m.tipo === "video" ? "Ver vídeo" : `Ver foto ${n + (exposicao.video ? 0 : 1)}`}
                  aria-current={n === i}
                >
                  <img src={m.tipo === "video" ? m.poster : m.src} alt="" loading="lazy" />
                  {m.tipo === "video" && (
                    <span className={style.miniPlay}>
                      <FaPlay aria-hidden="true" />
                    </span>
                  )}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* ===== Informação ===== */}
        <div className={style.info}>
          <span className={`${style.estado} ${style[`estado_${estado.chave}`]}`}>
            {estado.rotulo}
          </span>

          <h2 id="exp-titulo">{exposicao.titulo}</h2>

          <Link to={exposicao.galeria.to} className={style.galeria} onClick={aoFechar}>
            {exposicao.galeria.nome}
          </Link>

          <ul className={style.detalhes}>
            <li>
              <FaRegCalendarAlt aria-hidden="true" />
              {formatarPeriodo(exposicao.inicio, exposicao.fim)}
            </li>
            <li>
              <FaMapMarkerAlt aria-hidden="true" />
              {exposicao.local}, {exposicao.cidade}
            </li>
          </ul>

          <p className={style.descricao}>{exposicao.descricao}</p>

          {exposicao.artistas?.length > 0 && (
            <div className={style.artistas}>
              <h3>Artistas</h3>
              <ul>
                {exposicao.artistas.map((a) => (
                  <li key={a}>{a}</li>
                ))}
              </ul>
            </div>
          )}

          <div className={style.acoes}>
            {estado.proxima && (
              <button
                type="button"
                className={lembrar ? `${style.btn} ${style.btnLembrado}` : style.btn}
                onClick={aoLembrar}
                aria-pressed={lembrar}
              >
                {lembrar ? <FaBell aria-hidden="true" /> : <FaRegBell aria-hidden="true" />}
                {lembrar ? "Lembrete ativo" : "Lembrar-me"}
              </button>
            )}
            <Link to={exposicao.galeria.to} className={style.btnSec} onClick={aoFechar}>
              Ver galeria <FaArrowRight aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}

export default ExposicaoModal;