import { useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { FaSearch, FaTimes, FaSlidersH, FaRegLightbulb } from "react-icons/fa";
import NavBar from "../../components/Layout/NavBar/NavBar";
import CursoCard from "../../components/Cursos/cursoCard";
import CursoModal from "../../components/Cursos/cursoModal";
import {
  mockCursos,
  obterCurso,
  CATEGORIAS_CURSOS,
  NIVEIS,
  MODALIDADES,
} from "../../components/Cursos/mockCursos";
import { formatarNumero } from "../../utils/formatar";
import style from "./cursos.module.css";

// Rota: <Route path="/cursos" element={<Cursos />} />
// "/cursos?curso=3" abre diretamente os detalhes do curso 3 (é o link
// usado pelos cards do Feed).
// TODO (API): carregar os cursos com fetch e guardar as inscrições com POST.

const POR_PAGINA = 8;

const PRECOS = [
  { chave: "", label: "Qualquer preço" },
  { chave: "gratis", label: "Grátis" },
  { chave: "pago", label: "Pagos" },
];

const INSTRUTORES = [
  { chave: "", label: "Artistas e galerias" },
  { chave: "artista", label: "Só artistas" },
  { chave: "galeria", label: "Só galerias" },
];

const ORDENACOES = [
  { key: "proximos", label: "A começar em breve" },
  { key: "preco", label: "Menor preço" },
  { key: "vagas", label: "Mais vagas" },
];

function Cursos() {
  const [params, setParams] = useSearchParams();
  const [pesquisa, setPesquisa] = useState("");
  const [categoria, setCategoria] = useState("");
  const [nivel, setNivel] = useState("");
  const [modalidade, setModalidade] = useState("");
  const [preco, setPreco] = useState("");
  const [instrutor, setInstrutor] = useState("");
  const [ordenar, setOrdenar] = useState("proximos");
  const [visiveis, setVisiveis] = useState(POR_PAGINA);
  const [inscricoes, setInscricoes] = useState(() => new Set());

  const cursoAberto = obterCurso(params.get("curso"));

  const temFiltros =
    categoria || nivel || modalidade || preco || instrutor || pesquisa.trim() !== "";

  const contagem = useMemo(() => {
    const c = {};
    mockCursos.forEach((x) => {
      c[x.categoria] = (c[x.categoria] || 0) + 1;
    });
    return c;
  }, []);

  const filtrados = useMemo(() => {
    const termo = pesquisa.trim().toLowerCase();
    const lista = mockCursos.filter((c) => {
      if (categoria && c.categoria !== categoria) return false;
      if (nivel && c.nivel !== nivel) return false;
      if (modalidade && c.modalidade !== modalidade) return false;
      if (preco === "gratis" && c.precoKz > 0) return false;
      if (preco === "pago" && c.precoKz === 0) return false;
      if (instrutor && c.instrutor.tipo !== instrutor) return false;
      if (
        termo &&
        !`${c.titulo} ${c.instrutor.nome} ${c.categoria}`.toLowerCase().includes(termo)
      )
        return false;
      return true;
    });

    const ordens = {
      proximos: (a, b) => new Date(a.inicio) - new Date(b.inicio),
      preco: (a, b) => a.precoKz - b.precoKz,
      vagas: (a, b) => b.vagasRestantes - a.vagasRestantes,
    };
    return [...lista].sort(ordens[ordenar]);
  }, [pesquisa, categoria, nivel, modalidade, preco, instrutor, ordenar]);

  const lista = filtrados.slice(0, visiveis);
  const temMais = filtrados.length > visiveis;

  function comReinicio(setter) {
    return (valor) => {
      setter(valor);
      setVisiveis(POR_PAGINA);
    };
  }

  function limparFiltros() {
    setPesquisa("");
    setCategoria("");
    setNivel("");
    setModalidade("");
    setPreco("");
    setInstrutor("");
    setVisiveis(POR_PAGINA);
  }

  function abrir(curso) {
    setParams({ curso: String(curso.id) });
  }

  function fechar() {
    setParams({}, { replace: true });
  }

  function inscrever(curso) {
    // TODO (API): POST /api/cursos/:id/inscricoes
    setInscricoes((atual) => new Set(atual).add(curso.id));
  }

  return (
    <div className={style.raiz}>
      <NavBar />

      {/* ===== Cabeçalho ===== */}
      <header className={style.hero}>
        <div className={style.heroInterior}>
          <span className={style.etiqueta}>Cursos</span>
          <h1 className={style.titulo}>Aprende arte com quem a faz todos os dias</h1>
          <p className={style.subtitulo}>
            Workshops e cursos de artistas e galerias: técnicas, materiais e como
            viver da tua arte. Online ou presencial.
          </p>

          <div className={style.busca}>
            <FaSearch aria-hidden="true" />
            <input
              type="text"
              placeholder="Pesquisar cursos, artistas ou galerias"
              aria-label="Pesquisar cursos"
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

          <p className={style.publicar}>
            Dás aulas?{" "}
            <Link to="/publicar-curso" className={style.publicarLink}>
              Publica o teu curso
            </Link>
          </p>
        </div>
      </header>

      <main className={style.pagina}>
        {/* ===== Categorias ===== */}
        <div className={style.chips} role="group" aria-label="Categorias">
          <button
            className={!categoria ? `${style.chip} ${style.chipAtivo}` : style.chip}
            onClick={() => comReinicio(setCategoria)("")}
          >
            Todos <span className={style.chipNum}>{mockCursos.length}</span>
          </button>
          {CATEGORIAS_CURSOS.map((c) => (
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
              className={nivel ? `${style.filtro} ${style.filtroAtivo}` : style.filtro}
              value={nivel}
              aria-label="Nível"
              onChange={(e) => comReinicio(setNivel)(e.target.value)}
            >
              <option value="">Nível</option>
              {NIVEIS.map((n) => (
                <option key={n} value={n}>{n}</option>
              ))}
            </select>

            <select
              className={modalidade ? `${style.filtro} ${style.filtroAtivo}` : style.filtro}
              value={modalidade}
              aria-label="Modalidade"
              onChange={(e) => comReinicio(setModalidade)(e.target.value)}
            >
              <option value="">Online / presencial</option>
              {MODALIDADES.map((m) => (
                <option key={m} value={m}>{m}</option>
              ))}
            </select>

            <select
              className={preco ? `${style.filtro} ${style.filtroAtivo}` : style.filtro}
              value={preco}
              aria-label="Preço"
              onChange={(e) => comReinicio(setPreco)(e.target.value)}
            >
              {PRECOS.map((p) => (
                <option key={p.chave} value={p.chave}>{p.label}</option>
              ))}
            </select>

            <select
              className={instrutor ? `${style.filtro} ${style.filtroAtivo}` : style.filtro}
              value={instrutor}
              aria-label="Quem ensina"
              onChange={(e) => comReinicio(setInstrutor)(e.target.value)}
            >
              {INSTRUTORES.map((i) => (
                <option key={i.chave} value={i.chave}>{i.label}</option>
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
                className={op.key === ordenar ? `${style.aba} ${style.abaAtiva}` : style.aba}
                aria-pressed={op.key === ordenar}
                onClick={() => setOrdenar(op.key)}
              >
                {op.label}
              </button>
            ))}
          </div>
        </div>

        <p className={style.contagem} aria-live="polite">
          <strong>{formatarNumero(filtrados.length)}</strong>{" "}
          {filtrados.length === 1 ? "curso encontrado" : "cursos encontrados"}
        </p>

        {/* ===== Grelha ===== */}
        {lista.length > 0 ? (
          <div className={style.grid}>
            {lista.map((c) => (
              <CursoCard
                key={c.id}
                curso={c}
                aoAbrir={abrir}
                inscrito={inscricoes.has(c.id)}
              />
            ))}
          </div>
        ) : (
          <div className={style.vazio}>
            <FaRegLightbulb aria-hidden="true" />
            <h2>Nenhum curso encontrado</h2>
            <p>Tenta outra pesquisa ou remove alguns filtros.</p>
            <button className={style.btnVazio} onClick={limparFiltros}>
              Limpar filtros
            </button>
          </div>
        )}

        {temMais && (
          <div className={style.maisBox}>
            <p className={style.maisTexto}>
              A mostrar {formatarNumero(lista.length)} de {formatarNumero(filtrados.length)} cursos
            </p>
            <button
              className={style.carregarMais}
              onClick={() => setVisiveis((v) => v + POR_PAGINA)}
            >
              Carregar mais cursos
            </button>
          </div>
        )}
      </main>

   

      {cursoAberto && (
        <CursoModal
          curso={cursoAberto}
          inscrito={inscricoes.has(cursoAberto.id)}
          aoInscrever={inscrever}
          aoFechar={fechar}
        />
      )}
    </div>
  );
}

export default Cursos;