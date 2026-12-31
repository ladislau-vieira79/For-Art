// Dados de exemplo dos perfis de colecionadores — troca por um fetch à tua API
// (ex: GET /api/colecionadores/:id)
//
// A colecção e os favoritos referenciam obras de mockObras (mesmos ids da
// página Explorar), e "a seguir" referencia artistas e galerias existentes,
// por isso todos os links levam a páginas reais da plataforma.

import { mockObras } from "../Explorar/mockObras";
import { mockArtistas } from "../Artistas/mockArtistas";
import { mockGalerias } from "../Galerias/Mockgalerias";

const COLECIONADORES = [
  { id: 1, nome: "Helena Baptista", cidade: "Luanda", pais: "Angola", membroDesde: 2024, foco: ["Pintura", "Arte digital"], colecao: [1, 8, 5, 2], favoritos: [6, 3, 10, 4], artistas: [1, 9, 5, 8], galerias: [1, 4], publica: true,
    bio: "Colecciono pintura angolana e arte digital desde 2019. Procuro obras com uma voz própria e gosto de acompanhar os artistas desde o início do percurso." },
  { id: 2, nome: "Miguel Tavares", cidade: "Lisboa", pais: "Portugal", membroDesde: 2025, foco: ["Fotografia"], colecao: [9, 3, 7], favoritos: [2, 6], artistas: [3, 10, 7], galerias: [2, 6], publica: true,
    bio: "Fotografia contemporânea e ilustração. Compro para viver com as obras, não para guardar." },
  { id: 3, nome: "Dália Mucavele", cidade: "Maputo", pais: "Moçambique", membroDesde: 2025, foco: ["Escultura"], colecao: [4], favoritos: [5, 8], artistas: [6, 2], galerias: [4], publica: false,
    bio: "Escultura e cerâmica africana contemporânea." },
];

function slug(nome) {
  return nome.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\s+/g, "");
}

function obraPorId(id) {
  return mockObras.find((o) => o.id === id);
}

function artistaPorNome(nome) {
  return mockArtistas.find((a) => a.nome === nome);
}

function paraCardObra(id, extra = {}) {
  const o = obraPorId(id);
  if (!o) return null;
  const artista = artistaPorNome(o.Nome_artista);
  return {
    id: o.id,
    titulo: o.Titulo_obra,
    imagem: o.imagem,
    categoria: o.Categoria_Artista,
    artistaNome: o.Nome_artista,
    artistaId: artista ? artista.id : null,
    ...extra,
  };
}

export function obterPerfilColecionador(id) {
  const base = COLECIONADORES.find((c) => c.id === Number(id));
  if (!base) return null; // a página mostra "colecionador não encontrado"

  const colecao = base.colecao
    .map((oid, i) => paraCardObra(oid, { adquiridaEm: String(2025 - (i % 3)) }))
    .filter(Boolean);
  const favoritos = base.favoritos.map((oid) => paraCardObra(oid)).filter(Boolean);
  const artistas = base.artistas
    .map((aid) => mockArtistas.find((a) => a.id === aid))
    .filter(Boolean)
    .map((a) => ({ id: a.id, nome: a.nome, tecnica: a.tecnica, foto: a.foto }));
  const galerias = base.galerias
    .map((gid) => mockGalerias.find((g) => g.id === gid))
    .filter(Boolean)
    .map((g) => ({ id: g.id, nome: g.nome, localizacao: g.localizacao, foto: g.foto }));

  return {
    id: base.id,
    nome: base.nome,
    utilizador: `@${slug(base.nome)}`,
    foto: null,
    capa: `https://picsum.photos/seed/capa-colecionador-${base.id}/1440/320`,
    localizacao: `${base.cidade}, ${base.pais}`,
    membroDesde: String(base.membroDesde),
    foco: base.foco,
    bio: base.bio,
    colecaoPublica: base.publica,
    colecao,
    favoritos,
    artistas,
    galerias,
  };
}