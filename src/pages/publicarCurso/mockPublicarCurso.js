// Dados de exemplo — troca por chamadas à tua API.
// (ex: GET /api/me/perfis  e  POST /api/cursos)

export const LIMITE_CAPA_MB = 5;
export const MAX_APRENDERAS = 6;
export const UNIDADES_DURACAO = ["horas", "dias", "semanas", "meses"];

// Perfis com que o utilizador pode publicar um curso: o dele (artista)
// e as galerias que ele gere.
// TODO (API): vir do utilizador autenticado.
export const PERFIS_DO_UTILIZADOR = [
  { id: "a4", tipo: "artista", nome: "Rui Sousa", to: "/artista/4" },
  { id: "g1", tipo: "galeria", nome: "Galeria Kianda", to: "/galeria/1" },
];

// TODO (API): POST /api/cursos (multipart/form-data, com a imagem de capa).
// O curso entra "em revisão" e só aparece na página Cursos depois de aprovado.
export function publicarCurso(dados) {
  return new Promise((resolve) => {
    setTimeout(() => resolve({ id: Date.now(), titulo: dados.titulo, estado: "em_revisao" }), 900);
  });
}