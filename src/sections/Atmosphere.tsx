import { ArrowUpRight } from 'lucide-react';
import RevealOnScroll from '../components/RevealOnScroll';
import SteamDecoration from '../components/SteamDecoration';

export default function Atmosphere() {
  return (
    <section className="relative overflow-hidden bg-espresso-900 py-28 sm:py-36">
      <div className="bg-noise absolute inset-0" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -right-32 top-0 h-96 w-96 rounded-full bg-copper-500/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="container-app relative grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <RevealOnScroll className="relative order-2 lg:order-1">
          <span className="eyebrow text-copper-400">
            <span className="h-2.5 w-2.5 rounded-full border-2 border-copper-400" />
            Пространство AMARO
          </span>
          <h2 className="mt-4 text-balance text-4xl leading-[1.1] text-cream sm:text-5xl">
            Место, где хочется задержаться дольше, чем на одну чашку
          </h2>
          <p className="mt-6 max-w-lg text-base leading-relaxed text-cream/70 sm:text-lg">
            Тёплый свет, дерево и запах свежемолотого кофе — мы продумали
            каждую деталь интерьера, чтобы здесь было одинаково хорошо и
            работать, и просто выдохнуть после долгого дня.
          </p>
          <a
            href="#contact"
            className="group mt-9 inline-flex items-center gap-2 rounded-full bg-cream px-7 py-3.5 text-sm font-semibold text-espresso-900 shadow-card transition-all duration-300 hover:-translate-y-0.5 hover:bg-copper-400 hover:text-espresso-900"
          >
            Посетить нас
            <ArrowUpRight
              size={16}
              className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </a>
        </RevealOnScroll>

        <RevealOnScroll delay={0.15} className="relative order-1 lg:order-2">
          <div className="relative aspect-[5/4] overflow-hidden rounded-xl2 shadow-soft">
            <img
              src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1200&q=80"
              alt="Уютный интерьер кофейни AMARO с деревянными столами и тёплым освещением"
              loading="lazy"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-espresso-900/40 via-transparent to-transparent" />
          </div>
          <SteamDecoration
            className="absolute -top-8 right-10"
            color="#D89860"
          />
        </RevealOnScroll>
      </div>
    </section>
  );
}
