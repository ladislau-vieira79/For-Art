// Quem é o dono do perfil que está aberto?
//
// TODO (API): estes valores vêm do utilizador autenticado (ex: GET /api/me ou
// o teu contexto de auth). Aqui são só para veres a vista "dono do perfil".
// O id 6 é o "Rui Sousa" (o utilizador do mockSessao da NavBar).
// Põe `null` para ver todos os perfis como visitante.
export const ID_ARTISTA_LOGADO = 6;
export const ID_GALERIA_LOGADA = null;
export const ID_COLECIONADOR_LOGADO = 1;

// Limite da biografia editável nos perfis
export const LIMITE_BIO = 300;
// Só o administrador da plataforma publica notícias.
// TODO (API): vem da sessão (ex: utilizador.papel === "admin").
export const EH_ADMIN = false;