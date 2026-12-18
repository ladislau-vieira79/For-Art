// Dados de exemplo — troca por chamadas à tua API.
// TODO (API): GET  /api/posts/:id/comentarios?pagina=1   (paginado)
// TODO (API): POST /api/posts/:id/comentarios  { texto, respostaA? }
// TODO (API): DELETE /api/comentarios/:id   |   POST /api/comentarios/:id/gosto

export const LIMITE_COMENTARIO = 500;

const AUTORES = [
  "Amara Duarte", "David Mendes", "Inês Cardoso", "Tomás Neto",
  "Helena Baptista", "Nuno Alves", "Sofia Lourenço", "Kiala Fernandes",
];

const TEXTOS = [
  "Que trabalho incrível! As cores têm uma energia diferente.",
  "A composição está muito forte. Parabéns pela obra!",
  "Adorei o detalhe da textura. Dá para sentir a camada de tinta.",
  "Quando é que vai estar disponível para venda?",
  "Isto lembra-me os teus trabalhos anteriores, mas num novo patamar.",
  "Tenho de ver isto ao vivo. Vai estar em alguma exposição?",
  "Simplesmente fantástico. 👏",
  "Qual foi a técnica usada aqui?",
];

// Gera uns comentários de exemplo, sempre os mesmos para o mesmo post.
// `tempo` já vem formatado; na API vem uma data e formatas no front.
export function obterComentarios(postId, total = 6) {
  const qtd = Math.min(total, AUTORES.length);
  const unidades = ["há 12 min", "há 40 min", "há 1 h", "há 3 h", "há 5 h", "ontem", "há 2 dias", "há 3 dias"];
  return Array.from({ length: qtd }, (_, i) => {
    const n = (postId * 3 + i) % AUTORES.length;
    return {
      id: `c-${postId}-${i}`,
      autor: AUTORES[n],
      foto: null,
      texto: TEXTOS[(postId + i * 2) % TEXTOS.length],
      tempo: unidades[i],
      gostos: (postId * 7 + i * 5) % 19,
      gostou: false,
      meu: false,
    };
  });
}