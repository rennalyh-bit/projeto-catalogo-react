import "./ProdutoCard.css";

function ProdutoCard({ nome, preco, descricao, imagem }) {
  return (
    <div className="card">
      <img src={imagem} alt={nome} />

      <h2>{nome}</h2>

      <p className="preco">R$ {preco}</p>

      <p>{descricao}</p>
    </div>
  );
}

export default ProdutoCard;