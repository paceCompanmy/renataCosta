const WHATSAPP_NUMBER = '5531987624516';

export const whatsappLink = (text) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;

export const LINKS = {
  whatsappDefault: whatsappLink(
    'Olá, Renata! Vim pelo site e gostaria de agendar uma avaliação.'
  ),
  whatsappLaser: whatsappLink(
    'Olá, Renata! Quero saber mais sobre a depilação a laser.'
  ),
  whatsappSkin: whatsappLink(
    'Olá, Renata! Quero saber mais sobre a limpeza de pele.'
  ),
  instagram: 'https://instagram.com/renatacosta.laser',
};

export const NAV_LINKS = [
  { href: '#sobre', label: 'Sobre' },
  { href: '#diferencial', label: 'Diferencial' },
  { href: '#servicos', label: 'Serviços' },
  { href: '#depoimentos', label: 'Depoimentos' },
  { href: '#localizacao', label: 'Localização' },
];

export const TECHNOLOGY_FEATURES = [
  {
    title: 'Segura para todos os tons de pele',
    text: 'Tecnologia desenvolvida para tratar com eficácia peles claras e negras, respeitando as particularidades de cada tipo.',
  },
  {
    title: 'Sistema de resfriamento',
    text: 'Ponteira com resfriamento contínuo da pele, proporcionando muito mais conforto e sensivelmente menos dor durante a aplicação.',
  },
  {
    title: 'Resultados progressivos',
    text: 'Redução perceptível de pelos já nas primeiras sessões, com protocolo pensado para o ciclo de crescimento capilar.',
  },
  {
    title: 'Tecnologia de ponta',
    text: 'Equipamento de referência internacional, reconhecido por eficácia clínica e segurança em consultórios de estética avançada.',
  },
];

export const SERVICES = [
  {
    title: 'Depilação a Laser',
    text: 'Tecnologia Lightsheer para remoção progressiva e duradoura dos pelos, com conforto e segurança em qualquer tom de pele.',
    label: 'Áreas mais procuradas:',
    items: ['Axilas', 'Pernas (inteiras ou parciais)', 'Buço', 'Virilha', 'Costas', 'Rosto'],
    cta: { label: 'Consultar valores', href: LINKS.whatsappLaser },
    variant: 'main',
  },
  {
    title: 'Limpeza de Pele',
    text: 'Higienização profunda para renovar e equilibrar a pele do rosto, complementando o cuidado com a autoestima.',
    items: ['Higienização profunda', 'Extração de cravos', 'Hidratação', 'Renovação da pele'],
    cta: { label: 'Consultar valores', href: LINKS.whatsappSkin },
    variant: 'secondary',
  },
];

export const TESTIMONIALS = [
  {
    name: 'Stenio Luiz',
    text: 'Ambiente confortável, com estrutura adequada e ótimo atendimento.',
  },
  {
    name: 'Rayanne Gomes',
    text: 'Excelente profissional, recomendo de olhos fechados, faço laser e não dói nada!',
  },
  {
    name: 'Raíssa Maciel',
    text: 'Percebi resultados desde a primeira sessão.',
  },
  {
    name: 'Sophie Sales',
    text: 'Profissional excelente, recomendo demais! Cuidadosa, rápida e muito educada.',
  },
];

export const ADDRESS = {
  street: 'R. Pitangui, nº 2492',
  neighborhood: 'Sagrada Família',
  city: 'Belo Horizonte - MG',
  zip: '31030-204',
  mapQuery: 'R. Pitangui, 2492 - Sagrada Família, Belo Horizonte - MG, 31030-204',
};
