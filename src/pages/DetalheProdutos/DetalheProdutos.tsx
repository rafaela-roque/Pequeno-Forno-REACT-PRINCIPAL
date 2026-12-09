import { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import produtoService from '../../services/produtoService';
import { URL_API } from '../../services/api';
import type { Produto } from '../../types/Produto';
import './DetProduto.css';

export default function DetProduto() {
  const { id } = useParams();
  const produtoId = Number(id);
  const [produto, setProduto] = useState<Produto | null>(null);
  const [erro, setErro] = useState('');

  useEffect(() => {
    if (!Number.isInteger(produtoId) || produtoId < 1) return;

    let ativo = true;

    produtoService
      .buscar(produtoId)
      .then((item) => {
        if (ativo) setProduto(item);
      })
      .catch(() => {
        if (ativo) setErro('Produto não encontrado ou API indisponível.');
      });

    return () => {
      ativo = false;
    };
  }, [produtoId]);

  if (!Number.isInteger(produtoId) || produtoId < 1) {
    return (
      <main className="container">
        <p>Produto inválido.</p>
      </main>
    );
  }

  if (!produto) {
    return (
      <main className="container">
        <p role="status">{erro || 'Carregando produto...'}</p>
      </main>
    );
  }

  return (
    <main className="container det_produto">
      <img
        className="det_imagem"
        src={`${URL_API}${produto.imagem}`}
        alt={produto.nome}
      />

      <div className="det_conteudo">
        <Link className="det_voltar" to="/produtos">
          ← Voltar aos produtos
        </Link>

        <h1>{produto.nome}</h1>
        <p>{produto.descricaoLonga}</p>

        <div className="det_preco">
          <span>Preço por quilo</span>
          <strong>
            {produto.precoPorKg.toLocaleString('pt-BR', {
              style: 'currency',
              currency: 'BRL',
            })}
          </strong>
        </div>

        <a
          className="det_encomendar"
          href={`https://wa.me/551142252001?text=${encodeURIComponent(
            `Olá, gostaria de encomendar ${produto.nome}!`
          )}`}
          target="_blank"
          rel="noreferrer"
        >
          Encomendar agora
        </a>
      </div>
    </main>
  );
}