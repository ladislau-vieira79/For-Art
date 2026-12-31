import { FaRegClock } from "react-icons/fa";
import { formatarHaQuanto } from "./mockEventosNoticias";
import style from "./eventosNoticias.module.css";

// Cartão de uma notícia — usado no Feed (carrossel) e na página (grelha).
function CartaoNoticia({ noticia: n, aoAbrir, grade = false }) {
  return (
    <article className={grade ? `${style.cartao} ${style.cartaoGrade}` : style.cartao}>
      <div className={style.capaBox}>
        <img className={style.capa} src={n.capa} alt="" loading="lazy" />
        <div className={style.degrade} aria-hidden="true" />
        <span className={`${style.estado} ${style.estado_noticia}`}>{n.categoria}</span>
      </div>
      <div className={style.corpo}>
        <h3 className={`${style.titulo} ${style.tituloNoticia}`}>
          <button type="button" className={style.abrir} onClick={() => aoAbrir(n.id)}>{n.titulo}</button>
        </h3>
        <p className={style.resumo}>{n.resumo}</p>
        <div className={style.autorLinha}>
          <span className={`${style.autorNome} ${style.autorPlataforma}`}>{n.autor.nome}</span>
          <span className={style.autorMeta}>
            {formatarHaQuanto(n.publicadaEm)} · <FaRegClock aria-hidden="true" /> {n.leituraMin} min
          </span>
        </div>
      </div>
    </article>
  );
}

export default CartaoNoticia;