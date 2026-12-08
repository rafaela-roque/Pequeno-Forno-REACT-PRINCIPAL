import './Login.css'
import { useNavigate } from 'react-router-dom';
import { useState, type FormEvent } from 'react';
import { authService } from '../../services/services';


export default function Login() {
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [senha, setSenha] = useState('');
    const [erro, setErro] = useState('');

    async function entrar(e: FormEvent) {
        e.preventDefault();
        setErro('');
        try {
            await authService.logar(email, senha);
            navigate('/Produtos');
        } catch {
            setErro('Não foi possível entrar. Confira e-mail e senha.');
        }
    }
    return (
        <main>
            <div className="conteudo">
                <form className="card" onSubmit={entrar}>
                    <h2>Entrar</h2>
                    <div className="campo">
                        <label htmlFor="email">E-mail</label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            placeholder="voce@email.com"
                            autoComplete="email"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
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
                            value={senha}
                            onChange={(e) => setSenha(e.target.value)}
                            required
                        />
                    </div>
                    <p className="esqueci">
                        <a href="#">Esqueci a senha</a>
                    </p>

                    {erro && <p>{erro}</p>}
                
                    <button type="submit" className="botao">
                        Entrar
                    </button>
                </form>
                <p className="cadastro">
                    Ainda não tem uma conta? <a href="#">Criar conta</a>
                </p>
            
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
          
        </main>

    )
}