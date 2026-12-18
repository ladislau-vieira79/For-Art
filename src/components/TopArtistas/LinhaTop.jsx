import { Link } from "react-router-dom";
import { FaCheckCircle } from "react-icons/fa";
import { FiArrowDown, FiArrowUp, FiChevronRight } from "react-icons/fi";
import style from "./TopArtistas.module.css";

function iniciais(nome = "") {
  return nome.trim().split(" ").filter(Boolean).slice(0, 2).map((p) => p[0].toUpperCase()).join("");
}

// Uma linha do ranking: posição · avatar · nome/@handle/variação · seta
function LinhaTop({ artista, posicao, aoNavegar }) {
  const subiu = artista.variacao >= 0;
  return (
    <Link
      to={`/artista/${artista.id}`}
      className={style.linha}
      onClick={aoNavegar}
      aria-label={`${posicao}.º lugar: ${artista.nome}`}
    >
      <span className={style.posicao} aria-hidden="true">{posicao}</span>

      <span className={style.avatar}>
        {artista.foto ? <img src={artista.foto} alt="" /> : <span>{iniciais(artista.nome)}</span>}
      </span>

      <span className={style.info}>
        <span className={style.nomeLinha}>
          <span className={style.nome}>{artista.nome}</span>
          {artista.verificado && (
            <FaCheckCircle className={style.selo} aria-label="Artista verificado" />
          )}
        </span>
        <span className={style.handle}>@{artista.handle}</span>
        <span className={subiu ? `${style.variacao} ${style.sobe}` : `${style.variacao} ${style.desce}`}>
          {subiu ? <FiArrowUp aria-hidden="true" /> : <FiArrowDown aria-hidden="true" />}
          {Math.abs(artista.variacao)}%
          <span className={style.srOnly}> {subiu ? "mais" : "menos"} visualizações que a semana passada</span>
        </span>
      </span>

      <FiChevronRight className={style.seta} aria-hidden="true" />
    </Link>
  );
}

export default LinhaTop;