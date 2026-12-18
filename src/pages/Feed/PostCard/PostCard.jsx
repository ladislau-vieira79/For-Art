import { useState } from "react";
import { Link } from "react-router-dom";
import {
  FaHeart,
  FaRegHeart,
  FaRegComment,
  FaRegPaperPlane,
  FaEllipsisH,
} from "react-icons/fa";
import ComentariosModal from "../../../components/Comentarios/comentariosModal";
import PartilharModal from "../../../components/Partilhar/partilharModal";
import style from "./PostCard.module.css";

function getIniciais(nome = "") {
  return nome.trim().split(" ").filter(Boolean).slice(0, 2).map((p) => p[0].toUpperCase()).join("");
}

function PostCard({ post }) {
  const [curtido, setCurtido] = useState(post.curtidoInicial);
  const [likes, setLikes] = useState(post.likes);
  const [partilhas, setPartilhas] = useState(post.partilhas ?? 0);
  const [partilharAberto, setPartilharAberto] = useState(false);
  const [comentariosAberto, setComentariosAberto] = useState(false);
  const [totalComentarios, setTotalComentarios] = useState(post.comentarios);

  function alternarCurtir() {
    setCurtido((c) => {
      setLikes((n) => (c ? n - 1 : n + 1));
      return !c;
    });
  }

  return (
    <article className={style.post}>
      <header className={style.cabecalho}>
        <Link
          to={`/artista/${post.artistaId}`}
          className={style.avatar}
          aria-label={`Ver perfil de ${post.autor}`}
          tabIndex={-1}
        >
          {post.avatar ? (
            <img src={post.avatar} alt="" />
          ) : (
            <span>{getIniciais(post.autor)}</span>
          )}
        </Link>
        <div className={style.autorInfo}>
          <Link to={`/artista/${post.artistaId}`} className={style.autorNome}>
            {post.autor}
          </Link>
          <span className={style.tempo}>{post.tempo}</span>
        </div>
        <button className={style.opcoes} aria-label="Mais opções">
          <FaEllipsisH />
        </button>
      </header>

      <Link
        to={`/obra/${post.obraId}`}
        className={style.imagemWrapper}
        aria-label={`Ver a obra ${post.obra}`}
      >
        <img src={post.imagem} alt={post.legenda} loading="lazy" />
        <span className={style.verObra}>Ver obra</span>
      </Link>

      <div className={style.acoes}>
        <button
          className={curtido ? `${style.acaoBtn} ${style.curtido}` : style.acaoBtn}
          onClick={alternarCurtir}
          aria-label={curtido ? "Descurtir" : "Curtir"}
        >
          {curtido ? <FaHeart /> : <FaRegHeart />}
          <span className={style.contagem}>{likes.toLocaleString("pt-PT")}</span>
        </button>

        <button
          className={style.acaoBtn}
          onClick={() => setComentariosAberto(true)}
          aria-label={`Ver comentários (${totalComentarios})`}
          aria-haspopup="dialog"
        >
          <FaRegComment />
          <span className={style.contagem}>{totalComentarios.toLocaleString("pt-PT")}</span>
        </button>

        <button
          className={style.acaoBtn}
          onClick={() => setPartilharAberto(true)}
          aria-label={`Partilhar (${partilhas})`}
          aria-haspopup="dialog"
        >
          <FaRegPaperPlane />
          <span className={style.contagem}>{partilhas.toLocaleString("pt-PT")}</span>
        </button>
      </div>

      <div className={style.conteudo}>
        <p className={style.campo}>
          <span className={style.campoLabel}>Obra:</span> {post.obra}
        </p>
        <p className={style.campo}>
          <span className={style.campoLabel}>Sinopse:</span> {post.legenda}
        </p>
      </div>

      {comentariosAberto && (
        <ComentariosModal
          post={post}
          total={totalComentarios}
          aoAlterarTotal={(d) => setTotalComentarios((n) => Math.max(0, n + d))}
          aoFechar={() => setComentariosAberto(false)}
        />
      )}

      {partilharAberto && (
        <PartilharModal
          post={post}
          aoPartilhar={() => setPartilhas((n) => n + 1)} // TODO (API): POST /api/posts/:id/partilhas
          aoFechar={() => setPartilharAberto(false)}
        />
      )}
    </article>
  );
}

export default PostCard;