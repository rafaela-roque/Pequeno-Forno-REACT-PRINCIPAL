import './DertalheProdutos.css'

export default function DertalheProdutos {
    return (
        <main>
  <div className="produto">
    <div className="foto">
      <img src="pao.jpg" alt="Pão de fermentação natural" />
    </div>
    <div className="info">
      <p className="categoria">Pães</p>
      <h1>Pão de fermentação natural</h1>
      <p className="descricao">
        Casca crocante, miolo aberto e 24 h de fermentação lenta.
      </p>
      <p className="preco">R$ 22,00</p>
      <p className="peso">Unidade de aproximadamente 600 g</p>
      <div className="compra">
        <label htmlFor="preparo">Preparo</label>
        <select id="preparo">
          <option>Inteiro</option>
          <option>Fatiado</option>
        </select>
        <label htmlFor="quantidade">Quantidade</label>
        <input
          id="quantidade"
          type="number"
          defaultValue={1}
          min={1}
          max={20}
        />
        <button type="button">Encomendar</button>
      </div>
      <p className="entrega">
        🚚 Entrega até as 9h da manhã, com o pão ainda morno.
      </p>
      {/* Informações que abrem e fecham sozinhas, sem JavaScript */}
      <details open="">
        <summary>Sobre este pão</summary>
        <p>
          Nosso pão mais pedido. A massa descansa 24 horas com fermento natural,
          o que dá casca crocante e miolo macio.
        </p>
      </details>
      <details>
        <summary>Ingredientes</summary>
        <p>Farinha de trigo, água, fermento natural e sal.</p>
        <p>Contém glúten.</p>
      </details>
      <details>
        <summary>Informações e conservação</summary>
        <ul>
          <li>Validade: 3 dias</li>
          <li>Guardar em saco de papel, fora da geladeira</li>
          <li>Para reviver: 8 minutos no forno a 200 °C</li>
        </ul>
      </details>
    </div>
  </div>
</main>

    )
}