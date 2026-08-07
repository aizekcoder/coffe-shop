export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: string;
  image: string;
  tag?: string;
}

export const menuItems: MenuItem[] = [
  {
    id: 'cappuccino',
    name: 'Капучино',
    description: 'Двойной эспрессо, бархатная молочная пена и щепотка какао сверху.',
    price: '320 ₽',
    image:
      'https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&w=800&q=80',
    tag: 'Хит',
  },
  {
    id: 'flat-white',
    name: 'Flat White',
    description: 'Плотный микропенный напиток на двойном шоте — для тех, кто ценит крепость.',
    price: '340 ₽',
    image:
      'https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'latte',
    name: 'Латте',
    description: 'Мягкий баланс эспрессо и молока с нежной текстурой пены.',
    price: '310 ₽',
    image:
      'https://images.unsplash.com/photo-1587734195503-904fca47e0b9?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'espresso',
    name: 'Эспрессо',
    description: 'Концентрированный шот из свежеобжаренных зёрен собственной обжарки.',
    price: '220 ₽',
    image:
      'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'raf',
    name: 'Раф-кофе',
    description: 'Эспрессо, сливки и ванильный сахар, взбитые в единую шелковистую пену.',
    price: '360 ₽',
    image:
      'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=800&q=80',
    tag: 'Авторский',
  },
  {
    id: 'iced-latte',
    name: 'Айс-латте',
    description: 'Охлаждённый эспрессо с молоком на льду — освежает в жаркий день.',
    price: '330 ₽',
    image:
      'https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=800&q=80',
  },
];
