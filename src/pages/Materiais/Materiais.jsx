import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { FaSearch, FaStore, FaMapMarkerAlt, FaCheckCircle, FaArrowRight, FaPalette, FaBoxOpen } from "react-icons/fa";
import NavBar from "../../components/Layout/NavBar/NavBar";
import CardProduto from "../../components/Materiais/CardProduto";
import { CATEGORIAS_MATERIAIS, mockLojas, mockProdutos, contarProdutos } from "./mockMateriais";
import style from "./Materiais.module.css";

function Materiais() {
  const [categoria, setCategoria] = useState("Todos");
  const [busca, setBusca] = useState("");

  const produtos = useMemo(() => {
    const q = busca.trim().toLowerCase();
    return mockProdutos.filter(
      (p) => (categoria === "Todos" || p.categoria === categoria) && (!q || p.nome.toLowerCase().includes(q))
    );
  }, [categoria, busca]);

  return (
    <>
      <NavBar />
      <main className={style.pagina}>
        {/* ===== Hero ===== */}
        <header className={style.hero}>
          <span className={style.etiqueta}><FaPalette aria-hidden="true" /> Materiais para artistas</span>
          <h1>Tudo o que precisas para criar, vindo de lojas da comunidade</h1>
          <p>Tintas, telas, pincéis, papel, barro e equipamento digital — vendidos por lojas que conhecem a arte.</p>
          <form className={style.busca} role="search" onSubmit={(e) => e.preventDefault()}>
            <FaSearch aria-hidden="true" />
            <input type="search" value={busca} onChange={(e) => setBusca(e.target.value)} placeholder="Procurar materiais..." aria-label="Procurar materiais" />
          </form>
        </header>

        {/* ===== Categorias ===== */}
        <div className={style.chips} role="group" aria-label="Categorias">
          {["Todos", ...CATEGORIAS_MATERIAIS].map((c) => (
            <button key={c} type="button" aria-pressed={c === categoria}
              className={c === categoria ? `${style.chip} ${style.chipAtivo}` : style.chip}
              onClick={() => setCategoria(c)}>{c}</button>
          ))}
        </div>

        {/* ===== Lojas ===== */}
        <section className={style.bloco} aria-labelledby="t-lojas">
          <h2 id="t-lojas">Lojas em destaque</h2>
          <div className={style.lojas}>
            {mockLojas.map((l) => (
              <Link key={l.id} to={`/loja/${l.id}`} className={style.loja}>
                <span className={style.lojaLogo} aria-hidden="true"><FaStore /></span>
                <span className={style.lojaTexto}>
                  <strong>{l.nome} {l.verificada && <FaCheckCircle className={style.ok} aria-label="Loja verificada" />}</strong>
                  <small><FaMapMarkerAlt aria-hidden="true" /> {l.cidade}, {l.pais}</small>
                  <small>{contarProdutos(l.id)} produtos</small>
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* ===== Produtos ===== */}
        <section className={style.bloco} aria-labelledby="t-prod">
          <h2 id="t-prod">{categoria === "Todos" ? "Todos os materiais" : categoria}</h2>
          {produtos.length === 0 ? (
            <p className={style.vazio}><FaBoxOpen aria-hidden="true" /> Nenhum material encontrado.</p>
          ) : (
            <div className={style.grid}>
              {produtos.map((p) => (
                <CardProduto key={p.id} produto={p} />
              ))}
            </div>
          )}
        </section>

        {/* ===== CTA para lojas ===== */}
        <aside className={style.cta}>
          <div>
            <h2>Tens uma loja de materiais?</h2>
            <p>Regista a tua loja na For Art, publica os teus artigos e chega a artistas de todo o mundo.</p>
          </div>
          <Link to="/registar-loja" className={style.ctaBtn}>Registar a minha loja <FaArrowRight aria-hidden="true" /></Link>
        </aside>
      </main>
      
    </>
  );
}

export default Materiais;