import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  FaChevronLeft,
  FaChevronRight,
  FaPlay,
  FaCamera,
  FaMapMarkerAlt,
  FaRegCalendarAlt,
  FaBell,
  FaRegBell,
  FaRegImages,
} from "react-icons/fa";
import { listarExposicoes, formatarPeriodo } from "./mockExposicoes";
import ExposicaoModal from "./exposicaoModal.";
import style from "./exposicoesDestaque.module.css";

// Uso (no Feed):  <ExposicoesDestaque />
// TODO (API): carregar as exposições com fetch; guardar o lembrete com um
// POST — hoje o estado vive só no navegador.

const FILTROS = [
  { chave: "todas", rotulo: "Todas" },
  { chave: "proximas", rotulo: "Próximas" },
  { chave: "passadas", rotulo: "Já aconteceram" },
];

function ExposicoesDestaque() {
  const [filtro, setFiltro] = useState("todas");
  const [aberta, setAberta] = useState(null); // id da exposição aberta
  const [lembretes, setLembretes] = useState(() => new Set());
  const [pode, setPode] = useState({ esq: false, dir: false });
  const trilhoRef = useRef(null);

  const exposicoes = useMemo(() => listarExposicoes(filtro), [filtro]);
  const exposicaoAberta = exposicoes.find((e) => e.id === aberta)
    ?? listarExposicoes("todas").find((e) => e.id === aberta);

  function alternarLembrete(id) {
    setLembretes((atual) => {
      const novo = new Set(atual);
      if (novo.has(id)) novo.delete(id);
      else novo.add(id);
      return novo;
    });
  }

  // mostra/esconde as setas conforme há mais cards para os lados
  const medir = useCallback(() => {
    const el = trilhoRef.current;
    if (!el) return;
    setPode({
      esq: el.scrollLeft > 4,
      dir: el.scrollLeft + el.clientWidth < el.scrollWidth - 4,
    });
  }, []);

  useEffect(() => {
    trilhoRef.current?.scrollTo({ left: 0 });
    medir();
    window.addEventListener("resize", medir);
    return () => window.removeEventListener("resize", medir);
  }, [filtro, medir]);

  function mover(sentido) {
    const el = trilhoRef.current;
    if (!el) return;
    el.scrollBy({ left: sentido * (el.clientWidth * 0.8), behavior: "smooth" });
  }

  return (
    <section className={style.secao} aria-labelledby="titulo-exposicoes">
      <header className={style.cabecalho}>
        <div>
          <h2 id="titulo-exposicoes">Exposições em destaque</h2>
          <p>Próximas aberturas e memórias das que já aconteceram.</p>
        </div>

        <div className={style.setas}>
          <button
            type="button"
            onClick={() => mover(-1)}
            disabled={!pode.esq}
            aria-label="Exposições anteriores"
          >
            <FaChevronLeft />
          </button>
          <button
            type="button"
            onClick={() => mover(1)}
            disabled={!pode.dir}
            aria-label="Mais exposições"
          >
            <FaChevronRight />
          </button>
        </div>
      </header>

      <div className={style.filtros} role="group" aria-label="Filtrar exposições">
        {FILTROS.map((f) => (
          <button
            key={f.chave}
            type="button"
            className={f.chave === filtro ? `${style.filtro} ${style.filtroAtivo}` : style.filtro}
            aria-pressed={f.chave === filtro}
            onClick={() => setFiltro(f.chave)}
          >
            {f.rotulo}
          </button>
        ))}
      </div>

      {exposicoes.length === 0 ? (
        <div className={style.vazio}>
          <FaRegImages aria-hidden="true" />
          <p>Ainda não há exposições nesta lista.</p>
        </div>
      ) : (
        <div className={style.trilho} ref={trilhoRef} onScroll={medir} tabIndex={-1}>
          {exposicoes.map((exp) => {
            const { estado } = exp;
            const totalFotos = exp.fotos.length;
            const lembrar = lembretes.has(exp.id);

            return (
              <article key={exp.id} className={style.cartao}>
                <div className={style.capaBox}>
                  <img
                    className={style.capa}
                    src={exp.capa}
                    alt={`Exposição ${exp.titulo}`}
                    loading="lazy"
                  />
                  <div className={style.degrade} aria-hidden="true" />

                  <span className={`${style.estado} ${style[`estado_${estado.chave}`]}`}>
                    {estado.rotulo}
                  </span>

                  {exp.video && (
                    <span className={style.play} aria-hidden="true">
                      <FaPlay />
                    </span>
                  )}

                  <span className={style.midias}>
                    {exp.video && (
                      <span>
                        <FaPlay aria-hidden="true" /> Vídeo
                      </span>
                    )}
                    <span>
                      <FaCamera aria-hidden="true" /> {totalFotos}
                    </span>
                  </span>
                </div>

                <div className={style.corpo}>
                  <h3 className={style.titulo}>
                    <button
                      type="button"
                      className={style.abrir}
                      onClick={() => setAberta(exp.id)}
                    >
                      {exp.titulo}
                    </button>
                  </h3>

                  <p className={style.galeria}>{exp.galeria.nome}</p>

                  <ul className={style.meta}>
                    <li>
                      <FaRegCalendarAlt aria-hidden="true" />
                      {formatarPeriodo(exp.inicio, exp.fim)}
                    </li>
                    <li>
                      <FaMapMarkerAlt aria-hidden="true" />
                      {exp.cidade}
                    </li>
                  </ul>

                  <div className={style.rodape}>
                    <span className={style.ver}>
                      {estado.proxima ? "Ver detalhes" : exp.video ? "Ver fotos e vídeo" : "Ver fotos"}
                    </span>

                    {estado.proxima && (
                      <button
                        type="button"
                        className={lembrar ? `${style.lembrar} ${style.lembrarAtivo}` : style.lembrar}
                        onClick={() => alternarLembrete(exp.id)}
                        aria-pressed={lembrar}
                        aria-label={
                          lembrar
                            ? `Remover lembrete de ${exp.titulo}`
                            : `Lembrar-me de ${exp.titulo}`
                        }
                      >
                        {lembrar ? <FaBell /> : <FaRegBell />}
                      </button>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {exposicaoAberta && (
        <ExposicaoModal
          exposicao={exposicaoAberta}
          lembrar={lembretes.has(exposicaoAberta.id)}
          aoLembrar={() => alternarLembrete(exposicaoAberta.id)}
          aoFechar={() => setAberta(null)}
        />
      )}
    </section>
  );
}

export default ExposicoesDestaque;