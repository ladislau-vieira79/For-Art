import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { FaChevronLeft, FaChevronRight, FaRegImages, FaArrowRight } from "react-icons/fa";
import { listarEventos, listarNoticias, destaquesEventos, destaquesNoticias } from "./mockEventosNoticias";
import CartaoEvento from "./CartaoEventos";
import CartaoNoticia from "./CartaoNoticias";
import EventoModal from "./eventoModal";
import NoticiaModal from "./noticiaModal";
import style from "./eventosNoticias.module.css";

// Uso (no Feed):  <EventosNoticias />
// Eventos: exposições, workshops, palestras, performances... publicados por
// artistas OU galerias. Notícias: textos publicados por artistas OU galerias.
// TODO (API): carregar eventos e notícias com fetch; guardar o lembrete com
// um POST — hoje o estado vive só no navegador.

const ABAS = [
  { chave: "eventos", rotulo: "Eventos" },
  { chave: "noticias", rotulo: "Notícias" },
];

const FILTROS = [
  { chave: "todos", rotulo: "Todos" },
  { chave: "proximos", rotulo: "Próximos" },
  { chave: "exposicao", rotulo: "Exposições" },
  { chave: "workshop", rotulo: "Workshops" },
  { chave: "palestra", rotulo: "Palestras" },
  { chave: "outros", rotulo: "Outros" },
  { chave: "passados", rotulo: "Já aconteceram" },
];

function EventosNoticias() {
  const [aba, setAba] = useState("eventos");
  const [filtro, setFiltro] = useState("todos");
  const [eventoAberto, setEventoAberto] = useState(null);
  const [noticiaAberta, setNoticiaAberta] = useState(null);
  const [lembretes, setLembretes] = useState(() => new Set());
  const [pode, setPode] = useState({ esq: false, dir: false });
  const trilhoRef = useRef(null);

  const eventos = useMemo(() => (filtro === "todos" ? destaquesEventos() : listarEventos(filtro).slice(0, 6)), [filtro]);
  const noticias = useMemo(() => destaquesNoticias(), []);
  const eventoSel = eventoAberto
    ? listarEventos("todos").find((e) => e.id === eventoAberto)
    : null;
  const noticiaSel = noticiaAberta ? listarNoticias().find((n) => n.id === noticiaAberta) : null;

  function alternarLembrete(id) {
    setLembretes((atual) => {
      const novo = new Set(atual);
      if (novo.has(id)) novo.delete(id);
      else novo.add(id);
      return novo;
    });
  }

  // mostra/esconde as setas conforme há mais cards para os lados
  const medir = useCallback(() => {
    const el = trilhoRef.current;
    if (!el) return;
    setPode({
      esq: el.scrollLeft > 4,
      dir: el.scrollLeft + el.clientWidth < el.scrollWidth - 4,
    });
  }, []);

  useEffect(() => {
    trilhoRef.current?.scrollTo({ left: 0 });
    medir();
    window.addEventListener("resize", medir);
    return () => window.removeEventListener("resize", medir);
  }, [aba, filtro, medir]);

  function mover(sentido) {
    const el = trilhoRef.current;
    if (!el) return;
    el.scrollBy({ left: sentido * (el.clientWidth * 0.8), behavior: "smooth" });
  }

  const nome = aba === "eventos" ? "eventos" : "notícias";

  return (
    <section className={style.secao} aria-labelledby="titulo-eventos-noticias">
      <header className={style.cabecalho}>
        <div>
          <h2 id="titulo-eventos-noticias">Eventos e Notícias</h2>
          <p>O que está a acontecer no mundo da arte, publicado por artistas e galerias.</p>
        </div>

        <div className={style.setas}>
          <button type="button" onClick={() => mover(-1)} disabled={!pode.esq} aria-label={`${nome} anteriores`}>
            <FaChevronLeft />
          </button>
          <button type="button" onClick={() => mover(1)} disabled={!pode.dir} aria-label={`Mais ${nome}`}>
            <FaChevronRight />
          </button>
        </div>
      </header>

      <div className={style.abas} role="tablist" aria-label="Eventos ou notícias">
        {ABAS.map((a) => (
          <button
            key={a.chave}
            type="button"
            role="tab"
            aria-selected={aba === a.chave}
            className={aba === a.chave ? `${style.aba} ${style.abaAtiva}` : style.aba}
            onClick={() => setAba(a.chave)}
          >
            {a.rotulo}
          </button>
        ))}
      </div>

      {aba === "eventos" && (
        <div className={style.filtros} role="group" aria-label="Filtrar eventos">
          {FILTROS.map((f) => (
            <button
              key={f.chave}
              type="button"
              className={f.chave === filtro ? `${style.filtro} ${style.filtroAtivo}` : style.filtro}
              aria-pressed={f.chave === filtro}
              onClick={() => setFiltro(f.chave)}
            >
              {f.rotulo}
            </button>
          ))}
        </div>
      )}

      {/* ===================== EVENTOS ===================== */}
      {aba === "eventos" &&
        (eventos.length === 0 ? (
          <div className={style.vazio}>
            <FaRegImages aria-hidden="true" />
            <p>Ainda não há eventos nesta lista.</p>
          </div>
        ) : (
          <div className={style.trilho} ref={trilhoRef} onScroll={medir} tabIndex={-1}>
            {eventos.map((ev) => (
              <CartaoEvento
                key={ev.id}
                evento={ev}
                lembrar={lembretes.has(ev.id)}
                aoLembrar={alternarLembrete}
                aoAbrir={setEventoAberto}
              />
            ))}
          </div>
        ))}

      {/* ===================== NOTÍCIAS ===================== */}
      {aba === "noticias" &&
        (noticias.length === 0 ? (
          <div className={style.vazio}>
            <FaRegImages aria-hidden="true" />
            <p>Ainda não há notícias.</p>
          </div>
        ) : (
          <div className={style.trilho} ref={trilhoRef} onScroll={medir} tabIndex={-1}>
            {noticias.map((n) => (
              <CartaoNoticia key={n.id} noticia={n} aoAbrir={setNoticiaAberta} />
            ))}
          </div>
        ))}

      <Link to={`/eventos-noticias?aba=${aba}`} className={style.verTodos}>
        Ver todos os {aba === "eventos" ? "eventos" : "notícias"} <FaArrowRight aria-hidden="true" />
      </Link>

      {eventoSel && (
        <EventoModal
          evento={eventoSel}
          lembrar={lembretes.has(eventoSel.id)}
          aoLembrar={() => alternarLembrete(eventoSel.id)}
          aoFechar={() => setEventoAberto(null)}
        />
      )}
      {noticiaSel && <NoticiaModal noticia={noticiaSel} aoFechar={() => setNoticiaAberta(null)} />}
    </section>
  );
}

export default EventosNoticias;