import './Produtos.css'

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
                        <img src="./../img/images (1).jpg" alt="Pão de fermentação natural" />
                        <h2>Pão de fermentação natural</h2>
                        <p>Casca crocante, miolo aberto e 24 h de fermentação lenta.</p>
                        <span className="preco">R$ 22,00</span>
                    </div>
                    <div>
                        <img src="../img/images.jpg" alt="Pão rústico" />
                        <h2>Pão rústico</h2>
                        <p>Assado em forno de lastro, com crosta dourada e farinhada.</p>
                        <span className="preco">R$ 19,00</span>
                    </div>
                    <div>
                        <img
                            src="../img/img_6b0adfc938ebd1.38848580.jpg"
                            alt="Pão multigrãos"
                        />
                        <h2>Pão multigrãos</h2>
                        <p>Linhaça, girassol e gergelim sobre uma massa integral macia.</p>
                        <span className="preco">R$ 18,00</span>
                    </div>
                    <div>
                        <span className="selo">Novo</span>
                        <img
                            src="../img/180_po_italiano_de_fermentao_natural_artesanal_1_20260303114900_dbb4b0771b8e.webp"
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