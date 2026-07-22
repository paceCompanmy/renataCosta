import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { HiOutlineMenu, HiOutlineX } from 'react-icons/hi';
import { NAV_LINKS, LINKS } from '../data/content';
import './Header.css';

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header" id="topo">
      <div className="container header-inner">
        <a href="#topo" className="logo" onClick={() => setOpen(false)}>
          Renata Costa <span>| Depilação a Laser</span>
        </a>

        <nav className="nav-links">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href={LINKS.whatsappDefault}
          className="btn btn-primary btn-header header-cta"
          target="_blank"
          rel="noopener"
        >
          Agendar
        </a>

        <button
          type="button"
          className="menu-toggle"
          aria-label={open ? 'Fechar menu' : 'Abrir menu'}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <HiOutlineX size={26} /> : <HiOutlineMenu size={26} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            className="mobile-nav"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
          >
            <div className="container mobile-nav-inner">
              {NAV_LINKS.map((link) => (
                <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
                  {link.label}
                </a>
              ))}
              <a
                href={LINKS.whatsappDefault}
                className="btn btn-primary"
                target="_blank"
                rel="noopener"
                onClick={() => setOpen(false)}
              >
                Agendar minha avaliação
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
