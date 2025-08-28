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
  synopsis: string;
  poster: string;
  featured?: boolean;
  cast: string[];
  budget: string;
  boxOffice: string;
  writers: string[];
  producers: string[];
  cinematographer: string;
  musicComposer: string;
  language: string;
  country: string;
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
    synopsis: "In the year 2087, Neo-Tokyo has become a sprawling cyberpunk metropolis where reality and virtual worlds blend seamlessly. Kai Nakamura, a brilliant but disillusioned hacker, stumbles upon a massive conspiracy orchestrated by the mega-corporation Synth-Corp. As he delves deeper into the digital underworld, Kai discovers that the line between human consciousness and artificial intelligence has been deliberately blurred. With the help of Maya, a mysterious data-archaeologist, and Rex, a cybernetic street samurai, Kai must navigate through neon-lit streets, virtual reality landscapes, and corporate boardrooms to expose the truth before humanity loses its identity forever. The film explores themes of technological dependence, corporate control, and the preservation of human essence in an increasingly digital world.",
    poster: neonDreamsPoster,
    featured: true,
    cast: ["Ryan Gosling", "Zendaya", "Oscar Isaac", "Tilda Swinton", "John Cho", "Lupita Nyong'o"],
    budget: "$85 million",
    boxOffice: "$312 million",
    writers: ["Alex Chen", "Jordan Lee", "Samantha Park"],
    producers: ["Michael Bay", "Kathleen Kennedy", "Kevin Feige"],
    cinematographer: "Roger Deakins",
    musicComposer: "Hans Zimmer",
    language: "English",
    country: "USA"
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
    synopsis: "Captain Elena Vasquez leads the starship Endeavor on humanity's most ambitious mission: to explore the mysterious Kepler-442b, a potentially habitable exoplanet 1,200 light-years from Earth. The diverse crew includes Dr. Marcus Webb, a xenobiologist searching for extraterrestrial life; Lieutenant Commander Yuki Tanaka, a brilliant engineer; and Professor Dmitri Volkov, a theoretical physicist who believes the planet holds the key to faster-than-light travel. As they journey through uncharted space, the crew encounters ancient alien artifacts, hostile cosmic phenomena, and moral dilemmas that test their humanity. When they finally reach Kepler-442b, they discover that the planet is not uninhabited—and the indigenous species may hold the future of both civilizations in their hands. The film is a sweeping tale of exploration, sacrifice, and the boundless human spirit.",
    poster: stellarOdysseyPoster,
    featured: true,
    cast: ["Oscar Isaac", "Lupita Nyong'o", "Adam Driver", "Gina Rodriguez", "Brian Cox", "Thandiwe Newton"],
    budget: "$140 million",
    boxOffice: "$756 million",
    writers: ["Maria Rodriguez", "Christopher Nolan", "Emma Stone"],
    producers: ["Christopher Nolan", "Emma Thomas", "Lynda Obst"],
    cinematographer: "Hoyte van Hoytema",
    musicComposer: "Max Richter",
    language: "English",
    country: "USA"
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
    synopsis: "Detective Sarah Martinez has 12 hours to track down Vincent Kane, a brilliant psychopath who has escaped from maximum security prison and is hunting down the jury members who convicted him five years ago. Set against the rain-soaked streets of Chicago, the film follows Martinez as she pieces together Kane's twisted plan while battling her own demons from their previous encounter. With each hour that passes, Kane gets closer to his final target—Martinez's own sister, who served as the jury foreman. The cat-and-mouse game intensifies as both predator and pursuer navigate through the city's underbelly, from abandoned warehouses to high-end penthouses. Martinez must use every resource at her disposal, including unreliable informants and her estranged ex-partner, to stay one step ahead of a killer who seems to anticipate her every move.",
    poster: midnightChasePoster,
    cast: ["Charlize Theron", "Idris Elba", "John Bernthal", "Elisabeth Moss", "Michael Shannon", "Regina King"],
    budget: "$45 million",
    boxOffice: "$187 million",
    writers: ["James Wilson", "Taylor Sheridan", "Gillian Flynn"],
    producers: ["Charlize Theron", "David Fincher", "Scott Rudin"],
    cinematographer: "Jeff Cronenweth",
    musicComposer: "Trent Reznor",
    language: "English",
    country: "USA"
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
    synopsis: "Lily Chen, a workaholic marketing executive from New York, reluctantly takes her first vacation in five years to the charming coastal town of Millbrook. There, she meets Jake Sullivan, a laid-back local bookstore owner who has sworn off relationships after a painful divorce. When Lily's rental car breaks down outside Jake's shop, what starts as a simple favor turns into an unexpected adventure. As Lily extends her stay to help Jake save his bookstore from foreclosure, she discovers the joy of slowing down and appreciating life's simple pleasures. Meanwhile, Jake learns to open his heart again and dream beyond the confines of his small town. Set against the backdrop of summer festivals, beach picnics, and moonlit walks, their romance blooms despite the looming reality that Lily must eventually return to her life in the city. The film explores themes of work-life balance, second chances, and finding love when you least expect it.",
    poster: summerBreezePoster,
    cast: ["Emma Stone", "Ryan Reynolds", "Sandra Oh", "Nick Offerman", "Mindy Kaling", "Chris Evans"],
    budget: "$25 million",
    boxOffice: "$98 million",
    writers: ["Emily Davis", "Nancy Meyers", "Richard Curtis"],
    producers: ["Nancy Meyers", "Judd Apatow", "Nora Ephron"],
    cinematographer: "Janusz Kamiński",
    musicComposer: "Alexandre Desplat",
    language: "English",
    country: "USA"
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
    synopsis: "The Morrison family—David, a struggling writer; his wife Claire, a child psychologist; and their two children, 10-year-old Emma and 7-year-old Sam—move into the supposedly cursed Blackwood Manor, hoping for a fresh start after David's recent mental health struggles. The Gothic Victorian mansion, with its labyrinthine hallways and mysterious locked rooms, seems perfect for David's writing retreat. However, as the family settles in, they begin experiencing increasingly disturbing phenomena: whispers in the walls, shadows that move independently, and Emma's imaginary friend who knows things she shouldn't. Claire's professional skepticism crumbles as she realizes the house is forcing each family member to confront their suppressed traumas and deepest fears. As the supernatural activity escalates, the Morrisons discover that the house feeds on psychological pain and has trapped the souls of previous residents. To escape, they must face not only the malevolent spirits but also the dark secrets that brought them to the house in the first place.",
    poster: echoesFearPoster,
    cast: ["Toni Collette", "Oscar Isaac", "Jacob Tremblay", "Lupita Nyong'o", "Brian Cox", "Thomasin McKenzie"],
    budget: "$18 million",
    boxOffice: "$89 million",
    writers: ["Robert Black", "Ari Aster", "Jennifer Kent"],
    producers: ["Jason Blum", "James Wan", "Scott Derrickson"],
    cinematographer: "Mike Gioulakis",
    musicComposer: "Colin Stetson",
    language: "English",
    country: "USA"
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
    synopsis: "In the mystical realm of Eldoria, where dragons once soared freely across enchanted skies, young Aria Stormwind discovers she is the last of the Dragonborn—mortals blessed with the ability to communicate with and command dragons. When the malevolent sorcerer Malachar returns from his thousand-year banishment to reclaim his dark throne, Aria must embark on a perilous journey to master her inherited powers. Guided by Gandrick, an ancient wizard; accompanied by Finn, a roguish thief with a hidden noble past; and protected by Kira, a warrior princess from the desert kingdoms, Aria must find the three Lost Crystals of Vaelor before the lunar eclipse allows Malachar to summon his army of shadow demons. Along the way, she forms an unlikely bond with Ember, the last surviving dragon, whose own traumatic past mirrors Aria's journey of self-discovery. As kingdoms fall and hope dwindles, Aria must choose between saving herself and sacrificing everything to restore balance to a world on the brink of eternal darkness.",
    poster: dragonsLegacyPoster,
    featured: true,
    cast: ["Anya Taylor-Joy", "Tom Holland", "Cate Blanchett", "Michael Fassbender", "Zendaya", "Ian McKellen"],
    budget: "$180 million",
    boxOffice: "$892 million",
    writers: ["Sarah Thompson", "J.R.R. Tolkien Estate", "George R.R. Martin"],
    producers: ["Peter Jackson", "Kathleen Kennedy", "Kevin Feige"],
    cinematographer: "Dan Laustsen",
    musicComposer: "Howard Shore",
    language: "English",
    country: "New Zealand"
  }
];

export const genres = ["All", "Sci-Fi", "Adventure", "Thriller", "Romance", "Horror", "Fantasy"];