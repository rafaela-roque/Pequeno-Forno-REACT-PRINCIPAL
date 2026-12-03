import { Link } from 'react-router-dom';
import imgBanner from '../../assets/img/Img_banner.jpg';

import './Home.css'

export default function Home() {
    return (
        <><main>
            <h1>página inicial Pequeno Forno</h1>
            <section className="home_banner">
                <div className="home_container banner_container">
                    <div className="box_texto_banner">
                        <hr />
                        <span className="linha1">Tradição e sabor em cada mordida</span>
                        <br />
                        <span className="linha3">
                            Pães artesanais, <br />
                            feitos com <br /> carinho.
                        </span>
                        <p className="linha4">
                            Aqui, cada pão é preparado com ingredientes selecionados, fermentação
                            natural e muito amor. O verdadeiro sabor da padaria artesanal.
                        </p>
                        <Link to="./../pag_produtos/index.html" className="botao_prod">
                            ver produtos
                        </Link>
                    </div>


                    {/* <img src="./img/image_688dc7.webp" alt="foto do pão"> */}
                </div>
            </section>
            <div className="strip">
                <div className="wrap">
                    <ul>
                        <li>
                            <svg
                                viewBox=" 40 40"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.4"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            >
                                <path d="M8 34C6 22 14 8 33 6c1 17-8 27-21 26" />
                                <path d="M8 34c5-9 11-15 19-20" />
                            </svg>
                            <div>
                                <b>Ingredientes naturais</b>
                                <span>Sem conservantes artificiais</span>
                            </div>
                        </li>
                        <li>
                            <svg
                                viewBox=" 40 40"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.4"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            >
                                <path d="M5 22c0-6 5-10 11-10l16 8c3 1 4 5 1 8-2 3-6 4-9 3L10 28c-3-1-5-3-5-6z" />
                                <path d="M13 14l5 12M20 17l4 11M27 20l3 8" />
                            </svg>
                            <div>
                                <b>Produção artesanal</b>
                                <span>Feito por quem ama o que faz</span>
                            </div>
                        </li>
                        <li>
                            <svg
                                viewBox=" 40 40"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.4"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            >
                                <path d="M4 9h20v18H4zM24 15h7l5 6v6H24z" />
                                <circle cx={11} cy={29} r={3} fill="var(--strip)" />
                                <circle cx={29} cy={29} r={3} fill="var(--strip)" />
                            </svg>
                            <div>
                                <b>Entrega rápida</b>
                                <span>Seu pão fresquinho em casa</span>
                            </div>
                        </li>
                        <li>
                            <svg
                                viewBox=" 40 40"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.4"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            >
                                <path d="M20 34S5 25 5 14.5C5 9.5 9 6.5 13 6.5c3 0 5.5 1.7 7 4.5 1.5-2.800 4-4.500 7-4.500 4 0 8 3 8 8C35 25 20 34 20 34z" />
                            </svg>
                            <div>
                                <b>Qualidade garantida</b>
                                <span>Sabor e frescor todos os dias</span>
                            </div>
                        </li>
                    </ul>
                </div>
            </div>
        </main>
            {/* // ---------------------------------------------------------------------------------SOBRE-NÓS---------------------------------------------------------------------------// */}
            <section className="sobre">

                <img src="./../img/img_6b0adfc938ebd1.38848580.jpg" alt="Pão artesanal">

                    <div className="texto">
                        <div className="etiqueta">Sobre nós</div>

                        <span className="titulo-sobre">Uma padaria pequena, com o forno aceso desde a madrugada.</span>

                        <p className="paragrafo1">
                            A Pão Nosso nasceu na cozinha de casa, com um pote de fermento natural
                            e a vontade de fazer pão do jeito que a gente comia na infância.
                        </p>
                        <p className='paragrafo2'>
                            Farinha selecionada, água, sal e tempo. Sem conservantes artificiais,
                            sem pressa e com o mesmo cuidado em cada fornada.
                        </p>

                        <div className="numeros">
                            <div className="numero">
                                <strong>2011</strong>
                                <span>primeira fornada</span>
                            </div>
                            <div className="numero">
                                <strong>24 h</strong>
                                <span>de fermentação lenta</span>
                            </div>
                            <div className="numero">
                                <strong>4h30</strong>
                                <span>sai o primeiro pão</span>
                            </div>
                        </div>

                        <Link to="#contato" className="botao">Fale com a gente &rarr;</Link>
                    </div>

                </img>
                </section></>








    )

}