import './Login.css'

export default function Home() {
    return (
        <main>
            <div className="conteudo">
                <main className="card">
                    <h2>Entrar</h2>
                    <div className="campo">
                        <label htmlFor="email">E-mail</label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            placeholder="voce@email.com"
                            autoComplete="email required"
                        />
                    </div>
                    <div className="campo">
                        <label htmlFor="senha">Senha</label>
                        <input
                            type="password"
                            id="senha"
                            name="senha"
                            placeholder="Digite sua senha"
                            autoComplete="current-password"
                            required
                        />
                    </div>
                    <p className="esqueci">
                        <a href="#">Esqueci a senha</a>
                    </p>
                    <button type="submit" className="botao">
                        Entrar
                    </button>
                </main>
                <p className="cadastro">
                    Ainda não tem uma conta? <a href="#">Criar conta</a>
                </p>
                <div className="contato">
                    <p>Fale com a gente</p>
                    <div className="redes">
                        <a
                            href="https://instagram.com/SEUUSUARIO"
                            target="_blank"
                            rel="noopener"
                            aria-label="Instagram"
                        >
                            <i className="ti ti-brand-instagram" aria-hidden="true" />
                        </a>
                        <a
                            href="https://wa.me/5511999999999"
                            target="_blank"
                            rel="noopener"
                            aria-label="WhatsApp"
                        >
                            <i className="ti ti-brand-whatsapp" aria-hidden="true" />
                        </a>
                        <a
                            href="https://facebook.com/SEUUSUARIO"
                            target="_blank"
                            rel="noopener"
                            aria-label="Facebook"
                        >
                            <i className="ti ti-brand-facebook" aria-hidden="true" />
                        </a>
                        <a href="mailto:contato@seudominio.com" aria-label="E-mail">
                            <i className="ti ti-mail" aria-hidden="true" />
                        </a>
                    </div>
                </div>
            </div>
        </main>

    )
}