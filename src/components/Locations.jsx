import { HiOutlineLocationMarker } from 'react-icons/hi';
import Reveal from './Reveal';
import { ADDRESS } from '../data/content';
import './Locations.css';

export default function Locations() {
  return (
    <section className="localizacao bg-pink" id="localizacao">
      <div className="container">
        <Reveal as="p" className="eyebrow center">
          Onde Atendo
        </Reveal>
        <Reveal as="h2" className="center" delay={0.05}>
          Onde encontrar a Renata
        </Reveal>
        <Reveal as="p" className="section-lead center" delay={0.1}>
          Atendimento em Belo Horizonte, no bairro Sagrada Família.
        </Reveal>

        <Reveal className="mapa-wrapper" delay={0.15}>
          <iframe
            title="Mapa - R. Pitangui, 2492, Sagrada Família, Belo Horizonte - MG"
            src={`https://www.google.com/maps?q=${encodeURIComponent(ADDRESS.mapQuery)}&z=16&output=embed`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </Reveal>

        <Reveal className="endereco-card" delay={0.2}>
          <HiOutlineLocationMarker className="pin-icon" />
          <div>
            <p className="endereco-linha">
              {ADDRESS.street} — {ADDRESS.neighborhood}
            </p>
            <p className="endereco-linha">
              {ADDRESS.city}, {ADDRESS.zip}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
