import { Link } from "react-router-dom";
import { FaTrophy, FaEye, FaArrowRight } from "react-icons/fa";
import { obterObraDoMes } from "./mockObraDoMes";
import { formatarNumero } from "../../utils/formatar";
import style from "./ObraDoMes.module.css";

// Por agora os números de visualizações ficam escondidos. Põe `true` para
// voltarem a aparecer (no destaque e no pódio).
const MOSTRAR_VISUALIZACOES = false;

// Obra com mais visualizações no mês anterior (mês já fechado).
// Uso (no Feed):  <ObraDoMes />
// Se ainda não houver dados desse mês, o componente não aparece.
function ObraDoMes() {
  const dados = obterObraDoMes();
  if (!dados) return null;
  const { periodo, vencedora, podio } = dados;

  return (
    <section className={style.secao} aria-labelledby="titulo-obra-do-mes">
      <Link to={`/obra/${vencedora.id}`} className={style.imagemLink} aria-label={`Ver a obra ${vencedora.titulo}`}>
        <img src={vencedora.imagem} alt={vencedora.titulo} />
        <span className={style.selo}>
          <FaTrophy aria-hidden="true" /> 1.º lugar
        </span>
      </Link>

      <div className={style.conteudo}>
        <span className={style.etiqueta}>Obra do Mês · {periodo.rotulo}</span>

        <h2 id="titulo-obra-do-mes" className={style.titulo}>{vencedora.titulo}</h2>
        <p className={style.autor}>
          {vencedora.artistaId ? (
            <>por <Link to={`/artista/${vencedora.artistaId}`}>{vencedora.artistaNome}</Link></>
          ) : (
            <>por {vencedora.artistaNome}</>
          )}
          <span className={style.categoria}>{vencedora.categoria}</span>
        </p>

        {MOSTRAR_VISUALIZACOES && (
          <div className={style.numero}>
            <FaEye aria-hidden="true" />
            <strong>{formatarNumero(vencedora.visualizacoes)}</strong>
            <span>visualizações em {periodo.nomeMes.toLowerCase()}</span>
          </div>
        )}

        <p className={style.descricao}>
          A obra mais vista da plataforma em {periodo.nomeMes.toLowerCase()}.
        </p>

        <Link to={`/obra/${vencedora.id}`} className={style.botao}>
          Ver obra <FaArrowRight aria-hidden="true" />
        </Link>

        {podio.length > 0 && (
          <div className={style.podio}>
            <span className={style.podioTitulo}>Também no pódio</span>
            <ul>
              {podio.map((o) => (
                <li key={o.id}>
                  <Link to={`/obra/${o.id}`} className={style.podioItem}>
                    <img src={o.imagem} alt="" />
                    <span className={style.podioTexto}>
                      <strong>{o.posicao}.º · {o.titulo}</strong>
                      <small>
                        {MOSTRAR_VISUALIZACOES
                          ? `${formatarNumero(o.visualizacoes)} visualizações`
                          : o.artistaNome}
                      </small>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}

export default ObraDoMes;