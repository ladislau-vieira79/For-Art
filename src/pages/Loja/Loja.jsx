import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { FaMapMarkerAlt, FaCheckCircle, FaWhatsapp, FaEnvelope, FaCog, FaRegCalendarAlt, FaBoxOpen } from "react-icons/fa";
import NavBar from "../../components/Layout/NavBar/NavBar";
import CardProduto from "../../components/Materiais/CardProduto";
import { obterLoja, produtosDaLoja, linkWhatsApp, iniciais, ID_LOJA_LOGADA } from "../Materiais/mockMateriais";
import style from "./Loja.module.css";

// Rota: <Route path="/loja/:id" element={<Loja />} />
function Loja() {
  const { id } = useParams();
  const loja = obterLoja(id);
  const [categoria, setCategoria] = useState("Todos");

  useEffect(() => {
    window.scrollTo(0, 0);
    setCategoria("Todos");
  }, [id]);

  const todos = useMemo(() => (loja ? produtosDaLoja(loja.id) : []), [loja]);
  const categorias = useMemo(() => ["Todos", ...new Set(todos.map((p) => p.categoria))], [todos]);
  const produtos = categoria === "Todos" ? todos : todos.filter((p) => p.categoria === categoria);

  if (!loja) {
    return (
      <>
        <NavBar />
        <main className={style.pagina}>
          <p className={style.vazio}>Loja não encontrada. <Link to="/materiais">Ver materiais</Link></p>
        </main>
        <Footer />
      </>
    );
  }

  const ehDono = loja.id === ID_LOJA_LOGADA;

  return (
    <>
      <NavBar />
      <main className={style.pagina}>
        {ehDono && (
          <p className={style.avisoDono}>Esta é a tua loja. É assim que os outros a veem.</p>
        )}

        <header className={style.cabecalho}>
          <span className={style.logo} aria-hidden="true">
            {loja.logo ? <img src={loja.logo} alt="" /> : iniciais(loja.nome)}
          </span>

          <div className={style.info}>
            <h1>
              {loja.nome}
              {loja.verificada && <FaCheckCircle className={style.ok} aria-label="Loja verificada" />}
            </h1>
            <div className={style.meta}>
              <span><FaMapMarkerAlt aria-hidden="true" /> {loja.cidade}, {loja.pais}</span>
              <span><FaRegCalendarAlt aria-hidden="true" /> Na For Art desde {loja.desde}</span>
              <span><FaBoxOpen aria-hidden="true" /> {todos.length} produtos</span>
            </div>
            <p className={style.descricao}>{loja.descricao}</p>
          </div>

          <div className={style.botoes}>
            {ehDono ? (
              <Link to="/minha-loja" className={style.btnPrimario}><FaCog aria-hidden="true" /> Gerir loja</Link>
            ) : (
              <>
                <a
                  className={style.btnWhats}
                  href={linkWhatsApp(loja.whatsapp, `Olá ${loja.nome}! Vi a vossa loja na For Art e gostaria de saber mais sobre os vossos materiais.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FaWhatsapp aria-hidden="true" /> WhatsApp
                </a>
                <a className={style.btnSecundario} href={`mailto:${loja.email}`}>
                  <FaEnvelope aria-hidden="true" /> E-mail
                </a>
              </>
            )}
          </div>
        </header>

        <section className={style.bloco} aria-labelledby="t-prod-loja">
          <h2 id="t-prod-loja">Produtos</h2>

          {categorias.length > 2 && (
            <div className={style.chips} role="group" aria-label="Categorias">
              {categorias.map((c) => (
                <button key={c} type="button" aria-pressed={c === categoria}
                  className={c === categoria ? `${style.chip} ${style.chipAtivo}` : style.chip}
                  onClick={() => setCategoria(c)}>{c}</button>
              ))}
            </div>
          )}

          {produtos.length === 0 ? (
            <p className={style.vazio}>Esta loja ainda não publicou artigos.</p>
          ) : (
            <div className={style.grid}>
              {produtos.map((p) => (<CardProduto key={p.id} produto={p} mostrarLoja={false} />))}
            </div>
          )}
        </section>
      </main>
      
    </>
  );
}

export default Loja;