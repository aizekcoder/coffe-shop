import { Plus } from 'lucide-react';
import RevealOnScroll from '../components/RevealOnScroll';
import SectionHeading from '../components/SectionHeading';
import { menuItems } from '../data/menu';

export default function Menu() {
  return (
    <section id="menu" className="section-padding bg-cream-dim">
      <div className="container-app">
        <SectionHeading
          eyebrow="Меню"
          title="Популярные напитки"
          description="Каждая чашка начинается с зерна, которое мы выбираем сами — и заканчивается вкусом, ради которого хочется вернуться."
          align="center"
        />

        <div className="mt-16 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {menuItems.map((drink, index) => (
            <RevealOnScroll key={drink.id} delay={(index % 3) * 0.1}>
              <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl bg-cream-card shadow-card transition-all duration-400 hover:-translate-y-2 hover:shadow-lift">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={drink.image}
                    alt={`${drink.name} — фото напитка`}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  />
                  {drink.tag && (
                    <span className="absolute left-4 top-4 rounded-full bg-espresso-900/90 px-3 py-1 text-xs font-semibold text-cream backdrop-blur">
                      {drink.tag}
                    </span>
                  )}
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-xl font-medium text-espresso-900">
                      {drink.name}
                    </h3>
                    <span className="whitespace-nowrap font-display text-lg text-copper-600">
                      {drink.price}
                    </span>
                  </div>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
                    {drink.description}
                  </p>

                  <button
                    type="button"
                    className="mt-5 inline-flex w-fit items-center gap-2 rounded-full border border-espresso-800/15 px-4 py-2 text-sm font-semibold text-espresso-800 transition-all duration-300 hover:border-copper-500 hover:bg-copper-500 hover:text-cream"
                  >
                    <Plus size={15} />В заказ
                  </button>
                </div>
              </article>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
