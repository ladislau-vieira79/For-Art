import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { FaTimes, FaCamera } from "react-icons/fa";
import { CATEGORIAS_MATERIAIS, LIMITE_DESCRICAO_PRODUTO, LIMITE_FOTO_MB } from "../Materiais/mockMateriais";
import style from "./ProdutoFormModal.module.css";

// Criar ou editar um artigo. `produto` = null -> novo artigo.
// Esc fecha, Tab fica dentro da janela, o scroll da página fica bloqueado.
function ProdutoFormModal({ produto, aoGuardar, aoFechar }) {
  const editar = !!produto;
  const [nome, setNome] = useState(produto?.nome ?? "");
  const [categoria, setCategoria] = useState(produto?.categoria ?? "");
  const [preco, setPreco] = useState(produto?.preco ? String(produto.preco) : "");
  const [descricao, setDescricao] = useState(produto?.descricao ?? "");
  const [disponivel, setDisponivel] = useState(produto?.disponivel ?? true);
  const [foto, setFoto] = useState(produto?.imagem ? { url: produto.imagem, nova: false } : null);
  const [erros, setErros] = useState({});
  const janelaRef = useRef(null);
  const nomeRef = useRef(null);
  const fotoRef = useRef(null);

  useEffect(() => {
    const focoAnterior = document.activeElement;
    const overflowAnterior = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    nomeRef.current?.focus();
    return () => { document.body.style.overflow = overflowAnterior; focoAnterior?.focus?.(); };
  }, []);

  useEffect(() => () => { if (foto?.nova) URL.revokeObjectURL(foto.url); }, [foto]);

  useEffect(() => {
    function aoTecla(e) {
      if (e.key === "Escape") return aoFechar();
      if (e.key !== "Tab" || !janelaRef.current) return;
      const f = janelaRef.current.querySelectorAll('button:not([disabled]), input:not([type=hidden]), select, textarea');
      if (!f.length) return;
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    }
    document.addEventListener("keydown", aoTecla);
    return () => document.removeEventListener("keydown", aoTecla);
  });

  function escolherFoto(e) {
    const f = e.target.files?.[0];
    if (!f) return;
    if (!f.type.startsWith("image/")) return setErros((x) => ({ ...x, foto: "Escolhe uma imagem." }));
    if (f.size > LIMITE_FOTO_MB * 1024 * 1024) return setErros((x) => ({ ...x, foto: `Máximo ${LIMITE_FOTO_MB} MB.` }));
    setErros((x) => ({ ...x, foto: undefined }));
    setFoto({ url: URL.createObjectURL(f), nova: true, ficheiro: f });
  }

  function guardar(e) {
    e.preventDefault();
    const er = {};
    if (nome.trim().length < 3) er.nome = "Escreve o nome do artigo.";
    if (!categoria) er.categoria = "Escolhe a categoria.";
    if (preco !== "" && (!/^\d+$/.test(preco) || Number(preco) <= 0)) er.preco = "Usa só números, sem pontos nem vírgulas.";
    if (!foto) er.foto = "Adiciona uma foto do artigo.";
    setErros(er);
    if (Object.keys(er).length) return;
    // TODO (API): POST /api/produtos  ou  PATCH /api/produtos/:id  (multipart, com a foto)
    aoGuardar({
      ...(produto || {}),
      nome: nome.trim(),
      categoria,
      preco: preco === "" ? null : Number(preco),
      descricao: descricao.trim(),
      disponivel,
      imagem: foto.url,
    });
  }

  return createPortal(
    <div className={style.fundo} onMouseDown={(e) => e.target === e.currentTarget && aoFechar()}>
      <form className={style.janela} role="dialog" aria-modal="true" aria-labelledby="t-form-prod" ref={janelaRef} onSubmit={guardar} noValidate>
        <header className={style.cabecalho}>
          <h2 id="t-form-prod">{editar ? "Editar artigo" : "Novo artigo"}</h2>
          <button type="button" className={style.fechar} onClick={aoFechar} aria-label="Fechar"><FaTimes /></button>
        </header>

        <div className={style.corpo}>
          <div className={style.fotoBloco}>
            <button type="button" className={style.fotoBtn} onClick={() => fotoRef.current?.click()} aria-label="Escolher foto do artigo">
              {foto ? <img src={foto.url} alt="Foto do artigo" /> : <FaCamera aria-hidden="true" />}
            </button>
            <div>
              <strong>Foto do artigo *</strong>
              <small>JPG, PNG ou WebP · até {LIMITE_FOTO_MB} MB</small>
              {erros.foto && <span className={style.erro} role="alert">{erros.foto}</span>}
            </div>
            <input ref={fotoRef} type="file" accept="image/*" hidden onChange={escolherFoto} />
          </div>

          <div className={style.campo}>
            <label htmlFor="p-nome">Nome *</label>
            <input id="p-nome" ref={nomeRef} value={nome} maxLength={80} onChange={(e) => setNome(e.target.value)} placeholder="Ex: Tintas a óleo — conjunto 12 cores" />
            {erros.nome && <span className={style.erro} role="alert">{erros.nome}</span>}
          </div>

          <div className={style.linha}>
            <div className={style.campo}>
              <label htmlFor="p-cat">Categoria *</label>
              <select id="p-cat" value={categoria} onChange={(e) => setCategoria(e.target.value)}>
                <option value="">Escolher...</option>
                {CATEGORIAS_MATERIAIS.map((c) => (<option key={c}>{c}</option>))}
              </select>
              {erros.categoria && <span className={style.erro} role="alert">{erros.categoria}</span>}
            </div>
            <div className={style.campo}>
              <label htmlFor="p-preco">Preço (Kz) <small>vazio = "Sob consulta"</small></label>
              <input id="p-preco" inputMode="numeric" value={preco} onChange={(e) => setPreco(e.target.value)} placeholder="Ex: 12500" />
              {erros.preco && <span className={style.erro} role="alert">{erros.preco}</span>}
            </div>
          </div>

          <div className={style.campo}>
            <label htmlFor="p-desc">Descrição</label>
            <textarea id="p-desc" rows={4} value={descricao} maxLength={LIMITE_DESCRICAO_PRODUTO} onChange={(e) => setDescricao(e.target.value)} placeholder="Marca, medidas, quantidade, para que serve..." />
            <span className={style.contador}>{descricao.length}/{LIMITE_DESCRICAO_PRODUTO}</span>
          </div>

          <label className={style.check}>
            <input type="checkbox" checked={disponivel} onChange={(e) => setDisponivel(e.target.checked)} />
            <span>Artigo disponível em stock</span>
          </label>
        </div>

        <footer className={style.rodape}>
          <button type="button" className={style.btnSec} onClick={aoFechar}>Cancelar</button>
          <button type="submit" className={style.btnPri}>{editar ? "Guardar alterações" : "Publicar artigo"}</button>
        </footer>
      </form>
    </div>,
    document.body
  );
}

export default ProdutoFormModal;