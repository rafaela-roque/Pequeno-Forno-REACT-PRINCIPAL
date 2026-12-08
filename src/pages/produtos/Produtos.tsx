import './Produtos.css'
import imgProduto1 from '../../assets/img/images (1).jpg'
import imgProduto2 from '../../assets/img/images.jpg'
import imgProduto3 from '../../assets/img/img_6b0adfc938ebd1.38848580.jpg'
import imgProduto4 from '../../assets/img/180_po_italiano_de_fermentao_natural_artesanal_1_20260303114900_dbb4b0771b8e.webp'
import imgProduto5 from '../../assets/img/pao_de_queijo_grande_unidade_caminho_da_fazenda_557_1_14e98c8833216923f5e2498f18087079.webp'
import imgProduto6 from '../../assets/img/img pão 6.avif'
import imgProduto7 from '../../assets/img/img pao 7.webp'
import imgproduto8 from '../../assets/img/img  pão 8.jpg'

export default function Produtos() {
    return (
        <main>
            <div className="container">
                <nav className="filtro">
                    <button type="button">Todos</button>
                    <button type="button">Pães</button>
                    <button type="button">Mais pedidos</button>
                </nav>
                <div className="Produtos">
                    <div>
                        <span className="selo">Mais pedido</span>
                        <img src={imgProduto1} to="Pão de fermentação natural" />
                        <h2>Pão de fermentação natural</h2>
                        <p>Casca crocante, miolo aberto e 24 h de fermentação lenta.</p>
                        <span className="preco">R$ 22,00</span>
                    </div>
                    <div>
                        <img src={imgProduto2} alt="Pão rústico" />
                        <h2>Pão rústico</h2>
                        <p>Assado em forno de lastro, com crosta dourada e farinhada.</p>
                        <span className="preco">R$ 19,00</span>
                    </div>
                    <div>
                        <img
                            src={imgProduto3}
                            alt="Pão multigrãos"
                        />
                        <h2>Pão multigrãos</h2>
                        <p>Linhaça, girassol e gergelim sobre uma massa integral macia.</p>
                        <span className="preco">R$ 18,00</span>
                    </div>
                    <div>
                        <span className="selo">Novo</span>
                        <img
                            src={imgProduto4}
                            alt="Pão italiano"
                        />
                        <h2>Pão italiano</h2>
                        <p>Miolo úmido e alveolado, ótimo para torradas e sanduíches.</p>
                        <h3>R$21,00</h3>
                    </div>
                    <div>
                        <img
                            src={imgProduto5}
                            alt="Pão italiano"
                        />
                        <h2>Pão italiano</h2>
                        <p>Miolo úmido e alveolado, ótimo para torradas e sanduíches.</p>
                        <h3>R$21,00</h3>
                    </div>
                    <div>
                        <img
                            src={imgProduto6}
                            alt="Pão italiano"
                        />
                        <h2>Pão italiano</h2>
                        <p>Miolo úmido e alveolado, ótimo para torradas e sanduíches.</p>
                        <h3>R$21,00</h3>
                    </div>
                    <div>
                        <span className="selo">Novo</span>
                        <img
                            src={imgProduto7}
                            alt="Pão italiano"
                        />
                        <h2>Pão italiano</h2>
                        <p>Miolo úmido e alveolado, ótimo para torradas e sanduíches.</p>
                        <h3>R$21,00</h3>
                    </div>
                    <div>
                        <img
                            src={imgproduto8}
                            alt="Pão italiano"
                        />
                        <h2>Pão italiano</h2>
                        <p>Miolo úmido e alveolado, ótimo para torradas e sanduíches.</p>
                        <h3>R$21,00</h3>
                    </div>
                </div>
            </div>
        </main>

    )
}