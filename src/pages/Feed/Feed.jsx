
import { Fragment, useState } from "react";
import PostCard from "../../pages/Feed/PostCard/PostCard";
import TopArtistas from "../../components/TopArtistas/TopArtistas";
import Stories from "../../components/Stories/stories";
import ArtistaDaSemana from "../../components/Descobrir/artistaDaSemana";
import NovosTalentos from "../../components/Descobrir/novosTalentos";
import ExposicoesDestaque from "../../components/Exposicoes/exposicoesDestaque";
import CursosNoFeed from "../../components/Cursos/cursoNoFeed";
import { mockPosts, mockSugestoes } from "./Mockfeed";
import style from "./Feed.module.css";

function getIniciais(nome = "") {
  return nome.trim().split(" ").filter(Boolean).slice(0, 2).map((p) => p[0].toUpperCase()).join("");
}

function Feed() {
  const [sugestoes, setSugestoes] = useState(
    mockSugestoes.map((s) => ({ ...s, seguindo: false }))
  );

  function alternarSeguir(id) {
    setSugestoes((lista) =>
      lista.map((s) => (s.id === id ? { ...s, seguindo: !s.seguindo } : s))
    );
  }

  return (
    <div className={style.layout}>
      {/* ===== Feed central ===== */}
      <main className={style.feed}>
        {/* Stories no topo do Feed */}
        <Stories />

        {/* Visibilidade para novos talentos (ponto 1): artista escolhido
            por um curador logo no topo do Feed */}
        <ArtistaDaSemana variante="feed" />

        {/* Top artistas da semana — tablet/mobile (no desktop fica na coluna da direita) */}
        <TopArtistas variante="feed" />

        {mockPosts.map((post, i) => (
          <Fragment key={post.id}>
            <PostCard post={post} />
            {/* depois do 2.º post (ou no fim, se houver menos posts) */}
            {i === Math.min(1, mockPosts.length - 1) && (
              <NovosTalentos variante="feed" />
            )}
            {i === Math.min(3, mockPosts.length - 1) && <ExposicoesDestaque />}
            {i === Math.min(5, mockPosts.length - 1) && <CursosNoFeed />}
          </Fragment>
        ))}
      </main>

      {/* ===== Coluna direita (só desktop) ===== */}
      <aside className={style.asideDesktop}>
        <TopArtistas variante="lateral" />

        <div className={style.card}>
          <div className={style.cardTitulo}>Sugestões para seguir</div>
          {sugestoes.map((s) => (
            <div key={s.id} className={style.sugestaoLinha}>
              <div className={style.topAvatar}>
                {s.foto ? <img src={s.foto} alt={s.nome} /> : <span>{getIniciais(s.nome)}</span>}
              </div>
              <div className={style.topInfo}>
                <span className={style.topNome}>{s.nome}</span>
                <span className={style.topViews}>{s.tecnica}</span>
              </div>
              <button
                className={s.seguindo ? `${style.seguirBtn} ${style.seguindo}` : style.seguirBtn}
                onClick={() => alternarSeguir(s.id)}
              >
                {s.seguindo ? "A seguir" : "Seguir"}
              </button>
            </div>
          ))}
        </div>
      </aside>
    </div>
  );
}

export default Feed;