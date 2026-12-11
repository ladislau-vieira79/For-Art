// Dados de exemplo — troca por um fetch à tua API
// (ex: GET /api/cursos?categoria=...&nivel=...&modalidade=...)
//
// instrutor.tipo -> "artista" | "galeria"  (define a etiqueta e o link)
// precoKz        -> 0 = grátis
// vagas          -> { total, ocupadas }
// inicio         -> data ISO (aqui calculada a partir de hoje, para os
//                   exemplos nunca ficarem "no passado")
// destaque       -> true = pode aparecer no Feed

export const CATEGORIAS_CURSOS = [
  "Pintura",
  "Escultura",
  "Fotografia",
  "Arte digital",
  "Ilustração",
  "Carreira e negócio",
];
export const NIVEIS = ["Iniciante", "Intermédio", "Avançado"];
export const MODALIDADES = ["Online", "Presencial", "Híbrido"];

const img = (seed) => `https://picsum.photos/seed/curso${seed}/800/500`;

function addDias(n) {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() + n);
  return d.toISOString();
}

const base = [
  {
    id: 1,
    titulo: "Aguarela para iniciantes",
    categoria: "Pintura",
    nivel: "Iniciante",
    modalidade: "Online",
    cidade: null,
    precoKz: 25000,
    duracao: "6 semanas",
    aulas: 12,
    horario: "Terças e quintas, 19h–20h30",
    inicio: addDias(10),
    vagas: { total: 20, ocupadas: 11 },
    instrutor: { tipo: "artista", nome: "Léa Fonseca", to: "/artista/5" },
    descricao:
      "Aprende do zero a controlar a água, o pigmento e o papel. Vais terminar o curso com três pinturas prontas para emoldurar.",
    aprenderas: [
      "Escolher pincéis, papel e tintas sem gastar a mais",
      "Técnicas de lavagem, degradê e molhado sobre molhado",
      "Compor uma paisagem simples do início ao fim",
    ],
    materiais: "Lista de materiais enviada após a inscrição.",
    imagem: img(1),
    destaque: true,
  },
  {
    id: 2,
    titulo: "Introdução à pintura a óleo",
    categoria: "Pintura",
    nivel: "Iniciante",
    modalidade: "Presencial",
    cidade: "Luanda",
    precoKz: 45000,
    duracao: "8 semanas",
    aulas: 8,
    horario: "Sábados, 10h–13h",
    inicio: addDias(16),
    vagas: { total: 12, ocupadas: 10 },
    instrutor: { tipo: "artista", nome: "Osvaldo Vieira", to: "/artista/1" },
    descricao:
      "Ateliê prático com um dos pintores a óleo mais seguidos da plataforma: preparação da tela, mistura de cores e camadas.",
    aprenderas: [
      "Preparar a tela e a paleta de cores",
      "Camadas, veladuras e tempos de secagem",
      "Pintar um retrato em tons terrosos",
    ],
    materiais: "Tintas e telas incluídas no preço.",
    imagem: img(2),
    destaque: true,
  },
  {
    id: 3,
    titulo: "Fotografia com o telemóvel",
    categoria: "Fotografia",
    nivel: "Iniciante",
    modalidade: "Online",
    cidade: null,
    precoKz: 0,
    duracao: "2 horas",
    aulas: 1,
    horario: "Workshop único, sábado às 16h",
    inicio: addDias(5),
    vagas: { total: 100, ocupadas: 64 },
    instrutor: { tipo: "galeria", nome: "Galeria Kianda", to: "/galeria/1" },
    descricao:
      "Workshop gratuito: luz, enquadramento e edição rápida para fotografar a tua própria arte ou o teu quotidiano.",
    aprenderas: [
      "Usar a luz natural a teu favor",
      "Enquadramento e regra dos terços",
      "Editar e preparar fotos para a tua página",
    ],
    materiais: "Só precisas do teu telemóvel.",
    imagem: img(3),
    destaque: true,
  },
  {
    id: 4,
    titulo: "Ilustração digital no tablet",
    categoria: "Ilustração",
    nivel: "Intermédio",
    modalidade: "Online",
    cidade: null,
    precoKz: 38000,
    duracao: "5 semanas",
    aulas: 10,
    horario: "Segundas e quartas, 20h–21h",
    inicio: addDias(21),
    vagas: { total: 25, ocupadas: 25 },
    instrutor: { tipo: "artista", nome: "David Mendes", to: "/artista/6" },
    descricao:
      "Do esboço à arte final: camadas, pincéis personalizados e um fluxo de trabalho profissional para ilustrar no tablet.",
    aprenderas: [
      "Configurar pincéis e camadas para ilustração",
      "Cor, luz e sombra no digital",
      "Exportar para impressão e para redes sociais",
    ],
    materiais: "Precisas de um tablet com caneta.",
    imagem: img(4),
    destaque: false,
  },
  {
    id: 5,
    titulo: "Escultura em barro",
    categoria: "Escultura",
    nivel: "Iniciante",
    modalidade: "Presencial",
    cidade: "Benguela",
    precoKz: 32000,
    duracao: "4 semanas",
    aulas: 8,
    horario: "Sábados e domingos, 9h–12h",
    inicio: addDias(12),
    vagas: { total: 10, ocupadas: 7 },
    instrutor: { tipo: "galeria", nome: "Espaço Mira", to: "/galeria/2" },
    descricao:
      "Aprende a modelar, secar e cozer peças em barro. No fim, levas para casa a tua primeira escultura.",
    aprenderas: [
      "Preparar e trabalhar o barro",
      "Modelar volumes e texturas",
      "Secagem, cozedura e acabamento",
    ],
    materiais: "Barro e ferramentas incluídos.",
    imagem: img(5),
    destaque: true,
  },
  {
    id: 6,
    titulo: "Como vender a tua arte online",
    categoria: "Carreira e negócio",
    nivel: "Iniciante",
    modalidade: "Online",
    cidade: null,
    precoKz: 15000,
    duracao: "3 semanas",
    aulas: 6,
    horario: "Quartas, 19h–20h30",
    inicio: addDias(8),
    vagas: { total: 40, ocupadas: 22 },
    instrutor: { tipo: "galeria", nome: "Galeria Kianda", to: "/galeria/1" },
    descricao:
      "Preços, fotografia das obras, apresentação do teu perfil e como falar com compradores e galerias. Feito por quem vende arte todos os dias.",
    aprenderas: [
      "Calcular o preço justo da tua obra",
      "Fotografar e descrever as obras para vender",
      "Responder a compradores e propostas de galerias",
    ],
    materiais: "Modelos de preços e de mensagens incluídos.",
    imagem: img(6),
    destaque: true,
  },
  {
    id: 7,
    titulo: "Pintura acrílica: cor e textura",
    categoria: "Pintura",
    nivel: "Intermédio",
    modalidade: "Híbrido",
    cidade: "Luanda",
    precoKz: 40000,
    duracao: "6 semanas",
    aulas: 12,
    horario: "Quintas, 18h–20h",
    inicio: addDias(18),
    vagas: { total: 15, ocupadas: 12 },
    instrutor: { tipo: "artista", nome: "Kiese Bento", to: "/artista/8" },
    descricao:
      "Texturas com espátula, mistura de cores e composição. Aulas presenciais em Luanda, com acompanhamento online entre sessões.",
    aprenderas: [
      "Trabalhar texturas com espátula e gel",
      "Paletas de cor harmoniosas",
      "Finalizar e proteger uma tela acrílica",
    ],
    materiais: "Tintas incluídas; telas à parte.",
    imagem: img(7),
    destaque: false,
  },
  {
    id: 8,
    titulo: "Caligrafia e nanquim",
    categoria: "Ilustração",
    nivel: "Iniciante",
    modalidade: "Presencial",
    cidade: "Lisboa",
    precoKz: 28000,
    duracao: "4 semanas",
    aulas: 8,
    horario: "Sábados, 15h–17h",
    inicio: addDias(25),
    vagas: { total: 14, ocupadas: 5 },
    instrutor: { tipo: "artista", nome: "Marta Lopes", to: "/artista/7" },
    descricao:
      "Traço, ritmo e controlo da tinta: do alfabeto base à composição de pequenas ilustrações em nanquim.",
    aprenderas: [
      "Postura, pegada e controlo do traço",
      "Alfabeto base e variações",
      "Compor um cartaz ilustrado",
    ],
    materiais: "Material de iniciação incluído.",
    imagem: img(8),
    destaque: false,
  },
  {
    id: 9,
    titulo: "Edição de fotografia para artistas",
    categoria: "Arte digital",
    nivel: "Avançado",
    modalidade: "Online",
    cidade: null,
    precoKz: 35000,
    duracao: "4 semanas",
    aulas: 8,
    horario: "Segundas, 20h–22h",
    inicio: addDias(14),
    vagas: { total: 20, ocupadas: 17 },
    instrutor: { tipo: "artista", nome: "Tomás Neto", to: "/artista/2" },
    descricao:
      "Fluxo profissional de edição: cor, retoque e preparação de ficheiros para impressão de alta qualidade.",
    aprenderas: [
      "Calibração de cor e perfis de impressão",
      "Retoque avançado sem perder detalhe",
      "Preparar edições limitadas para venda",
    ],
    materiais: "Precisas de computador com software de edição.",
    imagem: img(9),
    destaque: false,
  },
];

// vagas restantes e estado calculados aqui, para os componentes só mostrarem
export const mockCursos = base.map((c) => {
  const restantes = c.vagas.total - c.vagas.ocupadas;
  return {
    ...c,
    vagasRestantes: restantes,
    esgotado: restantes <= 0,
    ultimasVagas: restantes > 0 && restantes <= 3,
  };
});

export function obterCurso(id) {
  return mockCursos.find((c) => c.id === Number(id)) ?? null;
}

// cursos que aparecem no Feed (TODO API: escolhidos pela curadoria)
export function cursosEmDestaque(qtd = 5) {
  return mockCursos.filter((c) => c.destaque && !c.esgotado).slice(0, qtd);
}

const mes = new Intl.DateTimeFormat("pt-PT", { day: "numeric", month: "short" });
export function formatarInicio(iso) {
  return mes.format(new Date(iso)).replace(".", "");
}

export function descricaoLocal(curso) {
  if (curso.modalidade === "Online") return "Online";
  if (curso.modalidade === "Híbrido") return `${curso.cidade} + online`;
  return curso.cidade;
}