import './Cadastro.css'

export default function Cadastro() {
    return (
        <main>
            <section className="cad_produtos">
                <div className="container cad_container">
                    <div className="cad_titulo">
                        <span>CADASTRO DE PRODUTOS</span>
                        <h2 className="cad_destaque">Adicione um novo produto</h2>
                        <p>
                            Preencha as informações abaixo para cadastrar um novo produto no seu
                            catálogo.
                        </p>
                    </div>
                    <form>
                        <div className="inputs_form">
                            <div className="form_coluna1">
                                <div className="linha_form lf_coluna">
                                    <label htmlFor="nome">Nome do produto</label>
                                    <input type="text" id="nome" placeholder="Ex: Pão italiano" />
                                </div>
                                <div className="linha_form lf_linha">
                                    <div className="campo">
                                        <label htmlFor="preco">Preço</label>
                                        <input type="text" id="preco" placeholder="Ex: 12,90" />
                                    </div>
                                    <div className="campo">
                                        <label htmlFor="categoria">Categoria</label>
                                        <input type="text" id="categoria" placeholder="Ex: Pães" />
                                    </div>
                                </div>
                                <div className="linha_form lf_coluna">
                                    <label htmlFor="descricao">Descrição</label>
                                    <textarea
                                        id="descricao"
                                        rows={5}
                                        placeholder=" Conte um pouco sobre o produto..."
                                        defaultValue={""}
                                    />
                                </div>
                                <div className="linha_form lf_coluna">
                                    <label htmlFor="imagem">Imagem do produto</label>
                                    <input className="campo_arquivo" type="file" id="imagem" />
                                </div>
                                <input type="button" defaultValue="Cadastrar produto" />
                            </div>
                            <div className="preview">
                                <div className="imagem_preview">
                                    <span>Imagem</span>
                                    <p>Sua foto do produto aparecerá aqui.</p>
                                </div>
                            </div>
                        </div>
                    </form>
                </div>
            </section>
        </main>

    )
}