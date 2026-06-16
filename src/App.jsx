import React, {useState, useEffect} from 'react';
import './App.css';



const cores = ['vermelho', 'azul', 'verde', 'amarelo', 'roxo', 'laranja'];

const App = () => {
    const [sequencia, setSequencia] = useState([]);
    const [sequenciaDoJogador, setSequenciaDoJogador] = useState([]);
    const [nivel, setNivel] = useState(0);
    const [jogando, setJogando] = useState(false);
    const [ativarCores, setAtivarCores] = useState('');

    useEffect(() => {
      if (jogando) {
        proximoNivel();
      }
    }, [jogando]);

    const iniciarJogo = () => {
      setSequencia([]);
      setSequenciaDoJogador([]);
      setNivel(1);
      setAtivarCores('');
      setJogando(true);
    }

    const tocarSequencia = (sequenciaParaTocar) => {
      let i = 0;
      const intervalo = setInterval(() => {
        setAtivarCores(sequenciaParaTocar[i]);
        setTimeout(() => setAtivarCores(''), 500);
        i++;
        if (i >= sequenciaParaTocar.length) {
          clearInterval(intervalo);
        }
      }, 1000);
    }

    const proximoNivel = (nivelAtual = nivel) => {
      const numerosDeCores = 1 + (nivelAtual - 1) * 2;
      const novaSequencia = [...sequencia];
      for (let i = 0; i < numerosDeCores; i++) {
        const corAleatoria = cores[Math.floor(Math.random() * cores.length)];
        novaSequencia.push(corAleatoria);
      }
      setSequencia(novaSequencia);
      setSequenciaDoJogador([]);
      tocarSequencia(novaSequencia);
    }

    const handleBotaoClick = (cor) => {
      if (!jogando) return;

      const novaSequenciaDoJogador = [...sequenciaDoJogador, cor];
      setSequenciaDoJogador(novaSequenciaDoJogador);

      const indiceAtual = novaSequenciaDoJogador.length - 1;
      if (novaSequenciaDoJogador[indiceAtual] !== sequencia[indiceAtual]) {
        alert('Game Over! Você errou a sequência.');
        setJogando(false);
        return;
      }

      if (novaSequenciaDoJogador.length === sequencia.length) {
        if (nivel === 5) {
          alert('Parabéns! Você venceu o jogo!');
          setJogando(false);
        } else {
          setNivel(prev => {
            const novo = prev + 1;
            setTimeout(() => proximoNivel(novo), 1000);
            return novo;
          });
        }
      }
    }

    return (
      <div className="game">
        <h1>Jogo da Memória</h1>
        <div className="simon">
          {cores.map((cor) => (
            <button
              key={cor}
              className={`botao ${cor} ${ativarCores === cor ? 'ativo' : ''}`}
              onClick={() => handleBotaoClick(cor)}
              disabled={!jogando}
            />
          ))}
        </div>
        <div className="controls">
          <button onClick={iniciarJogo}>Iniciar Jogo</button>
        </div>
      </div>
    )
}



export default App;