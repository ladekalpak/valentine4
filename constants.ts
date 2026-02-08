
import { ValentineDay } from './types';

export const VALENTINE_DAYS: ValentineDay[] = [
  {
    id: 'rose',
    name: 'Rose Day',
    date: 'February 7',
    icon: '🌹',
    description: 'The week starts with roses, a symbol of love and appreciation.',
    wishTemplate: 'Sending you a beautiful rose to say that you are the most special person in my life. Happy Rose Day, {name}!'
  },
  {
    id: 'propose',
    name: 'Propose Day',
    date: 'February 8',
    icon: '💍',
    description: 'A day for expressing your hidden feelings to your special someone.',
    wishTemplate: 'On this Propose Day, I want to say that my heart belongs to you forever. Will you be mine, {name}?'
  },
  {
    id: 'chocolate',
    name: 'Chocolate Day',
    date: 'February 9',
    icon: '🍫',
    description: 'Sweeten your bond with delicious chocolates and sweet moments.',
    wishTemplate: 'May your life be as sweet as these chocolates and our love grow deeper every day. Happy Chocolate Day, {name}!'
  },
  {
    id: 'teddy',
    name: 'Teddy Day',
    date: 'February 10',
    icon: '🧸',
    description: 'Gift a cute teddy to your partner for comfort and cuddles.',
    wishTemplate: 'Sending you a warm teddy hug to keep you company whenever I am not there. Happy Teddy Day, {name}!'
  },
  {
    id: 'promise',
    name: 'Promise Day',
    date: 'February 11',
    icon: '🤝',
    description: 'Make meaningful promises to show your commitment to each other.',
    wishTemplate: 'I promise to stand by you through every high and low, today and forever. Happy Promise Day, {name}!'
  },
  {
    id: 'hug',
    name: 'Hug Day',
    date: 'February 12',
    icon: '🤗',
    description: 'A warm embrace to melt away all worries and share comfort.',
    wishTemplate: 'Sending you a virtual hug that says everything words cannot express. Happy Hug Day, {name}!'
  },
  {
    id: 'kiss',
    name: 'Kiss Day',
    date: 'February 13',
    icon: '💋',
    description: 'Seal your love with a kiss and celebrate the intimacy you share.',
    wishTemplate: 'A kiss is a lovely trick designed by nature to stop speech when words become superfluous. Happy Kiss Day, {name}!'
  },
  {
    id: 'valentine',
    name: "Valentine's Day",
    date: 'February 14',
    icon: '❤️',
    description: 'The grand finale of the week, dedicated to pure love and romance.',
    wishTemplate: 'Happy Valentine’s Day, {name}! You make my world a better place just by being in it. I love you to the moon and back!'
  }
];

export const FALLBACK_QUOTES = [
  { text: "Love is not about how many days, months, or years you have been together. Love is about how much you love each other every single day.", author: "Unknown" },
  { text: "Where there is love there is life.", author: "Mahatma Gandhi" },
  { text: "The best thing to hold onto in life is each other.", author: "Audrey Hepburn" },
  { text: "You know you're in love when you can't fall asleep because reality is finally better than your dreams.", author: "Dr. Seuss" }
];
