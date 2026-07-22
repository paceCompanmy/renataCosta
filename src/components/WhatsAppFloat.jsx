import { motion } from 'framer-motion';
import { FaWhatsapp } from 'react-icons/fa';
import { LINKS } from '../data/content';
import './WhatsAppFloat.css';

export default function WhatsAppFloat() {
  return (
    <motion.a
      href={LINKS.whatsappDefault}
      className="whatsapp-float"
      target="_blank"
      rel="noopener"
      aria-label="Agendar pelo WhatsApp"
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4, delay: 1, ease: 'backOut' }}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.95 }}
    >
      <span className="whatsapp-pulse" />
      <FaWhatsapp size={28} />
    </motion.a>
  );
}
