import { Link } from 'react-router-dom';
import './Card.css';

type CardProps = {
  id: number;
  imagem: string;
  nome: string;
  descricao: string;
  precoPorKg: number;
};

export default function Card({
  id,
  imagem,
  nome,
  descricao,
  precoPorKg,
}: CardProps) {
  const preco = precoPorKg.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  });

  return (
    <Link to={`/detalheProduto/${id}`} className="prod_card_link">
      <article className="prod_card">
        <img className="prod_card_imagem" src={imagem} alt={nome} />
        <div className="prod_card_conteudo">
          <h2>{nome}</h2>
          <p className="prod_card_descricao">{descricao}</p>
          <p className="prod_card_preco">{preco}</p>
        </div>
      </article>
    </Link>
  );
}