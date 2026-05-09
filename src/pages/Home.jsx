import { useEffect, useState } from "react";
import ProdutoCard from "../components/ProdutoCard";
import "./Home.css";

function Home() {
  const [produtos, setProdutos] = useState([]);
  const [carregando, setCarregando] = useState(true);

  const [nome, setNome] = useState("");
  const [preco, setPreco] = useState("");
  const [descricao, setDescricao] = useState("");
  const [imagem, setImagem] = useState("");

  useEffect(() => {
    setTimeout(() => {
      setProdutos([
        {
          nome: "Notebook Gamer",
          preco: "4500",
          descricao: "Notebook potente para jogos.",
          imagem:
            "https://images.unsplash.com/photo-1517336714739-489689fd1ca8",
        },
        {
          nome: "Headset RGB",
          preco: "350",
          descricao: "Headset com som imersivo.",
          imagem:
            "https://images.unsplash.com/photo-1505740420928-5e560c06d30e",
        },
      ]);

      setCarregando(false);
    }, 2000);
  }, []);

  function adicionarProduto(e) {
    e.preventDefault();

    if (!nome || !preco || !descricao) {
      alert("Preencha os campos obrigatórios");
      return;
    }

    const novoProduto = {
      nome,
      preco,
      descricao,
      imagem:
        imagem ||
        "https://via.placeholder.com/250x180.png?text=Produto",
    };

    setProdutos([...produtos, novoProduto]);

    setNome("");
    setPreco("");
    setDescricao("");
    setImagem("");
  }

  return (
    <div className="container">
      <h1>Catálogo de Produtos</h1>

      <form onSubmit={adicionarProduto} className="formulario">
        <input
          type="text"
          placeholder="Nome do produto"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
        />

        <input
          type="number"
          placeholder="Preço"
          value={preco}
          onChange={(e) => setPreco(e.target.value)}
        />

        <textarea
          placeholder="Descrição"
          value={descricao}
          onChange={(e) => setDescricao(e.target.value)}
        ></textarea>

        <input
          type="text"
          placeholder="URL da imagem"
          value={imagem}
          onChange={(e) => setImagem(e.target.value)}
        />

        <button type="submit">Adicionar Produto</button>
      </form>

      {carregando ? (
        <p className="loading">Carregando produtos...</p>
      ) : (
        <div className="grid">
          {produtos.map((produto, index) => (
            <ProdutoCard
              key={index}
              nome={produto.nome}
              preco={produto.preco}
              descricao={produto.descricao}
              imagem={produto.imagem}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default Home;