

import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { FaChevronLeft, FaChevronRight, FaArrowRight, FaCheck, FaEye } from "react-icons/fa";
import { mockObras } from "../../pages/Explorar/mockObras";
import { formatarNumero, formatarKz } from "../../utils/formatar";
import foto1 from "../../components/img/Foto1.png";
import foto2 from "../../components/img/Foto2.png";
import foto3 from "../../components/img/Foto3.png";
import style from "./Carrossel.module.css";

const INTERVALO = 6000; // ms por slide (mais tempo para ler o conteúdo)
const DESLIZE_MIN = 50; // px mínimos para contar como "passar o dedo"

// "obraId" = obra mostrada no cartão "Em destaque" à direita.
// TODO (API): trocar por obras escolhidas pela curadoria.
const slidesData = [
  {
    img: foto1,
    badge: "✦ Novidade",
    titulo: "A arte ganha vida quando te inspiras",
    texto:
      "Descobre obras de artistas de Angola e do mundo lusófono e fala diretamente com quem as criou.",
    pontos: ["Filtra por categoria, técnica e preço", "Contacto direto com o artista"],
    link: "/explorar",
    textoBotao: "Explorar obras",
    link2: "/descobrir",
    textoBotao2: "Ver destaques",
    obraId: 1,
  },
  {
    img: foto2,
    badge: "✦ Missão",
    titulo: "Dá visibilidade à tua arte",
    texto:
      "Publica, expõe e vende as tuas obras. Mesmo que ainda estejas a começar, há quem queira descobrir-te.",
    pontos: ["Criar perfil é grátis", "Comissão só sobre vendas", "Galerias podem descobrir-te"],
    link: "/cadastro",
    textoBotao: "Criar conta grátis",
    link2: "/sobre",
    textoBotao2: "Saber mais",
    obraId: 6,
  },
  {
    img: foto3,
    badge: "✦ Oportunidade",
    titulo: "Descobre os próximos grandes artistas",
    texto:
      "Uma plataforma dedicada a revelar talentos: todos os dias, novos artistas em destaque.",
    pontos: ["Novos talentos todos os dias", "Artista da semana", "Coleções com curadoria"],
    link: "/artistas",
    textoBotao: "Ver artistas",
    link2: "/descobrir",
    textoBotao2: "Novos talentos",
    obraId: 10,
  },
];

const pad = (n) => String(n).padStart(2, "0");

function Carousel() {
  const [index, setIndex] = useState(0);
  const [pausado, setPausado] = useState(false);
  const [reduzMovimento, setReduzMovimento] = useState(false);
  const toqueX = useRef(null);

  // respeita quem pediu menos movimento: sem avanço automático
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const atualizar = () => setReduzMovimento(mq.matches);
    atualizar();
    mq.addEventListener("change", atualizar);
    return () => mq.removeEventListener("change", atualizar);
  }, []);

  function irParaSlide(n) {
    setIndex((n + slidesData.length) % slidesData.length);
  }

  // A barra de progresso é quem manda: quando acaba a animação, avança.
  // Assim, pausar (rato/foco) pára a barra E o avanço, sempre sincronizados.
  function aoAcabarProgresso() {
    irParaSlide(index + 1);
  }

  function aoTocarInicio(e) {
    toqueX.current = e.touches[0].clientX;
  }

  function aoTocarFim(e) {
    if (toqueX.current == null) return;
    const dx = e.changedTouches[0].clientX - toqueX.current;
    toqueX.current = null;
    if (Math.abs(dx) >= DESLIZE_MIN) irParaSlide(index + (dx < 0 ? 1 : -1));
  }

  function aoPremirTecla(e) {
    if (e.key === "ArrowLeft") irParaSlide(index - 1);
    if (e.key === "ArrowRight") irParaSlide(index + 1);
  }

  return (
    <section
      className={style.carousel}
      aria-roledescription="carrossel"
      aria-label="Destaques da plataforma"
      onMouseEnter={() => setPausado(true)}
      onMouseLeave={() => setPausado(false)}
      onFocus={() => setPausado(true)}
      onBlur={() => setPausado(false)}
      onTouchStart={aoTocarInicio}
      onTouchEnd={aoTocarFim}
      onKeyDown={aoPremirTecla}
    >
      {slidesData.map((slide, i) => {
        const ativo = i === index;
        const obra = mockObras.find((o) => o.id === slide.obraId) ?? mockObras[0];
        const tab = ativo ? 0 : -1;

        return (
          <div
            key={slide.titulo}
            className={ativo ? `${style.slide} ${style.active}` : style.slide}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} de ${slidesData.length}`}
            aria-hidden={!ativo}
          >
            <img className={style.fundo} src={slide.img} alt="" />

            <div className={style.overlay}>
              <div className={style.interior}>
                <div className={style.conteudo}>
                  <span className={style.badge}>{slide.badge}</span>
                  <h2>{slide.titulo}</h2>
                  <p className={style.texto}>{slide.texto}</p>

                  <ul className={style.pontos}>
                    {slide.pontos.map((p) => (
                      <li key={p}>
                        <FaCheck aria-hidden="true" /> {p}
                      </li>
                    ))}
                  </ul>

                  <div className={style.botoes}>
                    <Link to={slide.link} className={style.btn} tabIndex={tab}>
                      {slide.textoBotao} <FaArrowRight aria-hidden="true" />
                    </Link>
                    <Link to={slide.link2} className={style.btnSec} tabIndex={tab}>
                      {slide.textoBotao2}
                    </Link>
                  </div>
                </div>

                {/* Cartão "Em destaque" (só em ecrãs largos) */}
                <Link to={`/obra/${obra.id}`} className={style.destaque} tabIndex={tab}>
                  <span className={style.destaqueRotulo}>Em destaque</span>
                  <img src={obra.imagem} alt="" loading="lazy" />
                  <div className={style.destaqueInfo}>
                    <strong>{obra.Titulo_obra}</strong>
                    <span>{obra.Nome_artista}</span>
                    <div className={style.destaqueRodape}>
                      <span className={style.destaquePreco}>
                        {obra.precoNumero != null ? formatarKz(obra.precoNumero) : "Sob consulta"}
                      </span>
                      <span className={style.destaqueViews}>
                        <FaEye aria-hidden="true" /> {formatarNumero(obra.views)}
                      </span>
                    </div>
                  </div>
                </Link>
              </div>
            </div>
          </div>
        );
      })}

      <button
        type="button"
        className={`${style.seta} ${style.prev}`}
        onClick={() => irParaSlide(index - 1)}
        aria-label="Slide anterior"
      >
        <FaChevronLeft aria-hidden="true" />
      </button>
      <button
        type="button"
        className={`${style.seta} ${style.next}`}
        onClick={() => irParaSlide(index + 1)}
        aria-label="Slide seguinte"
      >
        <FaChevronRight aria-hidden="true" />
      </button>

      <div className={style.dots}>
        {slidesData.map((s, i) => (
          <button
            type="button"
            key={s.titulo}
            className={i === index ? `${style.dot} ${style.ativo}` : style.dot}
            onClick={() => irParaSlide(i)}
            aria-label={`Ir para o slide ${i + 1}`}
            aria-current={i === index}
          />
        ))}
      </div>

      <span className={style.contador} aria-hidden="true">
        {pad(index + 1)} <span>/ {pad(slidesData.length)}</span>
      </span>

      {!reduzMovimento && (
        <div className={style.progresso} aria-hidden="true">
          <div
            key={index} /* key nova reinicia a animação a cada slide */
            className={style.progressoBarra}
            style={{
              animationDuration: `${INTERVALO}ms`,
              animationPlayState: pausado ? "paused" : "running",
            }}
            onAnimationEnd={aoAcabarProgresso}
          />
        </div>
      )}
    </section>
  );
}

export default Carousel;