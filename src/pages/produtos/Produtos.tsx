import { useEffect, useState } from 'react';
import Card from '../../components/card/Card';
import produtoService from '../../services/produtoService';
import { api, URL_API } from '../../services/api';
import type { Produto } from '../../types/Produto';
import './Produtos.css';

type Categoria = {
  id: number;
  nome: string;
  identificador?: string;
};

export default function Produtos() {
  const [produtos, setProdutos] = useState<Produto[]>([]);
  const [categorias, setCategorias] = useState<Categoria[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');
  const [filtroAtivo, setFiltroAtivo] = useState<string>('todos');

  useEffect(() => {
    let ativo = true;

    Promise.all([
      produtoService.listar(),
      api.get<Categoria[]>('/categorias').then((res) => res.data).catch(() => []),
    ])
      .then(([dadosProdutos, dadosCategorias]) => {
        if (!ativo) return;
        setProdutos(dadosProdutos.filter((produto) => produto.ativo));
        setCategorias(dadosCategorias);
      })
      .catch(() => {
        if (ativo) {
          setErro('Não foi possível carregar os produtos. Verifique se a API (porta 3000) está ligada.');
        }
      })
      .finally(() => {
        if (ativo) {
          setCarregando(false);
        }
      });

    return () => {
      ativo = false;
    };
  }, []);

  // Tenta localizar IDs de categoria pelo identificador ou nome
  const idPaes = categorias.find((c) => {
    const chave = (c.identificador || c.nome || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '');
    return (
      (chave.includes('pao') || chave.includes('paes')) &&
      !chave.includes('doce')
    );
  })?.id;

  const idPaesDoces = categorias.find((c) => {
    const chave = (c.identificador || c.nome || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '');
    return chave.includes('doce');
  })?.id;

  const idBolos = categorias.find((c) => {
    const chave = (c.identificador || c.nome || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '');
    return chave.includes('bolo');
  })?.id;

  const idMaisPedidos = categorias.find((c) => {
    const chave = (c.identificador || c.nome || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '');
    return chave.includes('pedido') || chave.includes('destaque') || chave.includes('popular');
  })?.id;

  const produtosFiltrados = produtos.filter((produto) => {
    if (filtroAtivo === 'todos') return true;

    if (filtroAtivo === 'paes') {
      if (idPaes !== undefined) {
        return produto.categoriaIds?.includes(idPaes);
      }
      return produto.categoriaIds?.includes(1);
    }

    if (filtroAtivo === 'paes-doces') {
      if (idPaesDoces !== undefined) {
        return produto.categoriaIds?.includes(idPaesDoces);
      }
      return produto.categoriaIds?.includes(3);
    }

    if (filtroAtivo === 'bolos') {
      if (idBolos !== undefined) {
        return produto.categoriaIds?.includes(idBolos);
      }
      return produto.categoriaIds?.includes(4);
    }

    if (filtroAtivo === 'mais-pedidos') {
      if (idMaisPedidos !== undefined) {
        return produto.categoriaIds?.includes(idMaisPedidos);
      }
      return produto.categoriaIds?.includes(2);
    }

    return true;
  });

  return (
    <main>
      <div className="container_produtos">
        <nav className="filtro">
          <button
            type="button"
            className={filtroAtivo === 'todos' ? 'ativo' : ''}
            onClick={() => setFiltroAtivo('todos')}
          >
            Todos
          </button>
          <button
            type="button"
            className={filtroAtivo === 'paes' ? 'ativo' : ''}
            onClick={() => setFiltroAtivo('paes')}
          >
            Pães
          </button>
          <button
            type="button"
            className={filtroAtivo === 'paes-doces' ? 'ativo' : ''}
            onClick={() => setFiltroAtivo('paes-doces')}
          >
            Pães doces
          </button>
          <button
            type="button"
            className={filtroAtivo === 'bolos' ? 'ativo' : ''}
            onClick={() => setFiltroAtivo('bolos')}
          >
            Bolos
          </button>
          <button
            type="button"
            className={filtroAtivo === 'mais-pedidos' ? 'ativo' : ''}
            onClick={() => setFiltroAtivo('mais-pedidos')}
          >
            Mais pedidos
          </button>
        </nav>

        {carregando && <p role="status">Carregando produtos...</p>}
        {erro && <p role="alert">{erro}</p>}
        {!carregando && !erro && produtosFiltrados.length === 0 && (
          <p>Nenhum produto disponível nessa categoria no momento.</p>
        )}

        <div className="prod_cards">
          {produtosFiltrados.map((produto) => (
            <Card
              key={produto.id}
              id={produto.id}
              imagem={`${URL_API}${produto.imagem}`}
              nome={produto.nome}
              descricao={produto.descricaoCurta}
              precoPorKg={produto.precoPorKg}
            />
          ))}
        </div>
      </div>
    </main>
  );
}