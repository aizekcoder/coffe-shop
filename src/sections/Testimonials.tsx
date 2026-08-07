import { Star, Quote } from 'lucide-react';
import RevealOnScroll from '../components/RevealOnScroll';
import SectionHeading from '../components/SectionHeading';
import { testimonials } from '../data/testimonials';

export default function Testimonials() {
  return (
    <section className="section-padding bg-cream">
      <div className="container-app">
        <SectionHeading
          eyebrow="Отзывы"
          title="Что говорят наши гости"
          align="center"
        />

        <div className="mt-16 grid grid-cols-1 gap-7 md:grid-cols-3">
          {testimonials.map((review, index) => (
            <RevealOnScroll key={review.id} delay={index * 0.12}>
              <figure className="relative flex h-full flex-col rounded-2xl border border-espresso-800/8 bg-cream-card p-7 shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lift">
                <Quote
                  size={32}
                  className="text-copper-500/30"
                  aria-hidden="true"
                />
                <blockquote className="mt-4 flex-1 text-[15px] leading-relaxed text-espresso-800">
                  «{review.quote}»
                </blockquote>

                <div className="mt-6 flex items-center gap-3">
                  <img
                    src={review.avatar}
                    alt={`Фото ${review.name}`}
                    loading="lazy"
                    className="h-11 w-11 rounded-full object-cover"
                  />
                  <div>
                    <figcaption className="text-sm font-semibold text-espresso-900">
                      {review.name}
                    </figcaption>
                    <p className="text-xs text-muted">{review.role}</p>
                  </div>
                  <div
                    className="ml-auto flex gap-0.5 text-copper-500"
                    aria-label={`Оценка: ${review.rating} из 5`}
                  >
                    {Array.from({ length: review.rating }).map((_, i) => (
                      <Star key={i} size={13} fill="currentColor" strokeWidth={0} />
                    ))}
                  </div>
                </div>
              </figure>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
