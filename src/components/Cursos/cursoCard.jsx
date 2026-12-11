import { FaRegClock, FaMapMarkerAlt, FaRegCalendarAlt, FaArrowRight } from "react-icons/fa";
import { formatarKz } from "../../utils/formatar";
import { formatarInicio, descricaoLocal } from "./mockCursos";
import style from "./cursoCard.module.css";

// Card de curso (página Cursos). O card inteiro abre os detalhes: o botão
// do título estica-se por cima do card.
function CursoCard({ curso, aoAbrir, inscrito }) {
  const preco = curso.precoKz > 0 ? formatarKz(curso.precoKz) : "Grátis";

  return (
    <article className={style.card}>
      <div className={style.imagemBox}>
        <img className={style.imagem} src={curso.imagem} alt="" loading="lazy" />
        <div className={style.degrade} aria-hidden="true" />

        <span className={style.categoria}>{curso.categoria}</span>

        {inscrito ? (
          <span className={`${style.selo} ${style.seloInscrito}`}>Inscrito ✓</span>
        ) : curso.esgotado ? (
          <span className={`${style.selo} ${style.seloEsgotado}`}>Esgotado</span>
        ) : curso.ultimasVagas ? (
          <span className={`${style.selo} ${style.seloUltimas}`}>
            Últimas {curso.vagasRestantes} vagas
          </span>
        ) : null}
      </div>

      <div className={style.corpo}>
        <p className={style.instrutor}>
          <span className={style.tipo}>
            {curso.instrutor.tipo === "galeria" ? "Galeria" : "Artista"}
          </span>
          <span className={style.instrutorNome}>{curso.instrutor.nome}</span>
        </p>

        <h3 className={style.titulo}>
          <button type="button" className={style.abrir} onClick={() => aoAbrir(curso)}>
            {curso.titulo}
          </button>
        </h3>

        <ul className={style.meta}>
          <li>
            <FaRegClock aria-hidden="true" /> {curso.duracao} · {curso.nivel}
          </li>
          <li>
            <FaMapMarkerAlt aria-hidden="true" /> {descricaoLocal(curso)}
          </li>
          <li>
            <FaRegCalendarAlt aria-hidden="true" /> Começa a {formatarInicio(curso.inicio)}
          </li>
        </ul>

        <div className={style.rodape}>
          <span className={curso.precoKz > 0 ? style.preco : `${style.preco} ${style.gratis}`}>
            {preco}
          </span>
          <span className={style.ver}>
            Ver curso <FaArrowRight aria-hidden="true" />
          </span>
        </div>
      </div>
    </article>
  );
}

export default CursoCard;