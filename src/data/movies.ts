import neonDreamsPoster from '@/assets/poster-neon-dreams.jpg';
import stellarOdysseyPoster from '@/assets/poster-stellar-odyssey.jpg';
import midnightChasePoster from '@/assets/poster-midnight-chase.jpg';
import summerBreezePoster from '@/assets/poster-summer-breeze.jpg';
import echoesFearPoster from '@/assets/poster-echoes-fear.jpg';
import dragonsLegacyPoster from '@/assets/poster-dragons-legacy.jpg';

export interface Movie {
  id: number;
  title: string;
  genre: string;
  year: number;
  director: string;
  duration: string;
  rating: number;
  userRating?: number;
  description: string;
  poster: string;
  featured?: boolean;
}

export const movies: Movie[] = [
  {
    id: 1,
    title: "Neon Dreams",
    genre: "Sci-Fi",
    year: 2024,
    director: "Alex Chen",
    duration: "2h 18m",
    rating: 8.4,
    description: "In a cyberpunk future, a hacker discovers a conspiracy that threatens the digital world. A thrilling journey through neon-lit streets and virtual realities.",
    poster: neonDreamsPoster,
    featured: true
  },
  {
    id: 2,
    title: "Stellar Odyssey",
    genre: "Adventure",
    year: 2023,
    director: "Maria Rodriguez",
    duration: "2h 45m",
    rating: 9.1,
    description: "An epic space adventure following a crew's journey to discover new worlds and face unimaginable challenges in the depths of space.",
    poster: stellarOdysseyPoster,
    featured: true
  },
  {
    id: 3,
    title: "Midnight Chase",
    genre: "Thriller",
    year: 2024,
    director: "James Wilson",
    duration: "1h 52m",
    rating: 7.8,
    description: "A high-stakes thriller about a detective racing against time to catch a dangerous criminal through the dark streets of the city.",
    poster: midnightChasePoster
  },
  {
    id: 4,
    title: "Summer Breeze",
    genre: "Romance",
    year: 2023,
    director: "Emily Davis",
    duration: "1h 36m",
    rating: 7.2,
    description: "A heartwarming romantic comedy about two strangers who meet during a summer vacation and discover love in unexpected places.",
    poster: summerBreezePoster
  },
  {
    id: 5,
    title: "Echoes of Fear",
    genre: "Horror",
    year: 2024,
    director: "Robert Black",
    duration: "1h 48m",
    rating: 6.9,
    description: "A psychological horror film about a family that moves into a haunted house and must confront their deepest fears to survive.",
    poster: echoesFearPoster
  },
  {
    id: 6,
    title: "Dragon's Legacy",
    genre: "Fantasy",
    year: 2023,
    director: "Sarah Thompson",
    duration: "2h 32m",
    rating: 8.7,
    description: "A fantasy epic about a young hero who must master ancient magic to defeat an evil sorcerer and save the kingdom from darkness.",
    poster: dragonsLegacyPoster,
    featured: true
  }
];

export const genres = ["All", "Sci-Fi", "Adventure", "Thriller", "Romance", "Horror", "Fantasy"];