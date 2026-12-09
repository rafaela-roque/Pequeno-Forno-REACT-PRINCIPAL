import { useEffect, useState } from 'react';
import Card from '../../components/card/Card';
import ProdutoService from '../../services/produtoService';
import { URL_API } from '../../services/api';
import type { Produto } from '../../types/Produto';


import './Produtos.css'


export default function ListarProdutos() {

    const [produtos, setProdutos] = useState<Produto[]>([]);
    const [carregando, setCarregando] = useState(true);
    const [erro, setErro] = useState('');



    useEffect(() => {
        let ativo = true;

        ProdutoService.listar()
            .then((dados) => {
                if (ativo) {
                    setProdutos(dados.filter((produto) => produto.ativo));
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


    return (
        <main>
            <div className="container">
                <nav className="filtro">
                    <button type="button">Todos</button>
                    <button type="button">Pães</button>
                    <button type="button">Mais pedidos</button>
                </nav>
                <div className="Produtos">
                    {carregando && <p role="status">Carregando Produtos...</p>}
                    {erro && !erro && produtos.length === 0 && (
                        <p>Nenhum produto disponivel no momento.</p>
                    )}

                    <div className="prod_cards">
                        {produtos.map((produto) => (
                            <Card
                                key={produto.id}
                                imagem={`${URL_API}${produto.imagem}`}
                                nome={produto.nome}
                                descricao={produto.descricaoCurta}
                                precoPorKg={produto.precoPorKg}
                            />
                        ))}
                    </div>



                </div>
            </div>
        </main>



    )
}