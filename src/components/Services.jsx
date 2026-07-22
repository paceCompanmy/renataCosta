import { HiCheck } from 'react-icons/hi';
import Reveal from './Reveal';
import { SERVICES } from '../data/content';
import './Services.css';

export default function Services() {
  return (
    <section className="servicos bg-pink" id="servicos">
      <div className="container">
        <Reveal as="p" className="eyebrow center">
          Serviços
        </Reveal>
        <Reveal as="h2" className="center" delay={0.05}>
          Cuidado feito sob medida
        </Reveal>

        <div className="servicos-grid">
          {SERVICES.map((service, index) => (
            <Reveal
              key={service.title}
              className={`service-card ${service.variant === 'main' ? 'service-main' : ''}`}
              direction={index === 0 ? 'left' : 'right'}
              delay={index * 0.1}
            >
              <h3>{service.title}</h3>
              <p>{service.text}</p>
              {service.label && <p className="service-label">{service.label}</p>}
              <ul className="check-list">
                {service.items.map((item) => (
                  <li key={item}>
                    <span className="check-bullet">
                      <HiCheck />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
              <a
                href={service.cta.href}
                className={`btn ${service.variant === 'main' ? 'btn-primary' : 'btn-outline'}`}
                target="_blank"
                rel="noopener"
              >
                {service.cta.label}
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
