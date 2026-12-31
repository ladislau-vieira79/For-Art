import { Link } from "react-router-dom";
import { lojaPorId, textoPreco } from "../../pages/Materiais/mockMateriais";
import style from "./CardProduto.module.css";

// Cartão de um material. `mostrarLoja={false}` esconde o nome da loja
// (útil dentro da própria página da loja).
function CardProduto({ produto, mostrarLoja = true }) {
  const loja = lojaPorId(produto.lojaId);
  return (
    <Link to={`/produto/${produto.id}`} className={style.card}>
      <div className={style.img}>
        <img src={produto.imagem} alt={produto.nome} loading="lazy" />
        {!produto.disponivel && <span className={style.esgotado}>Esgotado</span>}
      </div>
      <div className={style.info}>
        {mostrarLoja && loja && <span className={style.loja}>{loja.nome}</span>}
        <span className={style.nome}>{produto.nome}</span>
        <span className={style.preco}>{textoPreco(produto.preco)}</span>
      </div>
    </Link>
  );
}

export default CardProduto;