import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FaPlus, FaPen, FaRegTrashAlt, FaEye, FaStore, FaBoxOpen } from "react-icons/fa";
import NavBar from "../../components/Layout/NavBar/NavBar";
import ProdutoFormModal from "./ProdutoFormModal";
import { ID_LOJA_LOGADA, obterLoja, produtosDaLoja, textoPreco } from "../Materiais/mockMateriais";
import style from "./PainelLoja.module.css";

// Rota: <Route path="/minha-loja" element={<PainelLoja />} />
// Aqui o dono da loja vê e gere os seus artigos.
// TODO (API): carregar os produtos com GET /api/minha-loja/produtos e ligar
// criar/editar/apagar/stock aos endpoints. Hoje as alterações vivem só no ecrã.
function PainelLoja() {
  const loja = ID_LOJA_LOGADA ? obterLoja(ID_LOJA_LOGADA) : null;
  const [produtos, setProdutos] = useState(() => (loja ? produtosDaLoja(loja.id) : []));
  const [formAberto, setFormAberto] = useState(false);
  const [editando, setEditando] = useState(null);
  const [aApagar, setAApagar] = useState(null);

  useEffect(() => { window.scrollTo(0, 0); }, []);

  if (!loja) {
    return (
      <>
        <NavBar />
        <main className={style.pagina}>
          <section className={style.semLoja}>
            <FaStore aria-hidden="true" />
            <h1>Ainda não tens uma loja</h1>
            <p>Regista a tua loja para publicar e gerir os teus artigos.</p>
            <Link to="/registar-loja" className={style.btnPrimario}>Registar a minha loja</Link>
          </section>
        </main>
        <Footer />
      </>
    );
  }

  const ativos = produtos.filter((p) => p.disponivel).length;

  function abrirNovo() { setEditando(null); setFormAberto(true); }
  function abrirEditar(p) { setEditando(p); setFormAberto(true); }

  function guardar(dados) {
    if (editando) {
      setProdutos((l) => l.map((p) => (p.id === editando.id ? { ...p, ...dados } : p)));
    } else {
      setProdutos((l) => [{ ...dados, id: Date.now(), lojaId: loja.id }, ...l]);
    }
    setFormAberto(false);
  }

  function alternarStock(id) {
    // TODO (API): PATCH /api/produtos/:id { disponivel }
    setProdutos((l) => l.map((p) => (p.id === id ? { ...p, disponivel: !p.disponivel } : p)));
  }

  function apagar(id) {
    // TODO (API): DELETE /api/produtos/:id
    setProdutos((l) => l.filter((p) => p.id !== id));
    setAApagar(null);
  }

  return (
    <>
      <NavBar />
      <main className={style.pagina}>
        <header className={style.topo}>
          <div>
            <span className={style.etiqueta}>Painel da loja</span>
            <h1>{loja.nome}</h1>
          </div>
          <div className={style.topoBotoes}>
            <Link to={`/loja/${loja.id}`} className={style.btnSecundario}><FaEye aria-hidden="true" /> Ver a minha loja</Link>
            <button type="button" className={style.btnPrimario} onClick={abrirNovo}><FaPlus aria-hidden="true" /> Novo artigo</button>
          </div>
        </header>

        <div className={style.stats}>
          <div><strong>{produtos.length}</strong><span>artigos</span></div>
          <div><strong>{ativos}</strong><span>disponíveis</span></div>
          <div><strong>{produtos.length - ativos}</strong><span>esgotados</span></div>
        </div>

        {produtos.length === 0 ? (
          <div className={style.vazio}>
            <FaBoxOpen aria-hidden="true" />
            <p>Ainda não publicaste nenhum artigo.</p>
            <button type="button" className={style.btnPrimario} onClick={abrirNovo}><FaPlus aria-hidden="true" /> Publicar o primeiro artigo</button>
          </div>
        ) : (
          <ul className={style.lista}>
            {produtos.map((p) => (
              <li key={p.id} className={style.item}>
                <Link to={`/produto/${p.id}`} className={style.foto} aria-label={`Ver ${p.nome}`}>
                  <img src={p.imagem} alt="" />
                </Link>

                <div className={style.dados}>
                  <strong>{p.nome}</strong>
                  <span>{p.categoria} · {textoPreco(p.preco)}</span>
                </div>

                <label className={style.stock}>
                  <input type="checkbox" checked={p.disponivel} onChange={() => alternarStock(p.id)} />
                  <span className={style.interruptor} aria-hidden="true" />
                  <span className={style.stockTexto}>{p.disponivel ? "Disponível" : "Esgotado"}</span>
                </label>

                <div className={style.acoes}>
                  {aApagar === p.id ? (
                    <>
                      <button type="button" className={style.btnPerigo} onClick={() => apagar(p.id)}>Apagar</button>
                      <button type="button" className={style.btnIcone} onClick={() => setAApagar(null)}>Cancelar</button>
                    </>
                  ) : (
                    <>
                      <button type="button" className={style.btnIcone} onClick={() => abrirEditar(p)} aria-label={`Editar ${p.nome}`}><FaPen aria-hidden="true" /> Editar</button>
                      <button type="button" className={`${style.btnIcone} ${style.vermelho}`} onClick={() => setAApagar(p.id)} aria-label={`Apagar ${p.nome}`}><FaRegTrashAlt aria-hidden="true" /></button>
                    </>
                  )}
                </div>
              </li>
            ))}
          </ul>
        )}
      </main>
     

      {formAberto && (
        <ProdutoFormModal produto={editando} aoGuardar={guardar} aoFechar={() => setFormAberto(false)} />
      )}
    </>
  );
}

export default PainelLoja;