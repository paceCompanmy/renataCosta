import Reveal from './Reveal';
import renataLaser from '../assets/renataLaser.jpg';
import './About.css';

export default function About() {
  return (
    <section className="sobre bg-pink" id="sobre">
      <div className="container sobre-grid">
        <Reveal className="sobre-media" direction="left">
          <img
            src={renataLaser}
            alt="Renata Costa realizando procedimento de depilação a laser"
            className="sobre-photo"
          />
        </Reveal>

        <Reveal className="sobre-text" direction="right" delay={0.1}>
          <p className="eyebrow">Sobre a Renata</p>
          <h2>Cuidado individual, resultado real</h2>
          <p>
            Há 10 anos dedicada à depilação a laser, Renata construiu sua trajetória no cuidado
            atento a cada tipo de pele, sempre olhando para cada cliente como única, nunca como
            mais um horário na agenda.
          </p>
          <p>
            Um dos seus maiores compromissos é a atenção especial às <strong>peles negras</strong>,
            historicamente mal atendidas por tecnologias ultrapassadas. Com equipamento adequado e
            protocolo individualizado, é possível tratar com segurança e eficácia todos os tons de
            pele e é isso que Renata oferece em cada sessão.
          </p>
          <p>Mais do que remover pelos, o trabalho é sobre devolver tempo, conforto e confiança para o dia a dia.</p>
        </Reveal>
      </div>
    </section>
  );
}
