// Dados de exemplo — troca por um fetch à tua API
// (ex: GET /api/exposicoes/destaques)
//
// As datas são calculadas a partir de HOJE (addDias), para o exemplo mostrar
// sempre "em breve", "a decorrer" e "terminadas" — com dados reais usa
// "inicio" e "fim" em formato ISO ("2027-03-14").
//
// fotos  -> lista de imagens (a 1.ª é usada como capa se não houver "capa")
// video  -> opcional { src, poster, titulo }. Para YouTube/Vimeo, troca o
//           <video> por um <iframe> no ExposicaoModal (ver comentário lá).

const foto = (seed, n) => `https://picsum.photos/seed/exp${seed}-${n}/900/650`;
const fotos = (seed, qtd) => Array.from({ length: qtd }, (_, i) => foto(seed, i + 1));

// vídeo de exemplo livre de direitos (MDN) — substitui pelo vídeo real
const VIDEO_EXEMPLO =
  "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4";

function addDias(n) {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() + n);
  return d.toISOString();
}

export const mockExposicoes = [
  {
    id: 1,
    titulo: "Raízes e Futuros",
    galeria: { id: 1, nome: "Galeria Kianda", to: "/galeria/1" },
    local: "Sala Principal",
    cidade: "Luanda",
    inicio: addDias(9),
    fim: addDias(30),
    descricao:
      "Vinte artistas angolanos reflectem sobre memória, território e o futuro das novas gerações, em pintura, escultura e fotografia.",
    artistas: ["Osvaldo Vieira", "Inês Cardoso", "Rui Sousa", "Léa Fonseca"],
    capa: foto(1, 1),
    fotos: fotos(1, 5),
    video: null,
  },
  {
    id: 2,
    titulo: "Luanda em Cor",
    galeria: { id: 2, nome: "Espaço Mira", to: "/galeria/2" },
    local: "Piso 1",
    cidade: "Luanda",
    inicio: addDias(-5),
    fim: addDias(12),
    descricao:
      "Uma celebração da cidade através da cor: mercados, músicas e ruas pelo olhar de jovens pintores e ilustradores.",
    artistas: ["Kiese Bento", "Marta Lopes", "David Mendes"],
    capa: foto(2, 1),
    fotos: fotos(2, 6),
    video: { src: VIDEO_EXEMPLO, poster: foto(2, 1), titulo: "Visita à exposição" },
  },
  {
    id: 3,
    titulo: "Noite Branca de Arte",
    galeria: { id: 1, nome: "Galeria Kianda", to: "/galeria/1" },
    local: "Jardim da Galeria",
    cidade: "Benguela",
    inicio: addDias(3),
    fim: addDias(4),
    descricao:
      "Uma noite inteira de arte ao vivo: pintura em direto, música e instalações. Entrada livre até ao fim da lotação.",
    artistas: ["Amara Duarte", "Nuno Alves"],
    capa: foto(3, 1),
    fotos: fotos(3, 4),
    video: { src: VIDEO_EXEMPLO, poster: foto(3, 1), titulo: "Teaser da noite" },
  },
  {
    id: 4,
    titulo: "Memória e Identidade",
    galeria: { id: 1, nome: "Galeria Kianda", to: "/galeria/1" },
    local: "Sala Principal",
    cidade: "Luanda",
    inicio: addDias(-45),
    fim: addDias(-20),
    descricao:
      "Retratos, arquivos e objectos do quotidiano que contam quem somos. Mais de 1 200 visitantes em quatro semanas.",
    artistas: ["Osvaldo Vieira", "Ana Ribeiro"],
    capa: foto(4, 1),
    fotos: fotos(4, 8),
    video: { src: VIDEO_EXEMPLO, poster: foto(4, 1), titulo: "Resumo da exposição" },
  },
  {
    id: 5,
    titulo: "Fragmentos do Real",
    galeria: { id: 2, nome: "Espaço Mira", to: "/galeria/2" },
    local: "Sala 2",
    cidade: "Lisboa",
    inicio: addDias(-90),
    fim: addDias(-60),
    descricao:
      "Colagem, fotografia e arte digital sobre como a realidade se fragmenta nos ecrãs. Em colaboração com artistas da diáspora.",
    artistas: ["Tomás Neto", "Ana Ribeiro", "Marta Lopes"],
    capa: foto(5, 1),
    fotos: fotos(5, 6),
    video: null,
  },
  {
    id: 6,
    titulo: "Vozes do Atlântico",
    galeria: { id: 2, nome: "Espaço Mira", to: "/galeria/2" },
    local: "Centro Cultural",
    cidade: "Maputo",
    inicio: addDias(32),
    fim: addDias(60),
    descricao:
      "Artistas de Angola, Moçambique e Cabo Verde em diálogo sobre o oceano que nos liga.",
    artistas: ["Léa Fonseca", "Rui Sousa"],
    capa: foto(6, 1),
    fotos: fotos(6, 4),
    video: null,
  },
];

const DIA = 24 * 60 * 60 * 1000;

// estado calculado pela data: "breve" | "decorrer" | "terminada"
export function obterEstado(exp, agora = new Date()) {
  const inicio = new Date(exp.inicio);
  const fim = new Date(exp.fim);
  fim.setHours(23, 59, 59, 999);

  if (agora < inicio) {
    const dias = Math.ceil((inicio - agora) / DIA);
    const rotulo = dias <= 1 ? "Começa amanhã" : `Faltam ${dias} dias`;
    return { chave: "breve", rotulo, proxima: true };
  }
  if (agora <= fim) return { chave: "decorrer", rotulo: "A decorrer", proxima: true };
  return { chave: "terminada", rotulo: "Terminada", proxima: false };
}

const mes = new Intl.DateTimeFormat("pt-PT", { month: "short" });

// "14 – 28 mar 2027"  ou  "28 fev – 5 mar 2027"
export function formatarPeriodo(inicio, fim) {
  const a = new Date(inicio);
  const b = new Date(fim);
  const mA = mes.format(a).replace(".", "");
  const mB = mes.format(b).replace(".", "");
  const ano = b.getFullYear();
  if (a.toDateString() === b.toDateString()) return `${a.getDate()} ${mA} ${ano}`;
  if (a.getMonth() === b.getMonth() && a.getFullYear() === b.getFullYear()) {
    return `${a.getDate()} – ${b.getDate()} ${mB} ${ano}`;
  }
  return `${a.getDate()} ${mA} – ${b.getDate()} ${mB} ${ano}`;
}

// "A decorrer" e "em breve" primeiro (mais próximas antes), depois as terminadas
// (mais recentes antes)
export function listarExposicoes(filtro = "todas", agora = new Date()) {
  const com = mockExposicoes.map((e) => ({ ...e, estado: obterEstado(e, agora) }));
  const proximas = com
    .filter((e) => e.estado.proxima)
    .sort((a, b) => new Date(a.inicio) - new Date(b.inicio));
  const passadas = com
    .filter((e) => !e.estado.proxima)
    .sort((a, b) => new Date(b.fim) - new Date(a.fim));

  if (filtro === "proximas") return proximas;
  if (filtro === "passadas") return passadas;
  return [...proximas, ...passadas];
}