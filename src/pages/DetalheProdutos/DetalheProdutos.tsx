import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import produtoService from '../../services/produtoService';
import { URL_API } from '../../services/api';
import type { Produto } from '../../types/Produto';
import './DetalheProdutos.css';

const PESO_UNIDADE_KG = 0.6; // 600 g por unidade

export default function DetalheProdutos() {
  const { id } = useParams();
  const produtoId = Number(id);

  const [produto, setProduto] = useState<Produto | null>(null);
  const [erro, setErro] = useState('');
  const [preparo, setPreparo] = useState('Inteiro');
  const [quantidadeTexto, setQuantidadeTexto] = useState('1');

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
      <main className="det_container">
        <div className="det_card_painel">
          <p>Produto inválido.</p>
        </div>
      </main>
    );
  }

  if (!produto) {
    return (
      <main className="det_container">
        <div className="det_card_painel">
          <p role="status">{erro || 'Carregando produto...'}</p>
        </div>
      </main>
    );
  }

  const numeroDigitado = Number(quantidadeTexto);
  const qtdSegura =
    quantidadeTexto.trim() === '' || !Number.isFinite(numeroDigitado) || numeroDigitado < 1
      ? 1
      : Math.min(20, Math.floor(numeroDigitado));

  const precoUnidade = produto.precoPorKg * PESO_UNIDADE_KG;
  const valorTotalEstimado = precoUnidade * qtdSegura;
  const pesoTotalGramas = Math.round(PESO_UNIDADE_KG * 1000 * qtdSegura);

  const formatarMoeda = (valor: number) =>
    valor.toLocaleString('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    });

  const mensagemWhatsApp = encodeURIComponent(
    `Olá! Gostaria de encomendar ${qtdSegura}x ${produto.nome} (${preparo}, aprox. ${pesoTotalGramas}g) — Total estimado: ${formatarMoeda(valorTotalEstimado)}.`
  );

  return (
    <main className="det_container">
     <nav className="det_caminho" aria-label="Caminho da página">
        <Link to="/produtos" className="det_btn_voltar">
          ← Voltar para produtos
        </Link>
        <span>/</span>
        <span>{produto.nome}</span>
      </nav>

      
      <section className="det_card_painel">
        <div className="det_grid">
          <div className="det_foto_wrap">
            <span className="det_categoria">Pães artesanais</span>
            <h2 className="det_titulo">{produto.nome}</h2>
            <img
              className="det_imagem"
              src={`${URL_API}${produto.imagem}`}
              alt={produto.nome}
            />
            <p className="det_subdescricao">{produto.descricaoCurta}</p>
          </div>

          <div className="det_info">
            <div className="det_box_compra">
              <div className="det_campo">
                <label htmlFor="preparo">Preparo</label>
                <select
                  id="preparo"
                  value={preparo}
                  onChange={(e) => setPreparo(e.target.value)}
                >
                  <option value="Inteiro">Inteiro</option>
                  <option value="Fatiado">Fatiado</option>
                </select>
              </div>

              <div className="det_campo">
                <label htmlFor="quantidade">Quantidade</label>
                <input
                  id="quantidade"
                  type="number"
                  min={1}
                  max={20}
                  value={quantidadeTexto}
                  onChange={(e) => {
                    const bruto = e.target.value;
                    if (bruto === '') {
                      setQuantidadeTexto('');
                      return;
                    }
                    const semZeros = bruto.replace(/^0+(?=\d)/, '');
                    setQuantidadeTexto(semZeros);
                  }}
                  onBlur={() => {
                    if (quantidadeTexto.trim() === '' || Number(quantidadeTexto) < 1) {
                      setQuantidadeTexto('1');
                    } else {
                      setQuantidadeTexto(String(qtdSegura));
                    }
                  }}
                />
              </div>

              <div className="det_resumo_peso">
                <div className="det_resumo_linha">
                  <span>Peso estimado ({qtdSegura} un. × 600 g)</span>
                  <strong>
                    {pesoTotalGramas} g ({(pesoTotalGramas / 1000).toFixed(1)} kg)
                  </strong>
                </div>
                <div className="det_resumo_linha det_resumo_destaque">
                  <span>Valor estimado</span>
                  <strong>{formatarMoeda(valorTotalEstimado)}</strong>
                </div>
              </div>

              <a
                className="det_btn_encomendar"
                href={`https://wa.me/551142252001?text=${mensagemWhatsApp}`}
                target="_blank"
                rel="noreferrer"
              >
                Encomendar no WhatsApp
              </a>
            </div>

            <p className="det_entrega">
              🚚 Entrega até as 9h da manhã, com o pão ainda morno.
            </p>

            <div className="det_acordeoes">
              <details className="det_details" open>
                <summary>Sobre este pão</summary>
                <p>{produto.descricaoLonga}</p>
              </details>

              <details className="det_details">
                <summary>Ingredientes</summary>
                <p>Farinha de trigo, água, fermento natural e sal.</p>
                <p>Contém glúten.</p>
              </details>

              <details className="det_details">
                <summary>Informações e conservação</summary>
                <ul>
                  <li>Validade: 3 dias.</li>
                  <li>Guardar em saco de papel, fora do frigorífico.</li>
                  <li>Para reviver: 8 minutos no forno a 200 °C.</li>
                </ul>
              </details>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}