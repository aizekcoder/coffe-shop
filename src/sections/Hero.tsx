import { motion } from 'framer-motion';
import { ArrowRight, MapPin, Star } from 'lucide-react';
import SteamDecoration from '../components/SteamDecoration';

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-cream pb-20 pt-32 sm:pt-40 lg:pb-28"
    >
      {/* Decorative warm gradient blob, sits behind content */}
      <div
        className="pointer-events-none absolute -left-40 top-10 h-96 w-96 rounded-full bg-copper-400/20 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute right-0 top-1/3 h-72 w-72 rounded-full bg-coffee-500/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="container-app relative grid items-center gap-16 lg:grid-cols-[1.05fr_1fr] lg:gap-10">
        <motion.div variants={container} initial="hidden" animate="show">
          <motion.span variants={item} className="eyebrow">
            <span className="h-2.5 w-2.5 rounded-full border-2 border-copper-600" />
            Спешелти кофейня в центре города
          </motion.span>

          <motion.h1
            variants={item}
            className="mt-6 text-balance text-5xl leading-[1.05] sm:text-6xl lg:text-[3.6rem]"
          >
            Кофе, который делает
            <span className="relative mx-3 inline-block text-copper-600">
              утро
              <svg
                className="absolute -bottom-1 left-0 w-full"
                viewBox="0 0 200 12"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M2 9C40 2 160 2 198 9"
                  stroke="currentColor"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
              </svg>
            </span>
            особенным.
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-6 max-w-md text-lg leading-relaxed text-muted"
          >
            Мы обжариваем зёрна маленькими партиями и варим каждую чашку
            вручную — чтобы вкус, аромат и атмосфера совпадали идеально.
          </motion.p>

          <motion.div variants={item} className="mt-9 flex flex-wrap gap-4">
            <a href="#menu" className="btn-primary group">
              Посмотреть меню
              <ArrowRight
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </a>
            <a href="#contact" className="btn-secondary">
              <MapPin size={16} />
              Как нас найти
            </a>
          </motion.div>

          <motion.div
            variants={item}
            className="mt-12 flex items-center gap-8 border-t border-espresso-800/10 pt-8"
          >
            <div>
              <p className="font-display text-3xl text-espresso-900">5+</p>
              <p className="mt-1 text-sm text-muted">лет на рынке</p>
            </div>
            <div className="h-10 w-px bg-espresso-800/10" />
            <div>
              <p className="font-display text-3xl text-espresso-900">20</p>
              <p className="mt-1 text-sm text-muted">сортов кофе</p>
            </div>
            <div className="h-10 w-px bg-espresso-800/10" />
            <div>
              <p className="font-display text-3xl text-espresso-900">1000+</p>
              <p className="mt-1 text-sm text-muted">довольных гостей</p>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
          className="relative mx-auto w-full max-w-md lg:max-w-none"
        >
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-blob shadow-soft">
            <img
              src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=80"
              alt="Латте-арт в керамической чашке на деревянном столе"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-espresso-900/25 via-transparent to-transparent" />
          </div>

          <SteamDecoration className="absolute -top-6 left-1/2 -translate-x-1/2" color="#3A2418" />

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.7 }}
            className="animate-float absolute -left-6 bottom-8 flex items-center gap-3 rounded-2xl bg-cream-card/95 px-5 py-4 shadow-lift backdrop-blur sm:-left-10"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-copper-500/15 text-copper-600">
              <Star size={18} fill="currentColor" strokeWidth={0} />
            </div>
            <div>
              <p className="font-display text-lg leading-none text-espresso-900">4.9</p>
              <p className="mt-1 text-xs text-muted">оценка гостей</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.85 }}
            className="animate-floatSlow absolute -right-4 top-8 rounded-2xl bg-espresso-900/95 px-5 py-4 text-cream shadow-lift sm:-right-8"
          >
            <p className="text-xs uppercase tracking-[0.2em] text-copper-400">
              Сегодня
            </p>
            <p className="mt-1 font-display text-base">Свежая обжарка ☕</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
