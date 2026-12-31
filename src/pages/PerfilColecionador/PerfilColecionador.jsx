import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  FaMapMarkerAlt,
  FaEnvelope,
  FaCalendarAlt,
  FaHeart,
  FaLock,
  FaPen,
  FaGem,
  FaEye,
} from "react-icons/fa";
import NavBar from "../../components/Layout/NavBar/NavBar";
import { obterPerfilColecionador } from "./mockperfilColecionador";
import { ID_COLECIONADOR_LOGADO, LIMITE_BIO } from "../../utils/sessaoPerfil";
import style from "./PerfilColecionador.module.css";

// Rota: <Route path="/colecionador/:id" element={<PerfilColecionador />} />
// Numa versão ligada à API, troca obterPerfilColecionador(id) por
// fetch(`/api/colecionadores/${id}`). Quem é o dono do perfil vem da sessão.

const TABS = [
  { valor: "colecao", label: "Coleção" },
  { valor: "favoritos", label: "Favoritos" },
  { valor: "seguir", label: "A seguir" },
  { valor: "sobre", label: "Sobre" },
];

function getIniciais(nome = "") {
  return nome.trim().split(" ").filter(Boolean).slice(0, 2).map((p) => p[0].toUpperCase()).join("");
}

function Avatar({ foto, nome, className }) {
  return (
    <span className={className}>
      {foto ? <img src={foto} alt="" /> : <span aria-hidden="true">{getIniciais(nome)}</span>}
    </span>
  );
}

function PerfilColecionador() {
  const { id } = useParams();
  const dados = obterPerfilColecionador(id);
  const ehDono = dados ? dados.id === ID_COLECIONADOR_LOGADO : false;

  const [tabAtiva, setTabAtiva] = useState("colecao");
  const [aSeguir, setASeguir] = useState(false);
  const [favoritos, setFavoritos] = useState([]);
  const [publica, setPublica] = useState(true);
  const [bio, setBio] = useState("");
  const [aEditar, setAEditar] = useState(false);
  const [rascunho, setRascunho] = useState("");

  // Ao abrir outro colecionador: topo, tab inicial e estado local reiniciados
  useEffect(() => {
    window.scrollTo(0, 0);
    setTabAtiva("colecao");
    setASeguir(false);
    setAEditar(false);
    if (dados) {
      setFavoritos(dados.favoritos);
      setPublica(dados.colecaoPublica);
      setBio(dados.bio);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  if (!dados) {
    return (
      <>
        <NavBar />
        <main className={style.pagina}>
          <p className={style.vazio}>
            Colecionador não encontrado. <Link to="/explorar">Explorar obras</Link>
          </p>
        </main>
        <Footer />
      </>
    );
  }

  const colecaoVisivel = ehDono || publica;

  function removerFavorito(obraId) {
    // TODO (API): DELETE /api/favoritos/:obraId
    setFavoritos((lista) => lista.filter((o) => o.id !== obraId));
  }

  function guardarBio() {
    // TODO (API): PATCH /api/colecionadores/:id { bio }
    setBio(rascunho.trim());
    setAEditar(false);
  }

  function alternarPrivacidade() {
    // TODO (API): PATCH /api/colecionadores/:id { colecaoPublica }
    setPublica((p) => !p);
  }

  const secaoBloqueada = (
    <p className={style.privado}>
      <FaLock aria-hidden="true" /> {dados.nome.split(" ")[0]} mantém a coleção privada.
    </p>
  );

  function renderGrid(obras, vazio, comCoracao) {
    if (obras.length === 0) return <p className={style.vazio}>{vazio}</p>;
    return (
      <div className={style.gridObras}>
        {obras.map((obra) => (
          <div key={obra.id} className={style.obraCard}>
            <Link to={`/obra/${obra.id}`} className={style.obraLink}>
              <div className={style.obraImgWrapper}>
                <img src={obra.imagem} alt={obra.titulo} loading="lazy" />
              </div>
              <div className={style.obraInfo}>
                <span className={style.obraTitulo}>{obra.titulo}</span>
                <span className={style.obraMeta}>
                  {obra.artistaNome}
                  {obra.adquiridaEm ? ` · ${obra.adquiridaEm}` : ""}
                </span>
              </div>
            </Link>
            {comCoracao && ehDono && (
              <button
                type="button"
                className={style.btnCoracao}
                onClick={() => removerFavorito(obra.id)}
                aria-label={`Remover ${obra.titulo} dos favoritos`}
              >
                <FaHeart aria-hidden="true" />
              </button>
            )}
          </div>
        ))}
      </div>
    );
  }

  return (
    <>
      <NavBar />

      <main className={style.pagina}>
        {ehDono && (
          <p className={style.avisoDono}>
            <FaEye aria-hidden="true" /> Este é o teu perfil. É assim que os outros te veem.
          </p>
        )}

        {/* ===== Capa + avatar ===== */}
        <div className={style.capa}>
          <img src={dados.capa} alt="" />
          <Avatar foto={dados.foto} nome={dados.nome} className={style.avatar} />
        </div>

        {/* ===== Cabeçalho ===== */}
        <header className={style.cabecalho}>
          <div className={style.cabecalhoInfo}>
            <h1 className={style.nome}>
              {dados.nome}
              <span className={style.selo}>
                <FaGem aria-hidden="true" /> Colecionador
              </span>
            </h1>
            <p className={style.utilizador}>{dados.utilizador}</p>
            <div className={style.metaLinha}>
              <span><FaMapMarkerAlt aria-hidden="true" /> {dados.localizacao}</span>
              <span><FaCalendarAlt aria-hidden="true" /> Membro desde {dados.membroDesde}</span>
            </div>
            {dados.foco.length > 0 && (
              <ul className={style.foco} aria-label="Áreas de interesse">
                {dados.foco.map((f) => (<li key={f}>{f}</li>))}
              </ul>
            )}
          </div>

          <div className={style.botoesHero}>
            {ehDono ? (
              <button
                type="button"
                className={style.btnSecundario}
                onClick={() => { setRascunho(bio); setAEditar(true); setTabAtiva("sobre"); }}
              >
                <FaPen aria-hidden="true" /> Editar perfil
              </button>
            ) : (
              <>
                <Link to="/mensagens" className={style.btnSecundario}>
                  <FaEnvelope aria-hidden="true" /> Mensagem
                </Link>
                <button
                  type="button"
                  className={aSeguir ? `${style.btnPrimario} ${style.aSeguir}` : style.btnPrimario}
                  onClick={() => setASeguir((s) => !s)}
                  aria-pressed={aSeguir}
                >
                  {aSeguir ? "A seguir" : "+ Seguir"}
                </button>
              </>
            )}
          </div>
        </header>

        {/* ===== Estatísticas ===== */}
        <div className={style.stats}>
          <div className={style.statItem}>
            <span className={style.statNum}>{colecaoVisivel ? dados.colecao.length : "—"}</span>
            <span className={style.statLbl}>obras na coleção</span>
          </div>
          <div className={style.statItem}>
            <span className={style.statNum}>{dados.artistas.length}</span>
            <span className={style.statLbl}>artistas seguidos</span>
          </div>
          <div className={style.statItem}>
            <span className={style.statNum}>{colecaoVisivel ? favoritos.length : "—"}</span>
            <span className={style.statLbl}>favoritos</span>
          </div>
        </div>

        {/* ===== Tabs ===== */}
        <div className={style.tabs} role="tablist">
          {TABS.map((tab) => (
            <button
              key={tab.valor}
              type="button"
              role="tab"
              aria-selected={tabAtiva === tab.valor}
              className={tabAtiva === tab.valor ? `${style.tab} ${style.tabAtiva}` : style.tab}
              onClick={() => setTabAtiva(tab.valor)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* ===== Coleção ===== */}
        {tabAtiva === "colecao" && (
          <section className={style.secao}>
            {ehDono && (
              <label className={style.privacidade}>
                <input type="checkbox" checked={publica} onChange={alternarPrivacidade} />
                <span className={style.interruptor} aria-hidden="true" />
                <span>
                  Coleção {publica ? "pública" : "privada"}
                  <small>{publica ? "Qualquer pessoa pode ver as tuas obras." : "Só tu vês as tuas obras."}</small>
                </span>
              </label>
            )}
            {colecaoVisivel ? (
              renderGrid(dados.colecao, "Ainda não há obras nesta coleção.", false)
            ) : secaoBloqueada}
          </section>
        )}

        {/* ===== Favoritos ===== */}
        {tabAtiva === "favoritos" && (
          <section className={style.secao}>
            {colecaoVisivel ? (
              renderGrid(favoritos, "Ainda não há obras favoritas.", true)
            ) : secaoBloqueada}
          </section>
        )}

        {/* ===== A seguir ===== */}
        {tabAtiva === "seguir" && (
          <section className={style.secao}>
            <h2 className={style.secaoTitulo}>Artistas</h2>
            {dados.artistas.length === 0 ? (
              <p className={style.vazio}>Ainda não segue nenhum artista.</p>
            ) : (
              <ul className={style.listaLinhas}>
                {dados.artistas.map((a) => (
                  <li key={a.id}>
                    <Link to={`/artista/${a.id}`} className={style.linha}>
                      <Avatar foto={a.foto} nome={a.nome} className={style.linhaAvatar} />
                      <span className={style.linhaTexto}>
                        <strong>{a.nome}</strong>
                        <small>{a.tecnica}</small>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}

            <h2 className={`${style.secaoTitulo} ${style.espaco}`}>Galerias</h2>
            {dados.galerias.length === 0 ? (
              <p className={style.vazio}>Ainda não segue nenhuma galeria.</p>
            ) : (
              <ul className={style.listaLinhas}>
                {dados.galerias.map((g) => (
                  <li key={g.id}>
                    <Link to={`/galeria/${g.id}`} className={style.linha}>
                      <Avatar foto={g.foto} nome={g.nome} className={style.linhaAvatar} />
                      <span className={style.linhaTexto}>
                        <strong>{g.nome}</strong>
                        <small>{g.localizacao}</small>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </section>
        )}

        {/* ===== Sobre ===== */}
        {tabAtiva === "sobre" && (
          <section className={style.secao}>
            <div className={style.sobreGrid}>
              <div className={style.sobreBloco}>
                <h2 className={style.secaoTitulo}>Sobre {dados.nome.split(" ")[0]}</h2>
                {aEditar ? (
                  <>
                    <label htmlFor="bio-edit" className={style.srOnly}>Biografia</label>
                    <textarea
                      id="bio-edit"
                      className={style.textarea}
                      value={rascunho}
                      maxLength={LIMITE_BIO}
                      rows={5}
                      onChange={(e) => setRascunho(e.target.value)}
                    />
                    <div className={style.editarRodape}>
                      <span className={style.contador}>{rascunho.length}/{LIMITE_BIO}</span>
                      <button type="button" className={style.btnSecundario} onClick={() => setAEditar(false)}>
                        Cancelar
                      </button>
                      <button
                        type="button"
                        className={style.btnPrimario}
                        onClick={guardarBio}
                        disabled={!rascunho.trim()}
                      >
                        Guardar
                      </button>
                    </div>
                  </>
                ) : (
                  <p className={style.bioTexto}>{bio}</p>
                )}
              </div>

              <aside className={style.lateral}>
                <h2 className={style.secaoTitulo}>Em resumo</h2>
                <ul className={style.lateralLista}>
                  <li><FaMapMarkerAlt aria-hidden="true" /> {dados.localizacao}</li>
                  <li><FaGem aria-hidden="true" /> {dados.foco.join(" · ")}</li>
                  <li><FaCalendarAlt aria-hidden="true" /> Membro desde {dados.membroDesde}</li>
                </ul>
                {!ehDono && (
                  <Link to="/mensagens" className={style.btnMensagemGrande}>
                    <FaEnvelope aria-hidden="true" /> Enviar mensagem
                  </Link>
                )}
              </aside>
            </div>
          </section>
        )}
      </main>

     
    </>
  );
}

export default PerfilColecionador;