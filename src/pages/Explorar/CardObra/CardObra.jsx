import { useState } from "react";
import { Link } from "react-router-dom";
import { FaRegHeart, FaHeart, FaEye, FaArrowRight, FaFire } from "react-icons/fa";
import { formatarNumero, formatarKz } from "../../../utils/formatar";
import style from "./CardObra.module.css";

function getIniciais(nome = "") {
  return nome.trim().split(" ").filter(Boolean).slice(0, 2).map((p) => p[0].toUpperCase()).join("");
}

// Card de obra da página Explorar.
// O card inteiro é clicável (o link do título estica-se por cima do card),
// e o botão de favorito fica por cima, fora do link — HTML válido.
// TODO (API): guardar o favorito com um POST em vez de estado local.
function CardObra({ obra }) {
  const [favorito, setFavorito] = useState(false);
  const emAlta = obra.views >= 3000;
  const temPreco = obra.precoNumero != null;

  return (
    <article className={style.card}>
      <div className={style.imagemBox}>
        <img
          className={style.imagem}
          src={obra.imagem}
          alt={`${obra.Titulo_obra}, de ${obra.Nome_artista}`}
          loading="lazy"
        />

        <div className={style.degrade} aria-hidden="true" />

        <span className={style.categoria}>{obra.Categoria_Artista}</span>

        {emAlta && (
          <span className={style.emAlta}>
            <FaFire aria-hidden="true" /> Em alta
          </span>
        )}

        <span className={style.verObra} aria-hidden="true">
          Ver obra <FaArrowRight />
        </span>
      </div>

      <button
        type="button"
        className={favorito ? `${style.favorito} ${style.favoritoAtivo}` : style.favorito}
        onClick={() => setFavorito((f) => !f)}
        aria-pressed={favorito}
        aria-label={favorito ? "Remover dos favoritos" : "Guardar nos favoritos"}
      >
        {favorito ? <FaHeart /> : <FaRegHeart />}
      </button>

      <div className={style.corpo}>
        <h3 className={style.titulo}>
          <Link to={`/obra/${obra.id}`} className={style.link}>
            {obra.Titulo_obra}
          </Link>
        </h3>

        <p className={style.artista}>
          <span className={style.avatar} aria-hidden="true">
            {getIniciais(obra.Nome_artista)}
          </span>
          <span className={style.artistaNome}>{obra.Nome_artista}</span>
        </p>

        <div className={style.rodape}>
          <div className={style.precoBox}>
            <span className={style.precoRotulo}>{temPreco ? "Preço" : "Valor"}</span>
            <span className={temPreco ? style.preco : `${style.preco} ${style.consulta}`}>
              {temPreco ? formatarKz(obra.precoNumero) : "Sob consulta"}
            </span>
          </div>

          <span className={style.views} title="Visualizações">
            <FaEye aria-hidden="true" /> {formatarNumero(obra.views)}
          </span>
        </div>
      </div>
    </article>
  );
}

export default CardObra;