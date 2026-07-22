import { HiOutlineShieldCheck, HiOutlineSparkles } from 'react-icons/hi';
import { TbSnowflake } from 'react-icons/tb';
import { MdTrendingUp } from 'react-icons/md';
import Reveal from './Reveal';
import { TECHNOLOGY_FEATURES } from '../data/content';
import './Technology.css';

const ICONS = [HiOutlineShieldCheck, TbSnowflake, MdTrendingUp, HiOutlineSparkles];

export default function Technology() {
  return (
    <section className="diferencial bg-light" id="diferencial">
      <div className="container">
        <Reveal as="p" className="eyebrow center">
          Diferencial Tecnológico
        </Reveal>
        <Reveal as="h2" className="center" delay={0.05}>
          Tecnologia Lightsheer
        </Reveal>
        <Reveal as="p" className="section-lead center" delay={0.1}>
          O padrão-ouro em depilação a laser: mais segura, mais confortável e eficaz em todos os
          tons de pele inclusive as peles negras.
        </Reveal>

        <div className="diferencial-grid">
          {TECHNOLOGY_FEATURES.map((feature, index) => {
            const Icon = ICONS[index];
            return (
              <Reveal key={feature.title} className="diff-card" delay={index * 0.08}>
                <span className="diff-icon" aria-hidden="true">
                  <Icon />
                </span>
                <h3>{feature.title}</h3>
                <p>{feature.text}</p>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
