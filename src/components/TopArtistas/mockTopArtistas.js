// Dados de exemplo — troca por chamadas à tua API.
// TODO (API): GET /api/artistas/top?periodo=semana&limite=10
// Já deve vir ordenado (1.º lugar primeiro).
//   variacao: % de visualizações face à semana anterior (positivo sobe, negativo desce)
//   verificado: artista com selo de verificação

export const mockTopArtistas = [
  { id: 1, nome: "David Mendes",    handle: "davidmendes",   foto: null, verificado: true,  variacao: 18,  visualizacoesSemana: 4650 },
  { id: 2, nome: "Osvaldo Vieira",  handle: "osvaldovieira", foto: null, verificado: true,  variacao: 9,   visualizacoesSemana: 3200 },
  { id: 3, nome: "Inês Cardoso",    handle: "inescardoso",   foto: null, verificado: true,  variacao: -12, visualizacoesSemana: 2750 },
  { id: 4, nome: "Amara Duarte",    handle: "amaraduarte",   foto: null, verificado: false, variacao: 24,  visualizacoesSemana: 2480 },
  { id: 5, nome: "Léa Fonseca",     handle: "leafonseca",    foto: null, verificado: true,  variacao: -5,  visualizacoesSemana: 2210 },
  { id: 6, nome: "Rui Sousa",       handle: "ruisousa",      foto: null, verificado: false, variacao: 31,  visualizacoesSemana: 1980 },
  { id: 7, nome: "Marta Lopes",     handle: "martalopes",    foto: null, verificado: true,  variacao: 3,   visualizacoesSemana: 1720 },
  { id: 8, nome: "Tomás Neto",      handle: "tomasneto",     foto: null, verificado: false, variacao: -18, visualizacoesSemana: 1490 },
  { id: 9, nome: "Helena Baptista", handle: "helenabaptista",foto: null, verificado: false, variacao: 7,   visualizacoesSemana: 1310 },
  { id: 10, nome: "Kiala Fernandes",handle: "kialafernandes",foto: null, verificado: false, variacao: 12,  visualizacoesSemana: 1120 },
];

// quantos aparecem no Feed antes de abrir o ranking completo
export const TOP_NO_FEED = 3;