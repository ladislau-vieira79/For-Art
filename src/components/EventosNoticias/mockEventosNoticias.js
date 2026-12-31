// Dados de exemplo — troca por um fetch à tua API
// (ex: GET /api/eventos  e  GET /api/noticias)
//
// As datas são calculadas a partir de HOJE (addDias), para o exemplo mostrar
// sempre "em breve", "a decorrer" e "terminadas" — com dados reais usa
// "inicio" e "fim" em formato ISO ("2027-03-14").
//
// tipo      -> chave de TIPOS_EVENTO (exposição, workshop, vernissage...)
// organizador -> quem publicou: artista OU galeria { tipo, nome, to }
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

export const TIPOS_EVENTO = {
  exposicao: "Exposição",
  vernissage: "Vernissage",
  workshop: "Workshop",
  feira: "Feira de arte",
  palestra: "Palestra",
  performance: "Performance",
};

const G1 = { tipo: "galeria", nome: "Galeria Kianda", to: "/galeria/1" };
const G2 = { tipo: "galeria", nome: "Espaço Mira", to: "/galeria/2" };

export const mockEventos = [
  {
    id: 1,
    tipo: "exposicao",
    titulo: "Raízes e Futuros",
    organizador: G1,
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
    tipo: "exposicao",
    titulo: "Luanda em Cor",
    organizador: G2,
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
    tipo: "vernissage",
    titulo: "Noite Branca de Arte",
    organizador: G1,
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
    tipo: "exposicao",
    titulo: "Memória e Identidade",
    organizador: G1,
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
    tipo: "exposicao",
    titulo: "Fragmentos do Real",
    organizador: G2,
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
    tipo: "exposicao",
    titulo: "Vozes do Atlântico",
    organizador: G2,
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
  {
    id: 7,
    tipo: "workshop",
    titulo: "Introdução à pintura a óleo",
    organizador: { tipo: "artista", nome: "Rui Sousa", to: "/artista/6" },
    local: "Atelier do artista",
    cidade: "Benguela",
    inicio: addDias(6),
    fim: addDias(6),
    descricao:
      "Workshop prático de um dia para iniciantes: preparação de tela, mistura de cores e primeiras camadas. Material incluído, vagas limitadas.",
    artistas: ["Rui Sousa"],
    capa: foto(7, 1),
    fotos: fotos(7, 3),
    video: null,
  },
  {
    id: 8,
    tipo: "performance",
    titulo: "Pintura ao vivo: Luanda de Noite",
    organizador: { tipo: "artista", nome: "Osvaldo Vieira", to: "/artista/1" },
    local: "Largo da Independência",
    cidade: "Luanda",
    inicio: addDias(14),
    fim: addDias(14),
    descricao:
      "Uma tela de três metros pintada em directo, ao som de música ao vivo. Aberto ao público, entrada livre.",
    artistas: ["Osvaldo Vieira"],
    capa: foto(8, 1),
    fotos: fotos(8, 4),
    video: { src: VIDEO_EXEMPLO, poster: foto(8, 1), titulo: "Ensaio da performance" },
  },
  {
    id: 9,
    tipo: "palestra",
    titulo: "Como começar a colecionar arte",
    organizador: G2,
    local: "Auditório",
    cidade: "Lisboa",
    inicio: addDias(-12),
    fim: addDias(-12),
    descricao:
      "Conversa aberta com colecionadores e artistas sobre como escolher, avaliar e cuidar das primeiras obras.",
    artistas: ["Ana Ribeiro", "Tomás Neto"],
    capa: foto(9, 1),
    fotos: fotos(9, 3),
    video: null,
  },
];

export const FILTROS_EVENTO = ["todos", "proximos", "exposicao", "workshop", "palestra", "outros", "passados"];

const DIA = 24 * 60 * 60 * 1000;

// estado calculado pela data: "breve" | "decorrer" | "terminada"
export function obterEstado(evento, agora = new Date()) {
  const inicio = new Date(evento.inicio);
  const fim = new Date(evento.fim);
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

// "A decorrer" e "em breve" primeiro (mais próximos antes), depois os
// terminados (mais recentes antes). Filtros: ver FILTROS_EVENTO.
export function listarEventos(filtro = "todos", agora = new Date()) {
  const com = mockEventos.map((e) => ({ ...e, estado: obterEstado(e, agora) }));
  const proximos = com
    .filter((e) => e.estado.proxima)
    .sort((a, b) => new Date(a.inicio) - new Date(b.inicio));
  const passados = com
    .filter((e) => !e.estado.proxima)
    .sort((a, b) => new Date(b.fim) - new Date(a.fim));

  if (filtro === "proximos") return proximos;
  if (filtro === "passados") return passados;
  const todos = [...proximos, ...passados];
  if (["exposicao", "workshop", "palestra"].includes(filtro)) {
    return todos.filter((e) => e.tipo === filtro);
  }
  if (filtro === "outros") {
    return todos.filter((e) => !["exposicao", "workshop", "palestra"].includes(e.tipo));
  }
  return todos;
}

// ====================== NOTÍCIAS ======================
// categoria -> "Anúncio" | "Entrevista" | "Prémio" | "Bastidores" | "Opinião"
// autor     -> artista OU galeria { tipo, nome, to }
// corpo     -> lista de parágrafos
// TODO (API): GET /api/noticias

const capaNoticia = (n) => `https://picsum.photos/seed/noticia${n}/900/560`;
// Só o administrador da plataforma publica notícias, por isso o autor é sempre a For Art.
const FORART = { tipo: "plataforma", nome: "For Art", to: null };

export const mockNoticias = [
  {
    id: 1,
    categoria: "Anúncio",
    titulo: "Candidaturas abertas para jovens artistas",
    resumo: "Até ao fim do mês, artistas angolanos até aos 30 anos podem candidatar-se a uma exposição colectiva em Luanda.",
    corpo: [
      "A For Art e a Galeria Kianda abriram candidaturas para uma exposição colectiva, dedicada a artistas angolanos com até 30 anos. Serão seleccionados dez nomes.",
      "Podem candidatar-se artistas de pintura, escultura, fotografia, ilustração e arte digital. Cada candidatura deve incluir três obras e uma breve nota de intenção.",
      "Os seleccionados terão as obras expostas durante quatro semanas e acesso a uma noite de venda com colecionadores convidados.",
    ],
    capa: capaNoticia(1),
    autor: FORART,
    publicadaEm: addDias(-1),
    leituraMin: 2,
  },
  {
    id: 2,
    categoria: "Entrevista",
    titulo: "Osvaldo Vieira: \"Pintar é a minha forma de guardar Luanda\"",
    resumo: "Conversámos com o pintor sobre memória, processo criativo e a exposição individual que prepara para o próximo ano.",
    corpo: [
      "Osvaldo Vieira trabalha há mais de dez anos com óleo sobre tela. Diz que começou a pintar para não esquecer os lugares da infância.",
      "\"Cada quadro é um arquivo. Se a cidade muda, a pintura continua a lembrar como era\", conta, no atelier cheio de telas por terminar.",
      "O artista prepara agora uma exposição individual e promete mostrar, pela primeira vez, uma série de pequenos formatos feitos em viagem.",
    ],
    capa: capaNoticia(2),
    autor: FORART,
    publicadaEm: addDias(-3),
    leituraMin: 4,
  },
  {
    id: 3,
    categoria: "Bastidores",
    titulo: "Bastidores de \"Luanda em Cor\": quatro dias de montagem",
    resumo: "Do transporte das telas à iluminação: os bastidores da montagem da exposição, contados pela equipa.",
    corpo: [
      "A montagem começou numa segunda-feira, com as primeiras telas a chegar de camioneta. A equipa teve de reorganizar a sala duas vezes até encontrar o percurso certo.",
      "A iluminação foi o maior desafio: cada obra pedia uma temperatura de luz diferente. No fim, optámos por focos reguláveis em todas as paredes.",
      "Obrigado a todos os artistas e voluntários que nos ajudaram a abrir portas a tempo.",
    ],
    capa: capaNoticia(3),
    autor: FORART,
    publicadaEm: addDias(-6),
    leituraMin: 3,
  },
  {
    id: 4,
    categoria: "Prémio",
    titulo: "Amara Duarte vence prémio de fotografia emergente",
    resumo: "A série \"Silêncio Violeta\" foi distinguida por um júri internacional na categoria de novos talentos.",
    corpo: [
      "A fotógrafa Amara Duarte recebeu o prémio de fotografia emergente com a série \"Silêncio Violeta\", feita ao longo de dois anos em Maputo.",
      "O júri destacou a coerência visual e a sensibilidade do olhar. O prémio inclui uma residência artística de três meses.",
      "Amara agradece a quem acompanhou o projecto desde o início e diz que vai partilhar o processo aqui, na For Art.",
    ],
    capa: capaNoticia(4),
    autor: FORART,
    publicadaEm: addDias(-9),
    leituraMin: 2,
  },
  {
    id: 5,
    categoria: "Opinião",
    titulo: "Arte digital nas galerias: o que falta fazer",
    resumo: "Uma reflexão sobre como apresentar, proteger e valorizar obras que não existem em papel nem em tela.",
    corpo: [
      "A arte digital já não é uma curiosidade. Há artistas a viver dela, públicos a segui-la e colecionadores a procurá-la.",
      "Mas as galerias ainda tratam muitas vezes estas obras como extras. Falta pensar em formatos de exibição, em certificação e em como contar a história do processo.",
      "Proponho três passos simples: ecrãs dedicados, fichas técnicas completas e conversas com os artistas em cada abertura.",
    ],
    capa: capaNoticia(5),
    autor: FORART,
    publicadaEm: addDias(-14),
    leituraMin: 5,
  },
  {
    id: 6,
    categoria: "Novidade",
    titulo: "A For Art ganha uma página de Materiais",
    resumo: "Lojas de materiais para artistas já podem registar-se na plataforma e publicar os seus artigos.",
    corpo: [
      "Passa a existir uma secção dedicada a materiais de arte: tintas, telas, pincéis, papel, barro e equipamento digital.",
      "Qualquer loja pode registar-se, publicar os seus artigos e ser contactada directamente pelos artistas.",
    ],
    capa: capaNoticia(6),
    autor: FORART,
    publicadaEm: addDias(-17),
    leituraMin: 2,
  },
  {
    id: 7,
    categoria: "Anúncio",
    titulo: "Eventos já podem ser publicados por artistas e galerias",
    resumo: "Workshops, exposições, palestras e performances: publica o teu evento e chega a toda a comunidade.",
    corpo: [
      "Artistas e galerias podem agora anunciar os seus eventos na plataforma.",
      "Cada evento tem a sua página, com fotos, vídeo, local e a opção de os visitantes pedirem um lembrete.",
    ],
    capa: capaNoticia(7),
    autor: FORART,
    publicadaEm: addDias(-21),
    leituraMin: 2,
  },
  {
    id: 8,
    categoria: "Dica",
    titulo: "5 dicas para fotografar a tua obra para a plataforma",
    resumo: "Luz natural, fundo neutro e mais três truques simples para que a tua obra se veja como ao vivo.",
    corpo: [
      "Fotografa sempre com luz natural, perto de uma janela, e evita o flash.",
      "Usa um fundo neutro, mantém o telemóvel paralelo à obra e inclui uma foto de detalhe.",
    ],
    capa: capaNoticia(8),
    autor: FORART,
    publicadaEm: addDias(-28),
    leituraMin: 3,
  },
];

export function listarNoticias() {
  return [...mockNoticias].sort((a, b) => new Date(b.publicadaEm) - new Date(a.publicadaEm));
}

const rtf = new Intl.RelativeTimeFormat("pt-PT", { numeric: "auto" });

// "ontem", "há 3 dias", "há 2 semanas"
export function formatarHaQuanto(iso, agora = new Date()) {
  const dias = Math.round((new Date(iso) - agora) / DIA);
  if (Math.abs(dias) < 7) return rtf.format(dias, "day");
  if (Math.abs(dias) < 30) return rtf.format(Math.round(dias / 7), "week");
  return rtf.format(Math.round(dias / 30), "month");
}

// ===== O que aparece no Feed =====
// O Feed mostra uma seleção da MESMA fonte que a página "Eventos e Notícias":
// os próximos eventos (ou a decorrer) e as notícias mais recentes.
// TODO (API): GET /api/eventos?destaque=1&limite=6  |  GET /api/noticias?limite=5
export function destaquesEventos(limite = 6) {
  const proximos = listarEventos("proximos");
  return (proximos.length ? proximos : listarEventos("todos")).slice(0, limite);
}
export function destaquesNoticias(limite = 5) {
  return listarNoticias().slice(0, limite);
}