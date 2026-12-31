import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { FaSearch, FaPlus, FaRegImages } from "react-icons/fa";
import NavBar from "../../components/Layout/NavBar/NavBar";
import CartaoEvento from "../../components/EventosNoticias/CartaoEventos";
import CartaoNoticia from "../../components/EventosNoticias/CartaoNoticias";
import EventoModal from "../../components/EventosNoticias/eventoModal";
import NoticiaModal from "../../components/EventosNoticias/noticiaModal";
import { listarEventos, listarNoticias } from "../../components/EventosNoticias/mockEventosNoticias";
import { EH_ADMIN, ID_ARTISTA_LOGADO, ID_GALERIA_LOGADA } from "../../utils/sessaoPerfil";
import style from "./PaginaEventosNoticias.module.css";

// Rota: <Route path="/eventos-noticias" element={<PaginaEventosNoticias />} />
// "/eventos-noticias?aba=noticias" abre direto no separador Notícias.
// Quem publica o quê:
//   - Eventos: artistas e galerias (botão "Publicar evento").
//   - Notícias: só o administrador da plataforma (botão "Publicar notícia").
// O Feed mostra uma seleção destes mesmos dados (ver destaquesEventos/Noticias).
// TODO (API): GET /api/eventos  e  GET /api/noticias com pesquisa e paginação.

const POR_PAGINA = 9;
const FILTROS = [
  { chave: "todos", rotulo: "Todos" },
  { chave: "proximos", rotulo: "Próximos" },
  { chave: "exposicao", rotulo: "Exposições" },
  { chave: "workshop", rotulo: "Workshops" },
  { chave: "palestra", rotulo: "Palestras" },
  { chave: "outros", rotulo: "Outros" },
  { chave: "passados", rotulo: "Já aconteceram" },
];

function PaginaEventosNoticias() {
  const [params, setParams] = useSearchParams();
  const aba = params.get("aba") === "noticias" ? "noticias" : "eventos";

  const [filtro, setFiltro] = useState("todos");
  const [categoria, setCategoria] = useState("Todas");
  const [busca, setBusca] = useState("");
  const [visiveis, setVisiveis] = useState(POR_PAGINA);
  const [eventoAberto, setEventoAberto] = useState(null);
  const [noticiaAberta, setNoticiaAberta] = useState(null);
  const [lembretes, setLembretes] = useState(() => new Set());

  useEffect(() => { window.scrollTo(0, 0); }, []);
  useEffect(() => { setVisiveis(POR_PAGINA); }, [aba, filtro, categoria, busca]);

  const podePublicarEvento = ID_ARTISTA_LOGADO != null || ID_GALERIA_LOGADA != null;
  const todosEventos = useMemo(() => listarEventos("todos"), []);
  const todasNoticias = useMemo(() => listarNoticias(), []);
  const categorias = useMemo(() => ["Todas", ...new Set(todasNoticias.map((n) => n.categoria))], [todasNoticias]);

  const q = busca.trim().toLowerCase();
  const eventos = useMemo(
    () => listarEventos(filtro).filter((e) => !q || `${e.titulo} ${e.organizador.nome} ${e.cidade}`.toLowerCase().includes(q)),
    [filtro, q]
  );
  const noticias = useMemo(
    () => todasNoticias.filter((n) => (categoria === "Todas" || n.categoria === categoria) && (!q || `${n.titulo} ${n.resumo}`.toLowerCase().includes(q))),
    [todasNoticias, categoria, q]
  );

  const lista = aba === "eventos" ? eventos : noticias;
  const eventoSel = eventoAberto ? todosEventos.find((e) => e.id === eventoAberto) : null;
  const noticiaSel = noticiaAberta ? todasNoticias.find((n) => n.id === noticiaAberta) : null;

  function alternarLembrete(id) {
    setLembretes((a) => { const n = new Set(a); n.has(id) ? n.delete(id) : n.add(id); return n; });
  }

  function mudarAba(nova) {
    setParams(nova === "noticias" ? { aba: "noticias" } : {}, { replace: true });
    setBusca("");
  }

  return (
    <>
      <NavBar />
      <main className={style.pagina}>
        <header className={style.hero}>
          <div>
            <span className={style.etiqueta}>Comunidade</span>
            <h1>Eventos e Notícias</h1>
            <p>Exposições, workshops e encontros publicados por artistas e galerias, e as novidades da For Art.</p>
          </div>

          {(podePublicarEvento || EH_ADMIN) && (
            <div className={style.publicar}>
              {podePublicarEvento && (
                <Link to="/publicar-evento" className={style.btnPrimario}><FaPlus aria-hidden="true" /> Publicar evento</Link>
              )}
              {EH_ADMIN && (
                <Link to="/admin/publicar-noticia" className={style.btnSecundario}><FaPlus aria-hidden="true" /> Publicar notícia</Link>
              )}
            </div>
          )}
        </header>

        <div className={style.barra}>
          <div className={style.abas} role="tablist" aria-label="Eventos ou notícias">
            <button type="button" role="tab" aria-selected={aba === "eventos"} className={aba === "eventos" ? `${style.aba} ${style.abaAtiva}` : style.aba} onClick={() => mudarAba("eventos")}>
              Eventos <span>{todosEventos.length}</span>
            </button>
            <button type="button" role="tab" aria-selected={aba === "noticias"} className={aba === "noticias" ? `${style.aba} ${style.abaAtiva}` : style.aba} onClick={() => mudarAba("noticias")}>
              Notícias <span>{todasNoticias.length}</span>
            </button>
          </div>

          <form className={style.busca} role="search" onSubmit={(e) => e.preventDefault()}>
            <FaSearch aria-hidden="true" />
            <input type="search" value={busca} onChange={(e) => setBusca(e.target.value)} placeholder={aba === "eventos" ? "Procurar eventos, artistas ou cidades" : "Procurar notícias"} aria-label="Pesquisar" />
          </form>
        </div>

        <div className={style.chips} role="group" aria-label="Filtros">
          {aba === "eventos"
            ? FILTROS.map((f) => (
                <button key={f.chave} type="button" aria-pressed={f.chave === filtro} className={f.chave === filtro ? `${style.chip} ${style.chipAtivo}` : style.chip} onClick={() => setFiltro(f.chave)}>{f.rotulo}</button>
              ))
            : categorias.map((c) => (
                <button key={c} type="button" aria-pressed={c === categoria} className={c === categoria ? `${style.chip} ${style.chipAtivo}` : style.chip} onClick={() => setCategoria(c)}>{c}</button>
              ))}
        </div>

        <p className={style.contagem} aria-live="polite">
          {lista.length} {aba === "eventos" ? (lista.length === 1 ? "evento" : "eventos") : (lista.length === 1 ? "notícia" : "notícias")}
        </p>

        {lista.length === 0 ? (
          <div className={style.vazio}><FaRegImages aria-hidden="true" /><p>Nada encontrado com estes filtros.</p></div>
        ) : (
          <>
            <div className={style.grid}>
              {aba === "eventos"
                ? eventos.slice(0, visiveis).map((ev) => (
                    <CartaoEvento key={ev.id} evento={ev} grade lembrar={lembretes.has(ev.id)} aoLembrar={alternarLembrete} aoAbrir={setEventoAberto} />
                  ))
                : noticias.slice(0, visiveis).map((n) => (
                    <CartaoNoticia key={n.id} noticia={n} grade aoAbrir={setNoticiaAberta} />
                  ))}
            </div>
            {lista.length > visiveis && (
              <button type="button" className={style.maisBtn} onClick={() => setVisiveis((v) => v + POR_PAGINA)}>
                Carregar mais ({lista.length - visiveis})
              </button>
            )}
          </>
        )}
      </main>
    

      {eventoSel && (
        <EventoModal evento={eventoSel} lembrar={lembretes.has(eventoSel.id)} aoLembrar={() => alternarLembrete(eventoSel.id)} aoFechar={() => setEventoAberto(null)} />
      )}
      {noticiaSel && <NoticiaModal noticia={noticiaSel} aoFechar={() => setNoticiaAberta(null)} />}
    </>
  );
}

export default PaginaEventosNoticias;