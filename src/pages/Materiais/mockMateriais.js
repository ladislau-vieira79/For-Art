// Dados de exemplo — troca por um fetch à tua API
// TODO (API): GET /api/lojas   |   GET /api/produtos?categoria=&loja=&q=&ordenar=
import { formatarKz } from "../../utils/formatar";

export const CATEGORIAS_MATERIAIS = [
  "Tintas", "Telas e suportes", "Pincéis", "Papel", "Escultura", "Ilustração", "Arte digital",
];

// TODO (API): quem é a loja autenticada vem da sessão. Aqui, a loja 1 é a "tua".
// Põe `null` para ver todas as lojas como visitante.
export const ID_LOJA_LOGADA = 1;

export const LIMITE_DESCRICAO_LOJA = 300;
export const LIMITE_DESCRICAO_PRODUTO = 400;
export const LIMITE_FOTO_MB = 3;

// Os contactos abaixo são FICTÍCIOS (exemplo).
export const mockLojas = [
  { id: 1, nome: "Casa das Cores", cidade: "Luanda", pais: "Angola", categorias: ["Tintas", "Pincéis"], verificada: true, desde: 2023, whatsapp: "244900000001", email: "ola@casadascores.example", logo: null,
    descricao: "Tintas e pincéis para pintores de todos os níveis. Atendemos artistas e escolas de arte em Luanda e enviamos para todo o país." },
  { id: 2, nome: "Atelier Express", cidade: "Benguela", pais: "Angola", categorias: ["Telas e suportes", "Papel"], verificada: true, desde: 2024, whatsapp: "244900000002", email: "geral@atelierexpress.example", logo: null,
    descricao: "Telas, cavaletes e papéis de qualidade para quem pinta e desenha. Preparamos formatos à medida." },
  { id: 3, nome: "Barro & Forma", cidade: "Lisboa", pais: "Portugal", categorias: ["Escultura"], verificada: false, desde: 2025, whatsapp: "351900000003", email: "barro@barroeforma.example", logo: null,
    descricao: "Argilas, ferramentas e materiais para escultura e cerâmica." },
  { id: 4, nome: "PixelPen Store", cidade: "Maputo", pais: "Moçambique", categorias: ["Arte digital", "Ilustração"], verificada: true, desde: 2024, whatsapp: "258900000004", email: "loja@pixelpen.example", logo: null,
    descricao: "Mesas digitalizadoras, canetas e materiais de ilustração para artistas digitais." },
];

const P = [
  [1, "Tintas a óleo — conjunto 12 cores", 1, "Tintas", 38500],
  [2, "Tela de algodão 50×70 cm", 2, "Telas e suportes", 9800],
  [3, "Pincéis de pelo sintético (kit 8)", 1, "Pincéis", 12500],
  [4, "Acrílico profissional 500 ml", 1, "Tintas", 6200],
  [5, "Bloco de aguarela 300 g/m²", 2, "Papel", 11900],
  [6, "Argila escultórica 5 kg", 3, "Escultura", 14500],
  [7, "Mesa digitalizadora 10\"", 4, "Arte digital", 85000],
  [8, "Marcadores de ilustração (24)", 4, "Ilustração", 27000],
  [9, "Cavalete de estúdio em madeira", 2, "Telas e suportes", 46000],
  [10, "Nanquim preto 100 ml", 4, "Ilustração", null],
];

const DESCRICOES = [
  "Conjunto de 12 tubos de 20 ml com boa cobertura e secagem uniforme. Ideal para iniciantes e estudantes.",
  "Tela de algodão pré-esticada e preparada com gesso acrílico. Pronta a pintar.",
  "Kit de 8 pincéis de pelo sintético em vários formatos, redondos e chatos.",
  "Tinta acrílica profissional de alta pigmentação, resistente à luz.",
  "Bloco de 20 folhas de aguarela, grão fino, 300 g/m².",
  "Argila escultórica de cozedura a baixa temperatura. Embalagem de 5 kg.",
  "Mesa digitalizadora de 10 polegadas com caneta sem bateria e 8192 níveis de pressão.",
  "Conjunto de 24 marcadores de dupla ponta para ilustração e lettering.",
  "Cavalete de estúdio em madeira maciça, regulável e dobrável.",
  "Nanquim preto intenso, à prova de água depois de seco. Frasco de 100 ml.",
];

export const mockProdutos = P.map(([id, nome, lojaId, categoria, preco], i) => ({
  id, nome, lojaId, categoria, preco,
  descricao: DESCRICOES[i],
  disponivel: id !== 5,
  imagem: `https://picsum.photos/seed/material${i}/500/500`,
}));

export const textoPreco = (preco) => (preco ? formatarKz(preco) : "Sob consulta");
export const lojaPorId = (id) => mockLojas.find((l) => l.id === Number(id));
export const obterLoja = lojaPorId;
export const obterProduto = (id) => mockProdutos.find((p) => p.id === Number(id));
export const produtosDaLoja = (lojaId) => mockProdutos.filter((p) => p.lojaId === Number(lojaId));
export const contarProdutos = (lojaId) => produtosDaLoja(lojaId).length;

// TODO (API): POST /api/lojas  (multipart, com o logótipo)
export function registarLoja(dados) {
  return Promise.resolve({ id: Date.now(), ...dados });
}

// Link do WhatsApp com mensagem já escrita
export function linkWhatsApp(numero, mensagem) {
  return `https://wa.me/${numero}?text=${encodeURIComponent(mensagem)}`;
}

export function iniciais(nome = "") {
  return nome.trim().split(" ").filter(Boolean).slice(0, 2).map((p) => p[0].toUpperCase()).join("");
}