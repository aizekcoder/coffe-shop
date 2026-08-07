import { Coffee, Instagram, Facebook, Send } from 'lucide-react';

const NAV_LINKS = [
  { label: 'Главная', href: '#hero' },
  { label: 'Меню', href: '#menu' },
  { label: 'О нас', href: '#about' },
  { label: 'Контакты', href: '#contact' },
];

const SOCIALS = [
  { label: 'Instagram', href: 'https://instagram.com', icon: Instagram },
  { label: 'Facebook', href: 'https://facebook.com', icon: Facebook },
  { label: 'Telegram', href: 'https://t.me', icon: Send },
];

export default function Footer() {
  return (
    <footer className="bg-espresso-900 text-cream/70">
      <div className="container-app grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-4 lg:py-20">
        <div className="sm:col-span-2 lg:col-span-1">
          <a href="#hero" className="flex items-center gap-2.5 text-cream">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-cream/10">
              <Coffee size={18} strokeWidth={2.25} />
            </span>
            <span className="font-display text-xl font-semibold tracking-wide">
              AMARO
            </span>
          </a>
          <p className="mt-4 max-w-xs text-sm leading-relaxed">
            Кофейня, где каждая чашка обжаривается с заботой о деталях —
            с 2019 года.
          </p>
        </div>

        <div>
          <h3 className="font-body text-sm font-semibold uppercase tracking-[0.2em] text-cream/50">
            Навигация
          </h3>
          <ul className="mt-5 space-y-3">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-sm transition-colors hover:text-cream"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-body text-sm font-semibold uppercase tracking-[0.2em] text-cream/50">
            Контакты
          </h3>
          <ul className="mt-5 space-y-3 text-sm">
            <li>ул. Покровка, 12, Москва</li>
            <li>
              <a
                href="tel:+74951234567"
                className="transition-colors hover:text-cream"
              >
                +7 (495) 123-45-67
              </a>
            </li>
            <li>Ежедневно, 8:00–22:00</li>
          </ul>
        </div>

        <div>
          <h3 className="font-body text-sm font-semibold uppercase tracking-[0.2em] text-cream/50">
            Мы в соцсетях
          </h3>
          <div className="mt-5 flex gap-3">
            {SOCIALS.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-cream/15 transition-all duration-300 hover:-translate-y-0.5 hover:border-copper-400 hover:text-copper-400"
              >
                <Icon size={17} />
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-cream/10">
        <div className="container-app flex flex-col items-center justify-between gap-3 py-6 text-xs text-cream/50 sm:flex-row">
          <p>© {new Date().getFullYear()} AMARO Coffee House. Все права защищены.</p>
          <p>Сделано с любовью к хорошему кофе.</p>
        </div>
      </div>
    </footer>
  );
}
