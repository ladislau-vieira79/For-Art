import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { FaCloudUploadAlt, FaTimes, FaCheckCircle, FaPlus } from "react-icons/fa";
import NavBar from "../../components/Layout/NavBar/NavBar";
import Footer from "../../components/Layout/Footer";
import CursoCard from "../../components/Cursos/cursoCard";
import { CATEGORIAS_CURSOS, NIVEIS, MODALIDADES } from "../../components/Cursos/mockCursos";
import {
  LIMITE_CAPA_MB,
  MAX_APRENDERAS,
  UNIDADES_DURACAO,
  PERFIS_DO_UTILIZADOR,
  publicarCurso,
} from "./mockPublicarCurso";
import style from "./publicarCurso.module.css";

// Rota: <Route path="/publicar-curso" element={<PublicarCurso />} />
// Só artistas e galerias devem ver esta página (protege a rota quando
// tiveres login).

const VAZIO = {
  perfilId: PERFIS_DO_UTILIZADOR[0].id,
  titulo: "",
  categoria: "",
  nivel: "",
  descricao: "",
  materiais: "",
  modalidade: "",
  cidade: "",
  inicio: "",
  duracaoValor: "",
  duracaoUnidade: "semanas",
  aulas: "",
  horario: "",
  gratis: false,
  preco: "",
  vagas: "",
  autorizo: false,
};

// amanhã, no formato que o <input type="date"> aceita (AAAA-MM-DD)
function amanha() {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  const mes = String(d.getMonth() + 1).padStart(2, "0");
  const dia = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${mes}-${dia}`;
}

function PublicarCurso() {
  const [form, setForm] = useState(VAZIO);
  const [aprenderas, setAprenderas] = useState(["", "", ""]);
  const [capa, setCapa] = useState(null); // { file, url }
  const [erros, setErros] = useState({});
  const [aEnviar, setAEnviar] = useState(false);
  const [publicado, setPublicado] = useState(null);
  const [arrastar, setArrastar] = useState(false);
  const inputRef = useRef(null);

  // liberta a URL de pré-visualização ao sair da página
  useEffect(() => {
    return () => capa && URL.revokeObjectURL(capa.url);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const perfil = PERFIS_DO_UTILIZADOR.find((p) => p.id === form.perfilId) ?? PERFIS_DO_UTILIZADOR[0];
  const presencial = form.modalidade === "Presencial" || form.modalidade === "Híbrido";

  function alterar(campo, valor) {
    setForm((f) => ({ ...f, [campo]: valor }));
    if (erros[campo]) setErros((e) => ({ ...e, [campo]: undefined }));
  }

  function escolherCapa(lista) {
    const file = lista?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setErros((e) => ({ ...e, capa: "Só são aceites imagens (JPG, PNG, WEBP)." }));
      return;
    }
    if (file.size > LIMITE_CAPA_MB * 1024 * 1024) {
      setErros((e) => ({ ...e, capa: `A imagem pode ter no máximo ${LIMITE_CAPA_MB} MB.` }));
      return;
    }
    if (capa) URL.revokeObjectURL(capa.url);
    setCapa({ file, url: URL.createObjectURL(file) });
    setErros((e) => ({ ...e, capa: undefined }));
  }

  function removerCapa() {
    if (capa) URL.revokeObjectURL(capa.url);
    setCapa(null);
  }

  function alterarAprender(i, valor) {
    setAprenderas((l) => l.map((x, n) => (n === i ? valor : x)));
    if (erros.aprenderas) setErros((e) => ({ ...e, aprenderas: undefined }));
  }

  function validar() {
    const e = {};
    if (!capa) e.capa = "Adiciona uma imagem de capa para o curso.";
    if (form.titulo.trim().length < 5) e.titulo = "Indica um título com pelo menos 5 caracteres.";
    if (!form.categoria) e.categoria = "Escolhe a categoria.";
    if (!form.nivel) e.nivel = "Escolhe o nível.";
    if (form.descricao.trim().length < 40) e.descricao = "Descreve o curso com pelo menos 40 caracteres.";
    if (aprenderas.every((a) => !a.trim())) e.aprenderas = "Indica pelo menos uma coisa que o aluno vai aprender.";
    if (!form.modalidade) e.modalidade = "Escolhe online, presencial ou híbrido.";
    if (presencial && !form.cidade.trim()) e.cidade = "Indica a cidade onde decorre o curso.";
    if (!form.inicio) e.inicio = "Indica a data de início.";
    else if (form.inicio < amanha()) e.inicio = "A data de início tem de ser no futuro.";
    if (!(Number(form.duracaoValor) > 0)) e.duracaoValor = "Indica a duração.";
    if (!(Number(form.aulas) >= 1)) e.aulas = "Indica o número de aulas.";
    if (!form.horario.trim()) e.horario = "Indica o horário (ex: Sábados, 10h–12h).";
    if (!form.gratis && !(Number(form.preco) > 0)) e.preco = "Indica um preço maior que zero ou marca como gratuito.";
    const vagas = Number(form.vagas);
    if (!(vagas >= 1 && vagas <= 500)) e.vagas = "Indica as vagas (entre 1 e 500).";
    if (!form.autorizo) e.autorizo = "Confirma que tens autorização para ensinar este conteúdo.";
    return e;
  }

  async function enviar(ev) {
    ev.preventDefault();
    const e = validar();
    setErros(e);
    if (Object.keys(e).length > 0) {
      document.querySelector("[data-erro='true']")?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    setAEnviar(true);
    const resposta = await publicarCurso({
      ...form,
      perfil,
      preco: form.gratis ? 0 : Number(form.preco),
      aulas: Number(form.aulas),
      vagas: Number(form.vagas),
      duracao: `${form.duracaoValor} ${form.duracaoUnidade}`,
      aprenderas: aprenderas.map((a) => a.trim()).filter(Boolean),
      capa: capa.file,
    });
    setAEnviar(false);
    setPublicado(resposta);
  }

  function publicarOutro() {
    if (capa) URL.revokeObjectURL(capa.url);
    setCapa(null);
    setForm(VAZIO);
    setAprenderas(["", "", ""]);
    setErros({});
    setPublicado(null);
    window.scrollTo(0, 0);
  }

  // o card da pré-visualização é o MESMO da página Cursos
  const previa = useMemo(() => {
    const vagas = Number(form.vagas) || 0;
    return {
      id: 0,
      titulo: form.titulo.trim() || "Título do curso",
      categoria: form.categoria || "Categoria",
      nivel: form.nivel || "Nível",
      modalidade: form.modalidade || "Online",
      cidade: form.cidade.trim() || "Cidade",
      precoKz: form.gratis ? 0 : Number(form.preco) || 0,
      duracao: form.duracaoValor ? `${form.duracaoValor} ${form.duracaoUnidade}` : "Duração",
      inicio: form.inicio || new Date().toISOString(),
      instrutor: { tipo: perfil.tipo, nome: perfil.nome, to: perfil.to },
      imagem: capa?.url ?? "",
      vagas: { total: vagas, ocupadas: 0 },
      vagasRestantes: vagas,
      esgotado: false,
      ultimasVagas: false,
    };
  }, [form, capa, perfil]);

  if (publicado) {
    return (
      <>
        <NavBar />
        <main className={style.pagina}>
          <div className={style.sucesso}>
            <FaCheckCircle className={style.sucessoIcone} aria-hidden="true" />
            <h1>Curso enviado!</h1>
            <p>
              “{publicado.titulo}” foi enviado para revisão. Assim que for aprovado,
              aparece na página Cursos e no Feed.
            </p>
            <div className={style.sucessoAcoes}>
              <Link to="/cursos" className={style.btnPrimario}>Ver página Cursos</Link>
              <button type="button" className={style.btnSecundario} onClick={publicarOutro}>
                Publicar outro curso
              </button>
            </div>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  const campoErro = (nome) => (erros[nome] ? { "data-erro": "true" } : {});

  return (
    <>
      <NavBar />

      <main className={style.pagina}>
        <header className={style.topo}>
          <h1>Publicar curso</h1>
          <p>Partilha o que sabes: técnicas, materiais e experiência com quem quer aprender.</p>
        </header>

        <div className={style.layout}>
          <form className={style.form} onSubmit={enviar} noValidate>
            {/* ===== Quem ensina ===== */}
            <section className={style.bloco}>
              <h2>Quem ensina</h2>
              <label className={style.campo}>
                <span>Publicar como</span>
                <select value={form.perfilId} onChange={(e) => alterar("perfilId", e.target.value)}>
                  {PERFIS_DO_UTILIZADOR.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.tipo === "galeria" ? "Galeria" : "Artista"} · {p.nome}
                    </option>
                  ))}
                </select>
                <small>O curso aparece com o nome e o link deste perfil.</small>
              </label>
            </section>

            {/* ===== Capa ===== */}
            <section className={style.bloco} {...campoErro("capa")}>
              <h2>Imagem de capa</h2>
              {capa ? (
                <div className={style.capaPrevia}>
                  <img src={capa.url} alt="Capa do curso" />
                  <button type="button" onClick={removerCapa} aria-label="Remover imagem">
                    <FaTimes />
                  </button>
                </div>
              ) : (
                <div
                  className={arrastar ? `${style.zona} ${style.zonaAtiva}` : style.zona}
                  onClick={() => inputRef.current?.click()}
                  onDragOver={(e) => { e.preventDefault(); setArrastar(true); }}
                  onDragLeave={() => setArrastar(false)}
                  onDrop={(e) => { e.preventDefault(); setArrastar(false); escolherCapa(e.dataTransfer.files); }}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && inputRef.current?.click()}
                >
                  <FaCloudUploadAlt aria-hidden="true" />
                  <strong>Arrasta a imagem ou clica para escolher</strong>
                  <span>Formato horizontal (16:10) · JPG, PNG ou WEBP · máx. {LIMITE_CAPA_MB} MB</span>
                </div>
              )}
              <input
                ref={inputRef}
                type="file"
                accept="image/*"
                hidden
                onChange={(e) => { escolherCapa(e.target.files); e.target.value = ""; }}
              />
              {erros.capa && <span className={style.erro}>{erros.capa}</span>}
            </section>

            {/* ===== Informação ===== */}
            <section className={style.bloco}>
              <h2>Sobre o curso</h2>

              <label className={style.campo} {...campoErro("titulo")}>
                <span>Título *</span>
                <input
                  type="text"
                  value={form.titulo}
                  maxLength={80}
                  placeholder="Ex: Aguarela para iniciantes"
                  onChange={(e) => alterar("titulo", e.target.value)}
                />
                {erros.titulo && <span className={style.erro}>{erros.titulo}</span>}
              </label>

              <div className={style.duas}>
                <label className={style.campo} {...campoErro("categoria")}>
                  <span>Categoria *</span>
                  <select value={form.categoria} onChange={(e) => alterar("categoria", e.target.value)}>
                    <option value="">Escolhe…</option>
                    {CATEGORIAS_CURSOS.map((c) => <option key={c} value={c}>{c}</option>)}
                  </select>
                  {erros.categoria && <span className={style.erro}>{erros.categoria}</span>}
                </label>

                <label className={style.campo} {...campoErro("nivel")}>
                  <span>Nível *</span>
                  <select value={form.nivel} onChange={(e) => alterar("nivel", e.target.value)}>
                    <option value="">Escolhe…</option>
                    {NIVEIS.map((n) => <option key={n} value={n}>{n}</option>)}
                  </select>
                  {erros.nivel && <span className={style.erro}>{erros.nivel}</span>}
                </label>
              </div>

              <label className={style.campo} {...campoErro("descricao")}>
                <span>Descrição *</span>
                <textarea
                  rows={4}
                  value={form.descricao}
                  maxLength={600}
                  placeholder="Para quem é o curso e o que o aluno leva no fim."
                  onChange={(e) => alterar("descricao", e.target.value)}
                />
                <small className={style.contador}>{form.descricao.length}/600</small>
                {erros.descricao && <span className={style.erro}>{erros.descricao}</span>}
              </label>

              <div className={style.campo} {...campoErro("aprenderas")}>
                <span>O que o aluno vai aprender *</span>
                <ul className={style.lista}>
                  {aprenderas.map((a, i) => (
                    <li key={i}>
                      <input
                        type="text"
                        value={a}
                        maxLength={90}
                        aria-label={`Ponto ${i + 1}`}
                        placeholder={i === 0 ? "Ex: Controlar a água e o pigmento" : "Mais um ponto"}
                        onChange={(e) => alterarAprender(i, e.target.value)}
                      />
                      {aprenderas.length > 1 && (
                        <button
                          type="button"
                          className={style.remover}
                          onClick={() => setAprenderas((l) => l.filter((_, n) => n !== i))}
                          aria-label={`Remover ponto ${i + 1}`}
                        >
                          <FaTimes />
                        </button>
                      )}
                    </li>
                  ))}
                </ul>
                {aprenderas.length < MAX_APRENDERAS && (
                  <button
                    type="button"
                    className={style.btnLinha}
                    onClick={() => setAprenderas((l) => [...l, ""])}
                  >
                    <FaPlus aria-hidden="true" /> Adicionar ponto
                  </button>
                )}
                {erros.aprenderas && <span className={style.erro}>{erros.aprenderas}</span>}
              </div>

              <label className={style.campo}>
                <span>Material (opcional)</span>
                <input
                  type="text"
                  value={form.materiais}
                  maxLength={120}
                  placeholder="Ex: Tintas e telas incluídas no preço"
                  onChange={(e) => alterar("materiais", e.target.value)}
                />
              </label>
            </section>

            {/* ===== Formato ===== */}
            <section className={style.bloco}>
              <h2>Formato e datas</h2>

              <div className={style.duas}>
                <label className={style.campo} {...campoErro("modalidade")}>
                  <span>Modalidade *</span>
                  <select value={form.modalidade} onChange={(e) => alterar("modalidade", e.target.value)}>
                    <option value="">Escolhe…</option>
                    {MODALIDADES.map((m) => <option key={m} value={m}>{m}</option>)}
                  </select>
                  {erros.modalidade && <span className={style.erro}>{erros.modalidade}</span>}
                </label>

                {presencial && (
                  <label className={style.campo} {...campoErro("cidade")}>
                    <span>Cidade *</span>
                    <input
                      type="text"
                      value={form.cidade}
                      placeholder="Ex: Luanda"
                      onChange={(e) => alterar("cidade", e.target.value)}
                    />
                    {erros.cidade && <span className={style.erro}>{erros.cidade}</span>}
                  </label>
                )}
              </div>

              <div className={style.duas}>
                <label className={style.campo} {...campoErro("inicio")}>
                  <span>Data de início *</span>
                  <input
                    type="date"
                    value={form.inicio}
                    min={amanha()}
                    onChange={(e) => alterar("inicio", e.target.value)}
                  />
                  {erros.inicio && <span className={style.erro}>{erros.inicio}</span>}
                </label>

                <label className={style.campo} {...campoErro("horario")}>
                  <span>Horário *</span>
                  <input
                    type="text"
                    value={form.horario}
                    maxLength={60}
                    placeholder="Ex: Sábados, 10h–12h"
                    onChange={(e) => alterar("horario", e.target.value)}
                  />
                  {erros.horario && <span className={style.erro}>{erros.horario}</span>}
                </label>
              </div>

              <div className={style.duas}>
                <div className={style.campo} {...campoErro("duracaoValor")}>
                  <span>Duração *</span>
                  <div className={style.duracao}>
                    <input
                      type="number"
                      min="1"
                      inputMode="numeric"
                      aria-label="Duração"
                      value={form.duracaoValor}
                      onChange={(e) => alterar("duracaoValor", e.target.value)}
                    />
                    <select
                      aria-label="Unidade da duração"
                      value={form.duracaoUnidade}
                      onChange={(e) => alterar("duracaoUnidade", e.target.value)}
                    >
                      {UNIDADES_DURACAO.map((u) => <option key={u} value={u}>{u}</option>)}
                    </select>
                  </div>
                  {erros.duracaoValor && <span className={style.erro}>{erros.duracaoValor}</span>}
                </div>

                <label className={style.campo} {...campoErro("aulas")}>
                  <span>Número de aulas *</span>
                  <input
                    type="number"
                    min="1"
                    inputMode="numeric"
                    value={form.aulas}
                    onChange={(e) => alterar("aulas", e.target.value)}
                  />
                  {erros.aulas && <span className={style.erro}>{erros.aulas}</span>}
                </label>
              </div>
            </section>

            {/* ===== Preço e vagas ===== */}
            <section className={style.bloco}>
              <h2>Preço e vagas</h2>

              <label className={style.interruptor}>
                <input
                  type="checkbox"
                  checked={form.gratis}
                  onChange={(e) => alterar("gratis", e.target.checked)}
                />
                <span>Curso gratuito</span>
              </label>

              <div className={style.duas}>
                {!form.gratis && (
                  <label className={style.campo} {...campoErro("preco")}>
                    <span>Preço por aluno *</span>
                    <div className={style.prefixo}>
                      <b>Kz</b>
                      <input
                        type="number"
                        min="1"
                        inputMode="numeric"
                        value={form.preco}
                        onChange={(e) => alterar("preco", e.target.value)}
                      />
                    </div>
                    {erros.preco && <span className={style.erro}>{erros.preco}</span>}
                  </label>
                )}

                <label className={style.campo} {...campoErro("vagas")}>
                  <span>Vagas *</span>
                  <input
                    type="number"
                    min="1"
                    max="500"
                    inputMode="numeric"
                    value={form.vagas}
                    onChange={(e) => alterar("vagas", e.target.value)}
                  />
                  {erros.vagas && <span className={style.erro}>{erros.vagas}</span>}
                </label>
              </div>
            </section>

            {/* ===== Confirmação ===== */}
            <label className={style.interruptor} {...campoErro("autorizo")}>
              <input
                type="checkbox"
                checked={form.autorizo}
                onChange={(e) => alterar("autorizo", e.target.checked)}
              />
              <span>Tenho autorização para ensinar este conteúdo e as informações são verdadeiras.</span>
            </label>
            {erros.autorizo && <span className={style.erro}>{erros.autorizo}</span>}

            <button type="submit" className={style.btnPublicar} disabled={aEnviar}>
              {aEnviar ? "A enviar..." : "Publicar curso"}
            </button>
          </form>

          {/* ===== Pré-visualização (o mesmo card da página Cursos) ===== */}
          <aside className={style.previa}>
            <h2>Pré-visualização</h2>
            <CursoCard curso={previa} aoAbrir={() => {}} inscrito={false} />
            <p className={style.previaNota}>É assim que o curso aparece na página Cursos.</p>
          </aside>
        </div>
      </main>

      <Footer />
    </>
  );
}

export default PublicarCurso;