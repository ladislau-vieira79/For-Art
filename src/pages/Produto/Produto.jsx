import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { FaStore, FaCheckCircle, FaWhatsapp, FaEnvelope, FaMapMarkerAlt, FaPen } from "react-icons/fa";
import NavBar from "../../components/Layout/NavBar/NavBar";
import CardProduto from "../../components/Materiais/CardProduto";
import { obterProduto, lojaPorId, produtosDaLoja, textoPreco, linkWhatsApp, ID_LOJA_LOGADA } from "../Materiais/mockMateriais";
import style from "./Produto.module.css";

// Rota: <Route path="/produto/:id" element={<Produto />} />
// Compra por contacto directo: o comprador fala com a loja (WhatsApp/e-mail)
// e combinam preço, pagamento e entrega. A plataforma não processa pagamentos.
function Produto() {
  const { id } = useParams();
  const produto = obterProduto(id);
  const loja = produto ? lojaPorId(produto.lojaId) : null;

  useEffect(() => { window.scrollTo(0, 0); }, [id]);

  if (!produto || !loja) {
    return (
      <>
        <NavBar />
        <main className={style.pagina}>
          <p className={style.vazio}>Produto não encontrado. <Link to="/materiais">Ver materiais</Link></p>
        </main>
        <Footer />
      </>
    );
  }

  const ehDono = loja.id === ID_LOJA_LOGADA;
  const outros = produtosDaLoja(loja.id).filter((p) => p.id !== produto.id).slice(0, 4);
  const mensagem = `Olá ${loja.nome}! Vi "${produto.nome}" na For Art e tenho interesse. Ainda está disponível?`;

  return (
    <>
      <NavBar />
      <main className={style.pagina}>
        <nav className={style.migalhas} aria-label="Navegação">
          <Link to="/materiais">Materiais</Link> <span aria-hidden="true">/</span> <span>{produto.categoria}</span>
        </nav>

        <div className={style.topo}>
          <div className={style.imagem}>
            <img src={produto.imagem} alt={produto.nome} />
            {!produto.disponivel && <span className={style.esgotado}>Esgotado</span>}
          </div>

          <div className={style.detalhes}>
            <span className={style.categoria}>{produto.categoria}</span>
            <h1>{produto.nome}</h1>
            <p className={style.preco}>{textoPreco(produto.preco)}</p>
            <p className={style.estado} data-ok={produto.disponivel}>
              {produto.disponivel ? "Disponível" : "Esgotado de momento"}
            </p>
            <p className={style.descricao}>{produto.descricao}</p>

            <Link to={`/loja/${loja.id}`} className={style.lojaCard}>
              <span className={style.lojaIcone} aria-hidden="true"><FaStore /></span>
              <span className={style.lojaTexto}>
                <strong>{loja.nome} {loja.verificada && <FaCheckCircle className={style.ok} aria-label="Loja verificada" />}</strong>
                <small><FaMapMarkerAlt aria-hidden="true" /> {loja.cidade}, {loja.pais}</small>
              </span>
              <span className={style.verLoja}>Ver loja</span>
            </Link>

            {ehDono ? (
              <Link to="/minha-loja" className={style.btnPrimario}><FaPen aria-hidden="true" /> Gerir este artigo</Link>
            ) : (
              <div className={style.acoes}>
                <a className={style.btnWhats} href={linkWhatsApp(loja.whatsapp, mensagem)} target="_blank" rel="noopener noreferrer">
                  <FaWhatsapp aria-hidden="true" /> Contactar a loja
                </a>
                <a className={style.btnSecundario} href={`mailto:${loja.email}?subject=${encodeURIComponent(produto.nome)}&body=${encodeURIComponent(mensagem)}`}>
                  <FaEnvelope aria-hidden="true" /> E-mail
                </a>
              </div>
            )}
            <p className={style.nota}>O preço, o pagamento e a entrega combinam-se directamente com a loja.</p>
          </div>
        </div>

        {outros.length > 0 && (
          <section className={style.mais} aria-labelledby="t-mais">
            <h2 id="t-mais">Mais de {loja.nome}</h2>
            <div className={style.grid}>
              {outros.map((p) => (<CardProduto key={p.id} produto={p} mostrarLoja={false} />))}
            </div>
          </section>
        )}
      </main>
      
    </>
  );
}

export default Produto;