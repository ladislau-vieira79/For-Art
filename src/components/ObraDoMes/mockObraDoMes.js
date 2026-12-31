// Dados de exemplo — troca por um fetch à tua API
// TODO (API): GET /api/obras/mais-vistas?ano=2026&mes=11&limite=3
//   -> [{ obraId, visualizacoes }] já ordenado, do mais visto para o menos visto.
//   O servidor soma as visualizações de CADA obra só dentro desse mês.
//
// Aqui guardamos as visualizações por mês ("AAAA-MM" -> { idDaObra: visualizações })
// para a lógica funcionar sem API. Os ids são os de mockObras.

import { mockObras } from "../../pages/Explorar/mockObras";
import { mockArtistas } from "../../pages/Artistas/mockArtistas";

const VISUALIZACOES_POR_MES = {
  "2026-09": { 1: 1210, 6: 1480, 10: 1330, 3: 940, 8: 760, 2: 520 },
  "2026-10": { 1: 980, 6: 1650, 10: 1720, 3: 1210, 8: 870, 5: 640 },
  "2026-11": { 6: 2310, 10: 2185, 3: 1960, 1: 1420, 8: 1105, 5: 830, 2: 640 },
};

export const MESES = [
  "Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho",
  "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro",
];

// O "Obra do Mês" mostra sempre um mês JÁ FECHADO (o mês anterior), para o
// resultado ser definitivo e não mudar de hora a hora. Em janeiro mostra dezembro.
export function mesAnterior(agora = new Date()) {
  const d = new Date(agora.getFullYear(), agora.getMonth() - 1, 1);
  return { ano: d.getFullYear(), mes: d.getMonth() }; // mes: 0-11
}

function chave({ ano, mes }) {
  return `${ano}-${String(mes + 1).padStart(2, "0")}`;
}

// Devolve { periodo, vencedora, podio } ou null se não houver dados desse mês.
// `podio` são o 2.º e o 3.º lugares.
export function obterObraDoMes(agora = new Date()) {
  const periodo = mesAnterior(agora);
  const dados = VISUALIZACOES_POR_MES[chave(periodo)];
  if (!dados) return null;

  const ranking = Object.entries(dados)
    .map(([id, visualizacoes]) => ({ id: Number(id), visualizacoes }))
    .sort((a, b) => b.visualizacoes - a.visualizacoes)
    .slice(0, 3)
    .map((r, i) => {
      const obra = mockObras.find((o) => o.id === r.id);
      if (!obra) return null;
      const artista = mockArtistas.find((a) => a.nome === obra.Nome_artista);
      return {
        posicao: i + 1,
        id: obra.id,
        titulo: obra.Titulo_obra,
        imagem: obra.imagem,
        categoria: obra.Categoria_Artista,
        artistaNome: obra.Nome_artista,
        artistaId: artista ? artista.id : null,
        visualizacoes: r.visualizacoes,
      };
    })
    .filter(Boolean);

  if (ranking.length === 0) return null;
  return {
    periodo: { ...periodo, rotulo: `${MESES[periodo.mes]} ${periodo.ano}`, nomeMes: MESES[periodo.mes] },
    vencedora: ranking[0],
    podio: ranking.slice(1),
  };
}