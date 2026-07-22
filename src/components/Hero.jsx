import { motion } from 'framer-motion';
import { HiOutlineArrowRight } from 'react-icons/hi';
import { FaInstagram } from 'react-icons/fa';
import { LINKS } from '../data/content';
import renataPhoto from '../assets/renataCosta.jpg';
import './Hero.css';

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.14, delayChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

export default function Hero() {
  return (
    <section className="hero bg-light">
      <div className="container hero-grid">
        <motion.div className="hero-text" variants={container} initial="hidden" animate="show">
          <motion.p className="eyebrow hero-eyebrow" variants={item}>
            Depilação a Laser · Sagrada Família &amp; Itapoã (BH) · Santa Luzia · Esmeraldas
          </motion.p>
          <motion.h1 variants={item}>
            Renata Costa
            <span className="brand-script">Depilação a Laser</span>
          </motion.h1>
          <motion.p className="hero-lead" variants={item}>
            10 anos elevando a autoestima de mulheres reais com tecnologia de ponta.
          </motion.p>
          <motion.div className="hero-ctas" variants={item}>
            <a href={LINKS.whatsappDefault} className="btn btn-primary" target="_blank" rel="noopener">
              Agendar minha avaliação <HiOutlineArrowRight />
            </a>
            <a href={LINKS.instagram} className="btn btn-ghost" target="_blank" rel="noopener">
              <FaInstagram /> renatacosta.laser
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          className="hero-media"
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
        >
          <motion.img
            src={renataPhoto}
            alt="Renata Costa em seu espaço de atendimento"
            className="hero-photo"
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          />
          <div className="hero-badge">
            <strong>10</strong>
            <span>anos de experiência</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
