import { ChangeEventHandler, FormEvent, useState } from 'react';
import { Clock, Mail, MapPin, Phone, Send, CheckCircle2 } from 'lucide-react';
import RevealOnScroll from '../components/RevealOnScroll';
import SectionHeading from '../components/SectionHeading';

const INFO_CARDS = [
  {
    icon: MapPin,
    title: 'Адрес',
    lines: ['ул. Покровка, 12', 'Москва, 101000'],
  },
  {
    icon: Clock,
    title: 'Часы работы',
    lines: ['Пн–Пт: 8:00–22:00', 'Сб–Вс: 9:00–23:00'],
  },
  {
    icon: Phone,
    title: 'Телефон',
    lines: ['+7 (495) 123-45-67'],
  },
];

export default function Contact() {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (
    field: keyof typeof formState,
  ): ChangeEventHandler<HTMLInputElement | HTMLTextAreaElement> => (event) => {
    setFormState((prev) => ({ ...prev, [field]: event.target.value }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    // This is a portfolio project — the form is intentionally client-side only.
    setIsSubmitted(true);
    setFormState({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact" className="section-padding bg-cream-dim">
      <div className="container-app">
        <SectionHeading
          eyebrow="Контакты"
          title="Заглядывайте в гости"
          description="Мы всегда рады новым лицам за нашей барной стойкой. Оставьте сообщение или приходите — адрес ниже."
        />

        <div className="mt-14 grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
          <div className="space-y-5">
            {INFO_CARDS.map(({ icon: Icon, title, lines }, index) => (
              <RevealOnScroll key={title} delay={index * 0.1}>
                <div className="flex items-start gap-4 rounded-2xl bg-cream-card p-5 shadow-card">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-espresso-800 text-cream">
                    <Icon size={18} />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-espresso-900">
                      {title}
                    </p>
                    {lines.map((line) => (
                      <p key={line} className="mt-0.5 text-sm text-muted">
                        {line}
                      </p>
                    ))}
                  </div>
                </div>
              </RevealOnScroll>
            ))}

            <RevealOnScroll delay={0.3}>
              <a
                href="https://maps.google.com/?q=Покровка 12 Москва"
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between rounded-2xl bg-espresso-800 p-5 text-cream shadow-card transition-all duration-300 hover:-translate-y-1 hover:bg-espresso-900"
              >
                <span className="text-sm font-semibold">
                  Открыть на карте
                </span>
                <MapPin size={18} />
              </a>
            </RevealOnScroll>
          </div>

          <RevealOnScroll delay={0.15}>
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl bg-cream-card p-7 shadow-card sm:p-9"
              aria-label="Форма обратной связи"
            >
              <h3 className="text-2xl text-espresso-900">Напишите нам</h3>
              <p className="mt-2 text-sm text-muted">
                Ответим в течение одного рабочего дня.
              </p>

              <div className="mt-7 space-y-5">
                <div>
                  <label
                    htmlFor="name"
                    className="mb-1.5 block text-sm font-medium text-espresso-800"
                  >
                    Имя
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={formState.name}
                    onChange={handleChange('name')}
                    placeholder="Как к вам обращаться"
                    className="w-full rounded-xl border border-espresso-800/15 bg-cream px-4 py-3 text-sm text-espresso-900 placeholder:text-muted/70 transition-colors focus:border-copper-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="mb-1.5 block text-sm font-medium text-espresso-800"
                  >
                    Email
                  </label>
                  <div className="relative">
                    <Mail
                      size={16}
                      className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted"
                    />
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={formState.email}
                      onChange={handleChange('email')}
                      placeholder="you@example.com"
                      className="w-full rounded-xl border border-espresso-800/15 bg-cream py-3 pl-11 pr-4 text-sm text-espresso-900 placeholder:text-muted/70 transition-colors focus:border-copper-500 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="mb-1.5 block text-sm font-medium text-espresso-800"
                  >
                    Сообщение
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={4}
                    value={formState.message}
                    onChange={handleChange('message')}
                    placeholder="Расскажите, чем можем помочь"
                    className="w-full resize-none rounded-xl border border-espresso-800/15 bg-cream px-4 py-3 text-sm text-espresso-900 placeholder:text-muted/70 transition-colors focus:border-copper-500 focus:outline-none"
                  />
                </div>

                <button type="submit" className="btn-primary w-full sm:w-auto">
                  {isSubmitted ? (
                    <>
                      <CheckCircle2 size={16} />
                      Отправлено
                    </>
                  ) : (
                    <>
                      <Send size={16} />
                      Отправить сообщение
                    </>
                  )}
                </button>

                {isSubmitted && (
                  <p role="status" className="text-sm text-copper-600">
                    Спасибо! Мы получили ваше сообщение и скоро ответим.
                  </p>
                )}
              </div>
            </form>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
}
