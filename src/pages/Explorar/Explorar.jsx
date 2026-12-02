
import { useMemo, useState } from "react";
import { FaSearch, FaTimes, FaSlidersH, FaRegImages } from "react-icons/fa";
import NavBar from "../../components/Layout/NavBar/NavBar";
import CardObra from "./CardObra/CardObra";
import { CATEGORIAS, TECNICAS, PAISES, mockObras } from "./mockObras";
import { formatarNumero } from "../../utils/formatar";
import style from "./Explorar.module.css";

const POR_PAGINA = 10;

const FAIXAS_PRECO = [
  { label: "Qualquer preço", min: 0, max: Infinity },
  { label: "Até 50 000 Kz", min: 0, max: 50000 },
  { label: "50 000 – 150 000 Kz", min: 50000, max: 150000 },
  { label: "Mais de 150 000 Kz", min: 150000, max: Infinity },
];

const ORDENACOES = [
  { key: "recentes", label: "Mais recentes" },
  { key: "populares", label: "Mais populares" },
  { key: "preco", label: "Preço ↑" },
];

function Explorar() {
  const [pesquisa, setPesquisa] = useState("");
  const [categoria, setCategoria] = useState("");
  const [tecnica, setTecnica] = useState("");
  const [pais, setPais] = useState("");
  const [faixaPreco, setFaixaPreco] = useState(0);
  const [ordenar, setOrdenar] = useState("recentes");
  const [visiveis, setVisiveis] = useState(POR_PAGINA);

  // TODO: quando ligares à API, troca este useMemo por um fetch com estes
  // filtros como query params, e a paginação por um "cursor"/"page" do backend.
  const obrasFiltradas = useMemo(() => {
    let lista = [...mockObras];
    const faixa = FAIXAS_PRECO[faixaPreco];

    if (categoria) lista = lista.filter((o) => o.Categoria_Artista === categoria);
    if (tecnica) lista = lista.filter((o) => o.Tecnica === tecnica);
    if (pais) lista = lista.filter((o) => o.Pais === pais);

    lista = lista.filter((o) => {
      const preco = o.precoNumero ?? 0;
      return preco >= faixa.min && preco <= faixa.max;
    });

    if (pesquisa.trim()) {
      const termo = pesquisa.trim().toLowerCase();
      lista = lista.filter(
        (o) =>
          o.Titulo_obra.toLowerCase().includes(termo) ||
          o.Nome_artista.toLowerCase().includes(termo)
      );
    }

    switch (ordenar) {
      case "populares":
        lista.sort((a, b) => b.views - a.views);
        break;
      case "preco":
        lista.sort((a, b) => (a.precoNumero ?? Infinity) - (b.precoNumero ?? Infinity));
        break;
      default:
        lista.sort((a, b) => new Date(b.criadoEm) - new Date(a.criadoEm));
    }

    return lista;
  }, [pesquisa, categoria, tecnica, pais, faixaPreco, ordenar]);

  const obrasVisiveis = obrasFiltradas.slice(0, visiveis);
  const temMais = visiveis < obrasFiltradas.length;

  function limparFiltros() {
    setCategoria("");
    setTecnica("");
    setPais("");
    setFaixaPreco(0);
    setPesquisa("");
    setVisiveis(POR_PAGINA);
  }

  const temFiltros =
    categoria || tecnica || pais || faixaPreco !== 0 || pesquisa.trim() !== "";

  // nº de obras por categoria (para mostrar nos chips)
  const contagem = useMemo(() => {
    const c = {};
    mockObras.forEach((o) => {
      c[o.Categoria_Artista] = (c[o.Categoria_Artista] || 0) + 1;
    });
    return c;
  }, []);

  // reinicia a paginação sempre que um filtro muda
  function comReinicio(setter) {
    return (valor) => {
      setter(valor);
      setVisiveis(POR_PAGINA);
    };
  }

  return (
    <div className={style.raiz}>
      <NavBar />

      {/* ===== Cabeçalho ===== */}
      <header className={style.hero}>
        <div className={style.heroInterior}>
          <span className={style.etiqueta}>Explorar</span>
          <h1 className={style.titulo}>Descobre obras de artistas lusófonos</h1>
          <p className={style.subtitulo}>
            Pintura, escultura, fotografia e arte digital — de talentos
            emergentes a artistas consagrados, num só lugar.
          </p>

          <div className={style.busca}>
            <FaSearch aria-hidden="true" />
            <input
              type="text"
              placeholder="Pesquisar obras ou artistas"
              aria-label="Pesquisar obras ou artistas"
              value={pesquisa}
              onChange={(e) => comReinicio(setPesquisa)(e.target.value)}
            />
            {pesquisa && (
              <button
                className={style.limparBusca}
                onClick={() => comReinicio(setPesquisa)("")}
                aria-label="Limpar pesquisa"
              >
                <FaTimes />
              </button>
            )}
          </div>
        </div>
      </header>

      <main className={style.pagina}>
        {/* ===== Categorias (chips) ===== */}
        <div className={style.chips} role="group" aria-label="Categorias">
          <button
            className={!categoria ? `${style.chip} ${style.chipAtivo}` : style.chip}
            onClick={() => comReinicio(setCategoria)("")}
          >
            Todas <span className={style.chipNum}>{mockObras.length}</span>
          </button>
          {CATEGORIAS.map((c) => (
            <button
              key={c}
              className={categoria === c ? `${style.chip} ${style.chipAtivo}` : style.chip}
              onClick={() => comReinicio(setCategoria)(categoria === c ? "" : c)}
            >
              {c} <span className={style.chipNum}>{contagem[c] || 0}</span>
            </button>
          ))}
        </div>

        {/* ===== Filtros + ordenação ===== */}
        <div className={style.barra}>
          <div className={style.filtros}>
            <span className={style.filtrosRotulo}>
              <FaSlidersH aria-hidden="true" /> Filtros
            </span>

            <select
              className={tecnica ? `${style.filtro} ${style.filtroAtivo}` : style.filtro}
              value={tecnica}
              aria-label="Técnica"
              onChange={(e) => comReinicio(setTecnica)(e.target.value)}
            >
              <option value="">Técnica</option>
              {TECNICAS.map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>

            <select
              className={faixaPreco ? `${style.filtro} ${style.filtroAtivo}` : style.filtro}
              value={faixaPreco}
              aria-label="Preço"
              onChange={(e) => comReinicio(setFaixaPreco)(Number(e.target.value))}
            >
              {FAIXAS_PRECO.map((f, i) => (
                <option key={f.label} value={i}>{f.label}</option>
              ))}
            </select>

            <select
              className={pais ? `${style.filtro} ${style.filtroAtivo}` : style.filtro}
              value={pais}
              aria-label="País"
              onChange={(e) => comReinicio(setPais)(e.target.value)}
            >
              <option value="">País</option>
              {PAISES.map((p) => (
                <option key={p} value={p}>{p}</option>
              ))}
            </select>

            {temFiltros && (
              <button className={style.limpar} onClick={limparFiltros}>
                <FaTimes aria-hidden="true" /> Limpar
              </button>
            )}
          </div>

          <div className={style.ordenacao} role="group" aria-label="Ordenar por">
            {ORDENACOES.map((op) => (
              <button
                key={op.key}
                className={
                  op.key === ordenar ? `${style.aba} ${style.abaAtiva}` : style.aba
                }
                aria-pressed={op.key === ordenar}
                onClick={() => setOrdenar(op.key)}
              >
                {op.label}
              </button>
            ))}
          </div>
        </div>

        <p className={style.contagem} aria-live="polite">
          <strong>{formatarNumero(obrasFiltradas.length)}</strong>{" "}
          {obrasFiltradas.length === 1 ? "obra encontrada" : "obras encontradas"}
        </p>

        {/* ===== Grelha ===== */}
        {obrasVisiveis.length > 0 ? (
          <div className={style.grid}>
            {obrasVisiveis.map((obra) => (
              <CardObra key={obra.id} obra={obra} />
            ))}
          </div>
        ) : (
          <div className={style.vazio}>
            <FaRegImages aria-hidden="true" />
            <h2>Nenhuma obra encontrada</h2>
            <p>Tenta outra pesquisa ou remove alguns filtros.</p>
            <button className={style.btnVazio} onClick={limparFiltros}>
              Limpar filtros
            </button>
          </div>
        )}

        {temMais && (
          <div className={style.maisBox}>
            <p className={style.maisTexto}>
              A mostrar {formatarNumero(obrasVisiveis.length)} de{" "}
              {formatarNumero(obrasFiltradas.length)} obras
            </p>
            <button
              className={style.carregarMais}
              onClick={() => setVisiveis((v) => v + POR_PAGINA)}
            >
              Carregar mais obras
            </button>
          </div>
        )}
      </main>

      
    </div>
  );
}

export default Explorar;