import { Link } from "react-router-dom";
import { FaArrowRight, FaRegClock, FaMapMarkerAlt } from "react-icons/fa";
import { formatarKz } from "../../utils/formatar";
import { cursosEmDestaque, descricaoLocal } from "./mockCursos";
import style from "./cursoNoFeed.module.css";

// Faixa de cursos para o Feed: desperta a curiosidade e leva à página /cursos.
// Cada card abre o curso já aberto em /cursos?curso=ID.
// Uso (no Feed):  <CursosNoFeed />
function CursosNoFeed({ quantidade = 5 }) {
  const cursos = cursosEmDestaque(quantidade);
  if (cursos.length === 0) return null;

  return (
    <section className={style.secao} aria-labelledby="titulo-cursos-feed">
      <header className={style.cabecalho}>
        <div>
          <span className={style.etiqueta}>Cursos</span>
          <h2 id="titulo-cursos-feed">Aprende com quem faz arte</h2>
          <p>Técnicas, materiais e carreira, com artistas e galerias da plataforma.</p>
        </div>
        <Link to="/cursos" className={style.verTodos}>
          Ver todos <FaArrowRight aria-hidden="true" />
        </Link>
      </header>

      <div className={style.trilho}>
        {cursos.map((c) => (
          <Link key={c.id} to={`/cursos?curso=${c.id}`} className={style.cartao}>
            <div className={style.imagemBox}>
              <img src={c.imagem} alt="" loading="lazy" />
              <span className={style.categoria}>{c.categoria}</span>
              <span className={c.precoKz > 0 ? style.preco : `${style.preco} ${style.gratis}`}>
                {c.precoKz > 0 ? formatarKz(c.precoKz) : "Grátis"}
              </span>
            </div>
            <div className={style.corpo}>
              <h3>{c.titulo}</h3>
              <p className={style.instrutor}>{c.instrutor.nome}</p>
              <p className={style.meta}>
                <span>
                  <FaRegClock aria-hidden="true" /> {c.duracao}
                </span>
                <span>
                  <FaMapMarkerAlt aria-hidden="true" /> {descricaoLocal(c)}
                </span>
              </p>
            </div>
          </Link>
        ))}

        <Link to="/cursos" className={style.maisCartao}>
          <span>
            Ver todos os cursos <FaArrowRight aria-hidden="true" />
          </span>
        </Link>
      </div>
    </section>
  );
}

export default CursosNoFeed;