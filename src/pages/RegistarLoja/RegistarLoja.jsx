import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { FaStore, FaCamera, FaCheckCircle } from "react-icons/fa";
import NavBar from "../../components/Layout/NavBar/NavBar";
import {
  CATEGORIAS_MATERIAIS, LIMITE_DESCRICAO_LOJA, LIMITE_FOTO_MB, registarLoja,
} from "../Materiais/mockMateriais";
import style from "./RegistarLoja.module.css";

// Rota: <Route path="/registar-loja" element={<RegistarLoja />} />
const PAISES = ["Angola", "Portugal", "Brasil", "Moçambique", "Cabo Verde", "Outro"];
const INICIAL = { nome: "", descricao: "", cidade: "", pais: "Angola", whatsapp: "", email: "", categorias: [], termos: false };

function RegistarLoja() {
  const [dados, setDados] = useState(INICIAL);
  const [erros, setErros] = useState({});
  const [logo, setLogo] = useState(null); // { ficheiro, url }
  const [aEnviar, setAEnviar] = useState(false);
  const [lojaCriada, setLojaCriada] = useState(null);
  const logoRef = useRef(null);

  useEffect(() => { window.scrollTo(0, 0); }, [lojaCriada]);
  // liberta o URL temporário da pré-visualização
  useEffect(() => () => { if (logo?.url) URL.revokeObjectURL(logo.url); }, [logo]);

  function mudar(campo, valor) {
    setDados((d) => ({ ...d, [campo]: valor }));
    if (erros[campo]) setErros((e) => ({ ...e, [campo]: undefined }));
  }

  function alternarCategoria(c) {
    mudar("categorias", dados.categorias.includes(c) ? dados.categorias.filter((x) => x !== c) : [...dados.categorias, c]);
  }

  function escolherLogo(e) {
    const ficheiro = e.target.files?.[0];
    if (!ficheiro) return;
    if (!ficheiro.type.startsWith("image/")) return setErros((x) => ({ ...x, logo: "Escolhe uma imagem (JPG, PNG ou WebP)." }));
    if (ficheiro.size > LIMITE_FOTO_MB * 1024 * 1024) return setErros((x) => ({ ...x, logo: `A imagem não pode ter mais de ${LIMITE_FOTO_MB} MB.` }));
    setErros((x) => ({ ...x, logo: undefined }));
    setLogo({ ficheiro, url: URL.createObjectURL(ficheiro) });
  }

  function validar() {
    const e = {};
    if (dados.nome.trim().length < 3) e.nome = "Escreve o nome da loja (mínimo 3 letras).";
    if (dados.descricao.trim().length < 20) e.descricao = "Descreve a loja em pelo menos 20 caracteres.";
    if (!dados.cidade.trim()) e.cidade = "Indica a cidade.";
    if (dados.categorias.length === 0) e.categorias = "Escolhe pelo menos uma categoria.";
    const numero = dados.whatsapp.replace(/[\s+()-]/g, "");
    if (!/^\d{9,15}$/.test(numero)) e.whatsapp = "Número inválido. Usa o formato com indicativo, ex: 244 9xx xxx xxx.";
    if (dados.email && !/^\S+@\S+\.\S+$/.test(dados.email)) e.email = "E-mail inválido.";
    if (!dados.termos) e.termos = "Tens de aceitar as condições para registar a loja.";
    return e;
  }

  async function enviar(ev) {
    ev.preventDefault();
    const e = validar();
    setErros(e);
    if (Object.keys(e).length > 0) {
      document.getElementById(`campo-${Object.keys(e)[0]}`)?.focus();
      return;
    }
    setAEnviar(true);
    // TODO (API): POST /api/lojas (multipart: dados + logo)
    const nova = await registarLoja({ ...dados, whatsapp: dados.whatsapp.replace(/[\s+()-]/g, "") });
    setAEnviar(false);
    setLojaCriada(nova);
  }

  if (lojaCriada) {
    return (
      <>
        <NavBar />
        <main className={style.pagina}>
          <section className={style.sucesso} aria-live="polite">
            <FaCheckCircle aria-hidden="true" />
            <h1>Loja registada!</h1>
            <p><strong>{lojaCriada.nome}</strong> já está pronta. Agora publica os teus primeiros artigos.</p>
            <div className={style.sucessoBotoes}>
              <Link to="/minha-loja" className={style.btnPrimario}>Ir para o painel da loja</Link>
              <Link to="/materiais" className={style.btnSecundario}>Ver materiais</Link>
            </div>
          </section>
        </main>
        <Footer />
      </>
    );
  }

  const classe = (campo) => (erros[campo] ? `${style.campo} ${style.comErro}` : style.campo);

  return (
    <>
      <NavBar />
      <main className={style.pagina}>
        <header className={style.topo}>
          <span className={style.icone} aria-hidden="true"><FaStore /></span>
          <div>
            <h1>Registar a minha loja</h1>
            <p>Vende os teus materiais a artistas de toda a comunidade For Art. Leva 2 minutos.</p>
          </div>
        </header>

        <form className={style.form} onSubmit={enviar} noValidate>
          {/* Logótipo */}
          <div className={style.logoBloco}>
            <button type="button" className={style.logoBtn} onClick={() => logoRef.current?.click()} aria-label="Escolher logótipo da loja">
              {logo ? <img src={logo.url} alt="Pré-visualização do logótipo" /> : <FaCamera aria-hidden="true" />}
            </button>
            <div>
              <strong>Logótipo da loja</strong>
              <small>Opcional · JPG, PNG ou WebP · até {LIMITE_FOTO_MB} MB</small>
              {erros.logo && <span className={style.erro} role="alert">{erros.logo}</span>}
            </div>
            <input ref={logoRef} type="file" accept="image/*" hidden onChange={escolherLogo} />
          </div>

          <div className={classe("nome")}>
            <label htmlFor="campo-nome">Nome da loja *</label>
            <input id="campo-nome" value={dados.nome} maxLength={60} onChange={(e) => mudar("nome", e.target.value)} placeholder="Ex: Casa das Cores" aria-invalid={!!erros.nome} />
            {erros.nome && <span className={style.erro} role="alert">{erros.nome}</span>}
          </div>

          <div className={classe("descricao")}>
            <label htmlFor="campo-descricao">Sobre a loja *</label>
            <textarea id="campo-descricao" rows={4} value={dados.descricao} maxLength={LIMITE_DESCRICAO_LOJA} onChange={(e) => mudar("descricao", e.target.value)} placeholder="O que vendes, quem atendes, onde entregas..." aria-invalid={!!erros.descricao} />
            <span className={style.contador}>{dados.descricao.length}/{LIMITE_DESCRICAO_LOJA}</span>
            {erros.descricao && <span className={style.erro} role="alert">{erros.descricao}</span>}
          </div>

          <div className={style.linha}>
            <div className={classe("cidade")}>
              <label htmlFor="campo-cidade">Cidade *</label>
              <input id="campo-cidade" value={dados.cidade} onChange={(e) => mudar("cidade", e.target.value)} placeholder="Ex: Luanda" aria-invalid={!!erros.cidade} />
              {erros.cidade && <span className={style.erro} role="alert">{erros.cidade}</span>}
            </div>
            <div className={style.campo}>
              <label htmlFor="campo-pais">País *</label>
              <select id="campo-pais" value={dados.pais} onChange={(e) => mudar("pais", e.target.value)}>
                {PAISES.map((p) => (<option key={p}>{p}</option>))}
              </select>
            </div>
          </div>

          <fieldset className={classe("categorias")} id="campo-categorias" tabIndex={-1}>
            <legend>O que vendes? * <small>(escolhe uma ou mais)</small></legend>
            <div className={style.chips}>
              {CATEGORIAS_MATERIAIS.map((c) => (
                <button key={c} type="button" aria-pressed={dados.categorias.includes(c)}
                  className={dados.categorias.includes(c) ? `${style.chip} ${style.chipAtivo}` : style.chip}
                  onClick={() => alternarCategoria(c)}>{c}</button>
              ))}
            </div>
            {erros.categorias && <span className={style.erro} role="alert">{erros.categorias}</span>}
          </fieldset>

          <div className={style.linha}>
            <div className={classe("whatsapp")}>
              <label htmlFor="campo-whatsapp">WhatsApp *</label>
              <input id="campo-whatsapp" type="tel" inputMode="tel" value={dados.whatsapp} onChange={(e) => mudar("whatsapp", e.target.value)} placeholder="244 9xx xxx xxx" aria-invalid={!!erros.whatsapp} />
              {erros.whatsapp && <span className={style.erro} role="alert">{erros.whatsapp}</span>}
            </div>
            <div className={classe("email")}>
              <label htmlFor="campo-email">E-mail <small>(opcional)</small></label>
              <input id="campo-email" type="email" value={dados.email} onChange={(e) => mudar("email", e.target.value)} placeholder="loja@exemplo.com" aria-invalid={!!erros.email} />
              {erros.email && <span className={style.erro} role="alert">{erros.email}</span>}
            </div>
          </div>

          <p className={style.aviso}>
            Os compradores vão contactar-te por WhatsApp ou e-mail. O preço, o pagamento e a entrega combinam-se
            directamente contigo — a For Art não processa pagamentos.
          </p>

          <div className={classe("termos")}>
            <label className={style.termos}>
              <input id="campo-termos" type="checkbox" checked={dados.termos} onChange={(e) => mudar("termos", e.target.checked)} />
              <span>Confirmo que a loja é minha e que vendo apenas materiais para artistas. *</span>
            </label>
            {erros.termos && <span className={style.erro} role="alert">{erros.termos}</span>}
          </div>

          <button type="submit" className={style.btnPrimario} disabled={aEnviar}>
            {aEnviar ? "A registar..." : "Registar a minha loja"}
          </button>
        </form>
      </main>
   
    </>
  );
}

export default RegistarLoja;