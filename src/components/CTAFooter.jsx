import { FaInstagram } from 'react-icons/fa';
import Reveal from './Reveal';
import { LINKS } from '../data/content';
import './CTAFooter.css';

export default function CTAFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="cta-final" id="contato">
      <div className="container cta-final-inner">
        <Reveal as="h2">Fale agora e agende sua avaliação gratuita</Reveal>
        <Reveal as="p" delay={0.08}>
          Atendimento humano, tecnologia de ponta e 10 anos de experiência cuidando de mulheres reais.
        </Reveal>
        <Reveal delay={0.16}>
          <a href={LINKS.whatsappDefault} className="btn btn-white" target="_blank" rel="noopener">
            Agendar pelo WhatsApp
          </a>
        </Reveal>

        <div className="footer-bottom">
          <p className="footer-brand">Renata Costa | Depilação a Laser</p>
          <a
            href={LINKS.instagram}
            className="footer-instagram"
            target="_blank"
            rel="noopener"
            aria-label="Instagram de Renata Costa"
          >
            <FaInstagram size={20} />
            <span>renatacosta.laser</span>
          </a>
          <p className="footer-copy">
            &copy; {year} Renata Costa | Depilação a Laser. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
