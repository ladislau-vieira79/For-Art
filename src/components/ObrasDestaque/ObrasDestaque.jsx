
import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";
import CardObra from "../../pages/Explorar/CardObra/CardObra";
import { mockObras } from "../../pages/Explorar/mockObras";
import styles from "./ObrasDestaque.module.css";

// TODO (API): trocar por GET /api/obras/destaques (obras escolhidas pela
// curadoria da semana). Por agora, as mais vistas do mock do Explorar.
const DESTAQUES = [...mockObras].sort((a, b) => b.views - a.views).slice(0, 10);

// O carrossel desliza -50%: a lista é duplicada para o loop não ter corte.
// A 2.ª cópia fica "inert" (sem foco/cliques) e escondida dos leitores de
// ecrã, para não haver links repetidos.
function ObrasDestaque() {
  return (
    <section className={styles.secao}>
      <div className={styles.cabecalho}>
        <div>
          <span className={styles.etiqueta}>Selecionadas esta semana</span>
          <h2>Obras em destaque</h2>
        </div>
        <Link to="/explorar" className={styles.verTodas}>
          Ver todas <FaArrowRight aria-hidden="true" />
        </Link>
      </div>

      <div className={styles.pista}>
        <div className={styles.trilho}>
          {DESTAQUES.map((obra) => (
            <div className={styles.item} key={obra.id}>
              <CardObra obra={obra} />
            </div>
          ))}
          {DESTAQUES.map((obra) => (
            <div
              className={styles.item}
              key={`copia-${obra.id}`}
              aria-hidden="true"
              ref={(el) => el && el.setAttribute("inert", "")}
            >
              <CardObra obra={obra} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ObrasDestaque;