import { FaPlay, FaCamera, FaMapMarkerAlt, FaRegCalendarAlt, FaBell, FaRegBell } from "react-icons/fa";
import { formatarPeriodo, TIPOS_EVENTO } from "./mockEventosNoticias";
import style from "./eventosNoticias.module.css";

// Cartão de um evento — usado no Feed (carrossel) e na página (grelha).
function CartaoEvento({ evento: ev, lembrar, aoLembrar, aoAbrir, grade = false }) {
  const { estado } = ev;
  return (
    <article className={grade ? `${style.cartao} ${style.cartaoGrade}` : style.cartao}>
      <div className={style.capaBox}>
        <img className={style.capa} src={ev.capa} alt={`${TIPOS_EVENTO[ev.tipo]} ${ev.titulo}`} loading="lazy" />
        <div className={style.degrade} aria-hidden="true" />
        <span className={`${style.estado} ${style[`estado_${estado.chave}`]}`}>{estado.rotulo}</span>
        {ev.video && <span className={style.play} aria-hidden="true"><FaPlay /></span>}
        <span className={style.midias}>
          {ev.video && (<span><FaPlay aria-hidden="true" /> Vídeo</span>)}
          <span><FaCamera aria-hidden="true" /> {ev.fotos.length}</span>
        </span>
      </div>

      <div className={style.corpo}>
        <span className={style.tipo}>{TIPOS_EVENTO[ev.tipo]}</span>
        <h3 className={style.titulo}>
          <button type="button" className={style.abrir} onClick={() => aoAbrir(ev.id)}>{ev.titulo}</button>
        </h3>
        <p className={style.galeria}>{ev.organizador.nome}</p>
        <ul className={style.meta}>
          <li><FaRegCalendarAlt aria-hidden="true" />{formatarPeriodo(ev.inicio, ev.fim)}</li>
          <li><FaMapMarkerAlt aria-hidden="true" />{ev.cidade}</li>
        </ul>
        <div className={style.rodape}>
          <span className={style.ver}>{estado.proxima ? "Ver detalhes" : ev.video ? "Ver fotos e vídeo" : "Ver fotos"}</span>
          {estado.proxima && (
            <button
              type="button"
              className={lembrar ? `${style.lembrar} ${style.lembrarAtivo}` : style.lembrar}
              onClick={() => aoLembrar(ev.id)}
              aria-pressed={lembrar}
              aria-label={lembrar ? `Remover lembrete de ${ev.titulo}` : `Lembrar-me de ${ev.titulo}`}
            >
              {lembrar ? <FaBell /> : <FaRegBell />}
            </button>
          )}
        </div>
      </div>
    </article>
  );
}

export default CartaoEvento;