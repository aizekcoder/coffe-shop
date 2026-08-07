import { Leaf, Timer, Users } from 'lucide-react';
import RevealOnScroll from '../components/RevealOnScroll';
import SectionHeading from '../components/SectionHeading';

const FEATURES = [
  {
    icon: Leaf,
    title: 'Только свежая обжарка',
    description:
      'Обжариваем зёрна каждую неделю в собственной обжарочной — партиями не более 15 кг.',
  },
  {
    icon: Timer,
    title: 'Без спешки',
    description:
      'Каждый напиток готовится вручную по таймеру — мы не жертвуем вкусом ради скорости.',
  },
  {
    icon: Users,
    title: 'Своя команда бариста',
    description:
      'Наши бариста проходят обучение у чемпионов Coffee Masters и любят своё дело.',
  },
];

export default function About() {
  return (
    <section id="about" className="section-padding relative bg-cream">
      <div className="container-app grid gap-16 lg:grid-cols-2 lg:gap-12">
        <div>
          <SectionHeading
            eyebrow="Наша история"
            title="Начиналось с одной турки на крыше"
            description="В 2019 году мы варили кофе для друзей на крыше старого дома в центре — без вывески, без меню, просто потому что любили сам процесс. Сегодня AMARO — это пространство, куда возвращаются за атмосферой, а не только за чашкой эспрессо."
          />

          <div className="mt-10 grid grid-cols-3 gap-4 sm:gap-6">
            {[
              { value: '5+', label: 'лет истории' },
              { value: '20', label: 'сортов кофе' },
              { value: '1000+', label: 'гостей в месяц' },
            ].map((stat, index) => (
              <RevealOnScroll
                key={stat.label}
                delay={index * 0.1}
                className="rounded-2xl bg-cream-card p-5 text-center shadow-card"
              >
                <p className="font-display text-3xl text-copper-600 sm:text-4xl">
                  {stat.value}
                </p>
                <p className="mt-2 text-xs leading-snug text-muted sm:text-sm">
                  {stat.label}
                </p>
              </RevealOnScroll>
            ))}
          </div>
        </div>

        <div className="space-y-5">
          {FEATURES.map(({ icon: Icon, title, description }, index) => (
            <RevealOnScroll key={title} delay={index * 0.12}>
              <div className="group flex gap-5 rounded-2xl border border-espresso-800/8 bg-cream-card p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lift">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-espresso-800 text-cream transition-colors duration-300 group-hover:bg-copper-500">
                  <Icon size={20} strokeWidth={2} />
                </div>
                <div>
                  <h3 className="text-xl font-medium text-espresso-900">
                    {title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {description}
                  </p>
                </div>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
