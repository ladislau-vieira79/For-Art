import { useRef, useState } from "react";
import { FiTrendingUp, FiArrowRight } from "react-icons/fi";
import LinhaTop from "./LinhaTop";
import TopArtistasModal from "./TopArtistasModal";
import { mockTopArtistas, TOP_NO_FEED } from "./mockTopArtistas";
import style from "./TopArtistas.module.css";

// Secção "Top artistas da semana".
// Mostra os 3 primeiros; a seta do título abre o ranking completo.
//
// variante="feed"    → coluna central (visível só em tablet/mobile)
// variante="lateral" → coluna da direita do desktop
function TopArtistas({ variante = "feed" }) {
  const [aberto, setAberto] = useState(false);
  const botaoRef = useRef(null);

  // TODO (API): GET /api/artistas/top?periodo=semana&limite=3
  const topo = mockTopArtistas.slice(0, TOP_NO_FEED);

  const classe = [style.secao, variante === "lateral" ? style.lateral : style.noFeed].join(" ");

  return (
    <section className={classe} aria-labelledby={`top-${variante}`}>
      <header className={style.cabecalho}>
        <FiTrendingUp className={style.iconeTitulo} aria-hidden="true" />
        <h2 id={`top-${variante}`}>Top artistas da semana</h2>
        <button
          ref={botaoRef}
          type="button"
          className={style.verTodos}
          onClick={() => setAberto(true)}
          aria-label="Ver o ranking completo"
          aria-haspopup="dialog"
        >
          <FiArrowRight />
        </button>
      </header>

      <div className={style.lista}>
        {topo.map((a, i) => (
          <LinhaTop key={a.id} artista={a} posicao={i + 1} />
        ))}
      </div>

      {aberto && <TopArtistasModal aoFechar={() => setAberto(false)} />}
    </section>
  );
}

export default TopArtistas;