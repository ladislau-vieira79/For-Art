import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Link } from "react-router-dom";
import { FaTimes, FaHeart, FaRegHeart, FaPaperPlane, FaRegTrashAlt } from "react-icons/fa";
import { mockUsuario } from "../Layout/NavBar/mockSessao";
import { LIMITE_COMENTARIO, ROTULO_TIPO, obterComentarios } from "./mockComentarios";
import style from "./comentariosModal.module.css";

function iniciais(nome = "") {
  return nome.trim().split(" ").filter(Boolean).slice(0, 2).map((p) => p[0].toUpperCase()).join("");
}

// Janela de comentários de um post.
// - desktop: janela centrada · mobile: painel que sobe de baixo
// - Esc fecha, clicar fora fecha, Tab fica preso dentro da janela
// - Enter envia, Shift+Enter muda de linha
// - renderizada no <body> (portal): fica por cima da NavBar e da barra inferior
//
// Props:
//   post         o post (usa id, autor e comentarios)
//   total        nº total de comentários a mostrar no título
//   aoAlterarTotal(delta)   avisa o PostCard quando alguém comenta/apaga
//   aoFechar
function ComentariosModal({ post, total, aoAlterarTotal, aoFechar }) {
  // TODO (API): carregar da API (com estado de "a carregar" e paginação)
  const [lista, setLista] = useState(() => obterComentarios(post.id));
  const [texto, setTexto] = useState("");
  const [respostaA, setRespostaA] = useState(null);
  const dialogRef = useRef(null);
  const listaRef = useRef(null);
  const campoRef = useRef(null);
  const fecharRef = useRef(null);

  const usuario = mockUsuario; // null = visitante
  const vazio = texto.trim().length === 0;

  // bloqueia o scroll por trás e devolve o foco a quem abriu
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

  // Esc fecha · Tab fica dentro da janela
  useEffect(() => {
    function aoTecla(e) {
      if (e.key === "Escape") return aoFechar();
      if (e.key !== "Tab") return;
      const focaveis = dialogRef.current?.querySelectorAll(
        "button:not([disabled]), textarea:not([disabled]), a[href]"
      );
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

  // a caixa de texto cresce com o conteúdo (até 4 linhas)
  useEffect(() => {
    const el = campoRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, 104)}px`;
  }, [texto]);

  function enviar() {
    if (vazio) return;
    const novo = {
      id: `novo-${Date.now()}`,
      autor: usuario.nome,
      foto: usuario.foto,
      perfil: usuario.perfilTo,
      texto: texto.trim(),
      tempo: "agora mesmo",
      gostos: 0,
      gostou: false,
      meu: true,
    };
    // TODO (API): POST /api/posts/:id/comentarios — usa a resposta do servidor
    setLista((l) => [...l, novo]);
    aoAlterarTotal?.(1);
    setTexto("");
    setRespostaA(null);
    // desce até ao comentário novo
    requestAnimationFrame(() => {
      listaRef.current?.scrollTo({ top: listaRef.current.scrollHeight, behavior: "smooth" });
    });
  }

  function aoTeclar(e) {
    if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
      e.preventDefault();
      enviar();
    }
  }

  function gostar(id) {
    // TODO (API): POST /api/comentarios/:id/gosto
    setLista((l) =>
      l.map((c) =>
        c.id === id ? { ...c, gostou: !c.gostou, gostos: c.gostos + (c.gostou ? -1 : 1) } : c
      )
    );
  }

  function apagar(id) {
    // TODO (API): DELETE /api/comentarios/:id
    setLista((l) => l.filter((c) => c.id !== id));
    aoAlterarTotal?.(-1);
  }

  function responder(c) {
    setRespostaA(c.autor);
    setTexto((t) => (t.startsWith(`@${c.autor}`) ? t : `@${c.autor} ${t}`));
    campoRef.current?.focus();
  }

  return createPortal(
    <div
      className={style.fundo}
      onMouseDown={(e) => e.target === e.currentTarget && aoFechar()}
    >
      <div
        ref={dialogRef}
        className={style.janela}
        role="dialog"
        aria-modal="true"
        aria-labelledby="comentarios-titulo"
      >
        <span className={style.pega} aria-hidden="true" />

        <header className={style.topo}>
          <h2 id="comentarios-titulo">
            Comentários <span className={style.total}>{total.toLocaleString("pt-PT")}</span>
          </h2>
          <button ref={fecharRef} type="button" className={style.fechar} onClick={aoFechar} aria-label="Fechar comentários">
            <FaTimes />
          </button>
        </header>

        <ul ref={listaRef} className={style.lista}>
          {lista.length === 0 && (
            <li className={style.vazio}>
              <strong>Ainda não há comentários.</strong>
              <span>Sê o primeiro a comentar a obra de {post.autor}.</span>
            </li>
          )}

          {lista.map((c) => (
            <li key={c.id} className={style.item}>
              {c.perfil ? (
                <Link
                  to={c.perfil}
                  className={`${style.avatar} ${style.avatarLink}`}
                  onClick={aoFechar}
                  aria-label={`Ver perfil de ${c.autor}`}
                >
                  {c.foto ? <img src={c.foto} alt="" /> : iniciais(c.autor)}
                </Link>
              ) : (
                <span className={style.avatar} aria-hidden="true">
                  {c.foto ? <img src={c.foto} alt="" /> : iniciais(c.autor)}
                </span>
              )}

              <div className={style.corpo}>
                <p className={style.texto}>
                  {c.perfil ? (
                    <Link to={c.perfil} className={style.nomeLink} onClick={aoFechar}>{c.autor}</Link>
                  ) : (
                    <strong>{c.autor}</strong>
                  )}
                  {c.tipo && c.tipo !== "artista" && (
                    <span className={`${style.selo} ${style[`selo_${c.tipo}`]}`}>{ROTULO_TIPO[c.tipo]}</span>
                  )}{" "}
                  {c.texto}
                </p>
                <div className={style.meta}>
                  <span>{c.tempo}</span>
                  {c.gostos > 0 && <span>{c.gostos} {c.gostos === 1 ? "gosto" : "gostos"}</span>}
                  {usuario && (
                    <button type="button" onClick={() => responder(c)}>Responder</button>
                  )}
                  {c.meu && (
                    <button type="button" className={style.apagar} onClick={() => apagar(c.id)}>
                      <FaRegTrashAlt aria-hidden="true" /> Apagar
                    </button>
                  )}
                </div>
              </div>

              <button
                type="button"
                className={c.gostou ? `${style.coracao} ${style.gostou}` : style.coracao}
                onClick={() => gostar(c.id)}
                aria-label={c.gostou ? "Retirar gosto" : "Gostar do comentário"}
                aria-pressed={c.gostou}
              >
                {c.gostou ? <FaHeart /> : <FaRegHeart />}
              </button>
            </li>
          ))}
        </ul>

        {usuario ? (
          <form
            className={style.rodape}
            onSubmit={(e) => {
              e.preventDefault();
              enviar();
            }}
          >
            {respostaA && (
              <p className={style.respondendo}>
                A responder a <strong>{respostaA}</strong>
                <button type="button" onClick={() => { setRespostaA(null); setTexto(""); }} aria-label="Cancelar resposta">
                  <FaTimes />
                </button>
              </p>
            )}
            <div className={style.linhaEscrita}>
              <span className={style.avatar} aria-hidden="true">
                {usuario.foto ? <img src={usuario.foto} alt="" /> : iniciais(usuario.nome)}
              </span>
              <textarea
                ref={campoRef}
                rows={1}
                value={texto}
                maxLength={LIMITE_COMENTARIO}
                placeholder="Escreve um comentário..."
                aria-label="Escreve um comentário"
                onChange={(e) => setTexto(e.target.value)}
                onKeyDown={aoTeclar}
              />
              <button type="submit" className={style.enviar} disabled={vazio} aria-label="Enviar comentário">
                <FaPaperPlane />
              </button>
            </div>
            {texto.length > LIMITE_COMENTARIO - 80 && (
              <small className={style.contador}>{texto.length}/{LIMITE_COMENTARIO}</small>
            )}
          </form>
        ) : (
          <div className={style.rodape}>
            <p className={style.convite}>
              <a href="/login">Entra</a> para comentar.
            </p>
          </div>
        )}
      </div>
    </div>,
    document.body
  );
}

export default ComentariosModal;