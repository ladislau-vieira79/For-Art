import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { Link } from "react-router-dom";
import {
  FaTimes,
  FaCheck,
  FaRegClock,
  FaRegCalendarAlt,
  FaMapMarkerAlt,
  FaUsers,
  FaLayerGroup,
  FaBoxOpen,
  FaRegComment,
} from "react-icons/fa";
import { formatarKz } from "../../utils/formatar";
import { formatarInicio, descricaoLocal } from "./mockCursos";
import style from "./cursoModal.module.css";

// Detalhes do curso + inscrição.
// TODO (API): o botão "Inscrever-me" deve fazer um POST (e, se for pago,
// seguir para o pagamento); hoje só marca como inscrito no navegador.
function CursoModal({ curso, inscrito, aoInscrever, aoFechar }) {
  const dialogRef = useRef(null);
  const fecharRef = useRef(null);
  const preco = curso.precoKz > 0 ? formatarKz(curso.precoKz) : "Grátis";
  const ocupacao = Math.round((curso.vagas.ocupadas / curso.vagas.total) * 100);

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
        const f = dialogRef.current.querySelectorAll(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (!f.length) return;
        const primeiro = f[0];
        const ultimo = f[f.length - 1];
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

  return createPortal(
    <div
      className={style.fundo}
      onMouseDown={(e) => e.target === e.currentTarget && aoFechar()}
    >
      <div
        className={style.janela}
        role="dialog"
        aria-modal="true"
        aria-labelledby="curso-titulo"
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

        <div className={style.scroll}>
          <div className={style.capa}>
            <img src={curso.imagem} alt="" />
            <span className={style.categoria}>{curso.categoria}</span>
          </div>

          <div className={style.conteudo}>
            <p className={style.instrutor}>
              <span className={style.tipo}>
                {curso.instrutor.tipo === "galeria" ? "Galeria" : "Artista"}
              </span>
              <Link to={curso.instrutor.to} onClick={aoFechar}>
                {curso.instrutor.nome}
              </Link>
            </p>

            <h2 id="curso-titulo">{curso.titulo}</h2>
            <p className={style.descricao}>{curso.descricao}</p>

            <ul className={style.fatos}>
              <li>
                <FaRegClock aria-hidden="true" />
                <span>
                  <small>Duração</small>
                  {curso.duracao} · {curso.aulas} {curso.aulas === 1 ? "aula" : "aulas"}
                </span>
              </li>
              <li>
                <FaLayerGroup aria-hidden="true" />
                <span>
                  <small>Nível</small>
                  {curso.nivel}
                </span>
              </li>
              <li>
                <FaMapMarkerAlt aria-hidden="true" />
                <span>
                  <small>{curso.modalidade}</small>
                  {descricaoLocal(curso)}
                </span>
              </li>
              <li>
                <FaRegCalendarAlt aria-hidden="true" />
                <span>
                  <small>Início</small>
                  {formatarInicio(curso.inicio)} · {curso.horario}
                </span>
              </li>
            </ul>

            <h3>O que vais aprender</h3>
            <ul className={style.aprender}>
              {curso.aprenderas.map((a) => (
                <li key={a}>
                  <FaCheck aria-hidden="true" /> {a}
                </li>
              ))}
            </ul>

            <p className={style.materiais}>
              <FaBoxOpen aria-hidden="true" /> {curso.materiais}
            </p>

            <div className={style.vagas}>
              <div className={style.vagasTopo}>
                <span>
                  <FaUsers aria-hidden="true" /> {curso.vagas.ocupadas} inscritos
                </span>
                <strong className={curso.ultimasVagas ? style.vagasPoucas : undefined}>
                  {curso.esgotado
                    ? "Esgotado"
                    : `${curso.vagasRestantes} ${curso.vagasRestantes === 1 ? "vaga" : "vagas"}`}
                </strong>
              </div>
              <div className={style.barra} aria-hidden="true">
                <span style={{ width: `${ocupacao}%` }} />
              </div>
            </div>
          </div>
        </div>

        <footer className={style.rodape}>
          <div className={style.precoBox}>
            <small>Preço</small>
            <strong className={curso.precoKz > 0 ? undefined : style.gratis}>{preco}</strong>
          </div>

          <Link to="/mensagens" className={style.btnSec} onClick={aoFechar}>
            <FaRegComment aria-hidden="true" /> Perguntar
          </Link>

          {inscrito ? (
            <button type="button" className={`${style.btn} ${style.btnFeito}`} disabled>
              <FaCheck aria-hidden="true" /> Inscrito
            </button>
          ) : (
            <button
              type="button"
              className={style.btn}
              onClick={() => aoInscrever(curso)}
              disabled={curso.esgotado}
            >
              {curso.esgotado ? "Esgotado" : "Inscrever-me"}
            </button>
          )}
        </footer>
      </div>
    </div>,
    document.body
  );
}

export default CursoModal;