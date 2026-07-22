import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import Reveal from './Reveal';
import { TESTIMONIALS } from '../data/content';
import './Testimonials.css';

export default function Testimonials() {
  return (
    <section className="depoimentos bg-light" id="depoimentos">
      <div className="container">
        <Reveal as="p" className="eyebrow center">
          Depoimentos
        </Reveal>
        <Reveal as="h2" className="center" delay={0.05}>
          Quem já sentiu a diferença
        </Reveal>

        <Reveal delay={0.1}>
          <Swiper
            modules={[Autoplay, Pagination]}
            spaceBetween={24}
            slidesPerView={1}
            loop
            autoplay={{ delay: 4500, disableOnInteraction: false }}
            pagination={{ clickable: true }}
            breakpoints={{
              640: { slidesPerView: 2 },
              1000: { slidesPerView: 3 },
            }}
            className="depoimentos-swiper"
          >
            {TESTIMONIALS.map((t) => (
              <SwiperSlide key={t.name}>
                <div className="depoimento-card">
                  <span className="quote-mark" aria-hidden="true">
                    &ldquo;
                  </span>
                  <p>{t.text}</p>
                  <p className="depoimento-nome">{t.name}</p>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </Reveal>
      </div>
    </section>
  );
}
