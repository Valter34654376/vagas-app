import { useState } from 'react';
import { Cabecalho, Hero, Formulario, ListaVagas, Vaga } from './styles';

function App() {
  const [vagas, setVagas] = useState([]);
  const [vagaInput, setVagaInput] = useState('');

  const adicionarVaga = (e) => {
    e.preventDefault();
    if (!vagaInput) return;
    setVagas([...vagas, vagaInput]);
    setVagaInput('');
  };

  return (
    <div>
      <Cabecalho>
        <h1>Vagas de Emprego</h1>
      </Cabecalho>

      <Hero>
        <Formulario onSubmit={adicionarVaga}>
          <input
            type="text"
            placeholder="Nova vaga"
            value={vagaInput}
            onChange={(e) => setVagaInput(e.target.value)}
          />
          <button type="submit">Adicionar</button>
        </Formulario>

        <ListaVagas>
          {vagas.map((vaga, index) => (
            <Vaga key={index}>{vaga}</Vaga>
          ))}
        </ListaVagas>
      </Hero>
    </div>
  );
}

export default App;
