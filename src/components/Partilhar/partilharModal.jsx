import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  FaTimes,
  FaLink,
  FaCheck,
  FaWhatsapp,
  FaFacebookF,
  FaTelegramPlane,
  FaEnvelope,
  FaShareAlt,
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import style from "./partilharModal.module.css";

// Janela de partilha de um post.
// - partilha o link da OBRA (/obra/:id), que é a página pública do post
// - desktop: janela centrada · mobile: painel que sobe de baixo
// - Esc fecha, clicar fora fecha, Tab fica preso dentro da janela
// - renderizada no <body> (portal): fica por cima da NavBar e da barra inferior
//
// Props:
//   post          o post (usa obraId, obra, autor, imagem)
//   aoPartilhar   chamado quando a pessoa realmente partilha (para somar ao contador)
//   aoFechar
function PartilharModal({ post, aoPartilhar, aoFechar }) {
  const [copiado, setCopiado] = useState(false);
  const dialogRef = useRef(null);
  const fecharRef = useRef(null);
  const temporizador = useRef(null);

  // TODO (API): se o backend gerar links curtos/rastreáveis, vir de lá
  const link = `${window.location.origin}/obra/${post.obraId}`;
  const mensagem = `Vê "${post.obra}", de ${post.autor}, na For Art`;
  const u = encodeURIComponent(link);
  const t = encodeURIComponent(mensagem);

  const redes = [
    { nome: "WhatsApp", icone: <FaWhatsapp />, cor: "#25d366", href: `https://wa.me/?text=${t}%20${u}` },
    { nome: "Facebook", icone: <FaFacebookF />, cor: "#1877f2", href: `https://www.facebook.com/sharer/sharer.php?u=${u}` },
    { nome: "X", icone: <FaXTwitter />, cor: "#111111", href: `https://twitter.com/intent/tweet?text=${t}&url=${u}` },
    { nome: "Telegram", icone: <FaTelegramPlane />, cor: "#229ed9", href: `https://t.me/share/url?url=${u}&text=${t}` },
    { nome: "E-mail", icone: <FaEnvelope />, cor: "#ff6b00", href: `mailto:?subject=${t}&body=${t}%0A${u}` },
  ];

  // só aparece em dispositivos que têm a partilha nativa (telemóveis, Safari...)
  const temNativo = typeof navigator !== "undefined" && typeof navigator.share === "function";

  useEffect(() => {
    const focoAnterior = document.activeElement;
    const overflowAnterior = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    fecharRef.current?.focus();
    return () => {
      document.body.style.overflow = overflowAnterior;
      clearTimeout(temporizador.current);
      focoAnterior?.focus?.();
    };
  }, []);

  useEffect(() => {
    function aoTecla(e) {
      if (e.key === "Escape") return aoFechar();
      if (e.key !== "Tab") return;
      const focaveis = dialogRef.current?.querySelectorAll("button:not([disabled]), a[href], input");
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

  async function copiar() {
    let ok = false;
    try {
      await navigator.clipboard.writeText(link);
      ok = true;
    } catch {
      // sem permissão (http, iframe...): seleciona o texto para copiar à mão
      const campo = dialogRef.current?.querySelector("input");
      campo?.focus();
      campo?.select();
      try { ok = document.execCommand("copy"); } catch { /* ignora */ }
    }
    if (ok) {
      setCopiado(true);
      aoPartilhar?.();
      clearTimeout(temporizador.current);
      temporizador.current = setTimeout(() => setCopiado(false), 2200);
    }
  }

  async function partilharNativo() {
    try {
      await navigator.share({ title: post.obra, text: mensagem, url: link });
      aoPartilhar?.();
      aoFechar();
    } catch {
      /* a pessoa cancelou — não conta */
    }
  }

  return createPortal(
    <div className={style.fundo} onMouseDown={(e) => e.target === e.currentTarget && aoFechar()}>
      <div
        ref={dialogRef}
        className={style.janela}
        role="dialog"
        aria-modal="true"
        aria-labelledby="partilhar-titulo"
      >
        <span className={style.pega} aria-hidden="true" />

        <header className={style.topo}>
          <h2 id="partilhar-titulo">Partilhar</h2>
          <button ref={fecharRef} type="button" className={style.fechar} onClick={aoFechar} aria-label="Fechar">
            <FaTimes />
          </button>
        </header>

        <div className={style.corpo}>
          {/* o que vai ser partilhado */}
          <div className={style.resumo}>
            <img src={post.imagem} alt="" />
            <div>
              <strong>{post.obra}</strong>
              <span>por {post.autor}</span>
            </div>
          </div>

          <ul className={style.redes}>
            {redes.map((r) => (
              <li key={r.nome}>
                <a
                  href={r.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={style.rede}
                  onClick={() => aoPartilhar?.()}
                >
                  <span className={style.redeIcone} style={{ background: r.cor }}>{r.icone}</span>
                  <span>{r.nome}</span>
                </a>
              </li>
            ))}
            {temNativo && (
              <li>
                <button type="button" className={style.rede} onClick={partilharNativo}>
                  <span className={style.redeIcone} style={{ background: "#155eef" }}><FaShareAlt /></span>
                  <span>Mais</span>
                </button>
              </li>
            )}
          </ul>

          {/* copiar link */}
          <div className={style.linkCaixa}>
            <input type="text" readOnly value={link} aria-label="Link da obra" onFocus={(e) => e.target.select()} />
            <button
              type="button"
              className={copiado ? `${style.copiar} ${style.copiado}` : style.copiar}
              onClick={copiar}
            >
              {copiado ? <><FaCheck aria-hidden="true" /> Copiado</> : <><FaLink aria-hidden="true" /> Copiar</>}
            </button>
          </div>
          <p className={style.aviso} role="status" aria-live="polite">
            {copiado ? "Link copiado para a área de transferência." : ""}
          </p>
        </div>
      </div>
    </div>,
    document.body
  );
}

export default PartilharModal;