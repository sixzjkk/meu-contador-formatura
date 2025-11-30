import React, { useState, useEffect } from 'react';
import './App.css'; 

const calcularTempoRestante = (dataAlvo) => {
  const agora = new Date().getTime();
  const alvo = new Date(dataAlvo).getTime();
  const diferenca = alvo - agora;

  if (diferenca < 0) {
    return {
      dias: 0,
      horas: 0,
      minutos: 0,
      segundos: 0,
      terminou: true,
    };
  }

  const SEGUNDO = 1000;
  const MINUTO = SEGUNDO * 60;
  const HORA = MINUTO * 60;
  const DIA = HORA * 24;

  const dias = Math.floor(diferenca / DIA);
  const horas = Math.floor((diferenca % DIA) / HORA);
  const minutos = Math.floor((diferenca % HORA) / MINUTO);
  const segundos = Math.floor((diferenca % MINUTO) / SEGUNDO);

  return { dias, horas, minutos, segundos, terminou: false };
};

function App() {
  const DATA_FORMATURA = '2025-12-20T00:00:00'; 
  
  const MEU_NOME = 'Jenifer Porfirio';
  const MINHA_TURMA = 'Informática 6B';
  const MINHA_META = 'Depois da formatura, pretendo fazer Ciências da Computação na UFMS!'; 
  const [tempo, setTempo] = useState(calcularTempoRestante(DATA_FORMATURA));

  useEffect(() => {
    const timer = setInterval(() => {
      setTempo(calcularTempoRestante(DATA_FORMATURA));
    }, 1000);

    return () => clearInterval(timer);
  }, [DATA_FORMATURA]);

  return (
    <div className="container">
      <header>
        <h1>Contagem Regressiva para a Formatura da {MEU_NOME}</h1>
        <h2>{MINHA_TURMA}</h2>
      </header>

      <div className="contador">
        {tempo.terminou ? (
          <div className="mensagem-final">
            🎉 Parabéns, {MEU_NOME}! Chegou o dia da nossa formatura! 🥳
          </div>
        ) : (
          <div className="tempo-unidades">
            <div className="unidade">
              <span className="numero">{String(tempo.dias).padStart(2, '0')}</span>
              <span className="label">Dias</span>
            </div>
            <div className="unidade">
              <span className="numero">{String(tempo.horas).padStart(2, '0')}</span>
              <span className="label">Horas</span>
            </div>
            <div className="unidade">
              <span className="numero">{String(tempo.minutos).padStart(2, '0')}</span>
              <span className="label">Minutos</span>
            </div>
            <div className="unidade">
              <span className="numero">{String(tempo.segundos).padStart(2, '0')}</span>
              <span className="label">Segundos</span>
            </div>
          </div>
        )}
      </div>

      <div className="imagem-bloco">
        <img 
          src="https://qi.edu.br/wp-content/uploads/2023/01/whatsapp-image-2023-01-10-at-105752.jpeg" 
          alt="Imagem formatura"
          className="imagem-formatura"
        />
      </div>

      <div className="meta-bloco">
        <h3>Meus Planos Pós-Formatura</h3>
        <p>{MINHA_META}</p>
      </div>

      <footer>
        <p>Desenvolvido com ❤️ em React</p>
      </footer>
    </div>
  );
}

export default App;