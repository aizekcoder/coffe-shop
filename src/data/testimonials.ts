export interface Testimonial {
  id: string;
  name: string;
  role: string;
  quote: string;
  avatar: string;
  rating: number;
}

export const testimonials: Testimonial[] = [
  {
    id: 't1',
    name: 'Марина Соколова',
    role: 'Дизайнер',
    quote:
      'Прихожу сюда каждое утро уже полгода. Раф-кофе — как объятие в чашке, а бариста всегда помнят мой заказ.',
    avatar:
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80',
    rating: 5,
  },
  {
    id: 't2',
    name: 'Дмитрий Волков',
    role: 'Предприниматель',
    quote:
      'Провожу здесь встречи вместо офиса — атмосфера располагает к разговору, а кофе действительно на уровне.',
    avatar:
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
    rating: 5,
  },
  {
    id: 't3',
    name: 'Анна Ким',
    role: 'Фотограф',
    quote:
      'Обожаю интерьер и свет у окна — идеальное место для работы. Плюс лучший флэт-уайт в городе, без преувеличений.',
    avatar:
      'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=200&q=80',
    rating: 5,
  },
];
