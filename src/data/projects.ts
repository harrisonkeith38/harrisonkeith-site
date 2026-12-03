// My Projects. Every project uses the same shape below, so every project page follows one framework.
// To add a project: copy the Crate entry, change the words, and drop images into src/assets/projects/.
//
// Wording rule: only say what is true and has been checked. Leave a field out rather than guess.
// Art: any "art" note names a graphic that still needs to be made (see the art prompts document);
// while the file is missing, a labelled placeholder shows on preview builds only and nothing shows on live builds.

export interface ArtNote {
  id: string; // the asset id in the art prompts document, such as "C1"
  label: string; // what the graphic shows
  size: string; // the size to deliver, such as "1200 x 750"
}

export interface Project {
  id: string;
  name: string;
  tagline: string; // one sentence: what it is
  kind: string; // a short label, such as "Music · Vinyl"
  status?: string; // leave out when it is simply built
  url?: string; // where to open it
  hero: { image: string; alt: string };
  origin: { title: string; text: string }; // why it exists, in your words
  process: {
    title: string;
    stages: { tag: string; title: string; question?: string; body: string }[]; // 3 or 4 stages read best
  };
  choices: { title: string; body: string; image?: string; art?: ArtNote }[]; // the design decisions worth showing
  features: { label: string; icon?: string; image?: string; art?: ArtNote }[]; // icon is a file name in src/assets/icons/; image is a file in src/assets/projects/; art marks a symbol still to be made
  screen?: { image: string; alt: string; caption?: string; phone?: string }; // phone is a second capture made for narrow screens // one large, readable screen of the real app
  gallery: { image: string; alt: string }[];
  interest?: { label: string; href: string }; // the interest it comes from
  hide?: ('gallery' | 'interest')[]; // sections kept in the data but not shown for now
}

export const projects: Project[] = [
  {
    id: 'crate',
    name: 'Crate',
    tagline: 'A vinyl-first recommendation system that keeps musical match, sound quality and collecting value separate.',
    kind: 'Music · Vinyl',
    url: 'https://crate-vinyl-shelf.harrisonkeith38.chatgpt.site/',
    hero: { image: 'crate/hero-h3.png', alt: 'A vinyl record seen close up, its grooves running off the edges, crossed by three wide bars in blue, yellow and red' },
    screen: { image: 'crate/screen-score.png', alt: 'The Crate screen titled Music Match weighting, with the heading "The score follows evidence, not hype." and five horizontal bars: song and album evidence 37%, artist relationship 18%, sonic-cluster connection 18%, full-album fit 20%, controlled discovery 7%.', caption: 'Music Match weighting, from the Crate app.', phone: 'crate/screen-score-phone.png' },
    origin: {
      title: 'Why I built it',
      text: 'I bought a record I loved and expected the vinyl to feel bigger, deeper and more alive. When it did not, I started separating musical fit, recording quality and the reasons a physical record is worth owning.',
    },
    process: {
      title: 'How Crate decides',
      stages: [
        { tag: 'Music Match', title: 'Read listening evidence', question: 'Will I love the music?', body: 'I use song, album, artist and full-listen signals to judge Music Match.' },
        { tag: 'Hi-Fi', title: 'Evaluate the recording', question: 'Will it reward focused listening?', body: 'I keep dynamics, imaging, low-end control, detail and side-to-side flow inside a separate Hi-Fi check.' },
        { tag: 'Physical Record', title: 'Check physical value', question: 'Is there a reason to own it?', body: 'I consider pressing confidence, useful variants and collection state without letting them replace musical fit.' },
        { tag: 'Shelf', title: 'Organize the shelf', body: 'I can place records in Collection or Wishlist views stored in the browser.' },
      ],
    },
    choices: [
      { title: 'Three checks that never blend', body: 'Match, sound quality and collectibility stay separate, so a shiny pressing can never fake a musical connection.', image: 'crate/choice-1-score.png' },
      { title: 'A profile that stays yours', body: 'Your profile lives in your browser, separate from the founder shelf and every other listener.', image: 'crate/choice-2-profile.png' },
      // Paused until the Collection/Wishlist decision and art exist:
      // { title: 'One shelf, two states', body: 'Records move between a Collection and a Wishlist, so a recommendation can turn into a decision.', art: { id: 'C3', label: 'Two shelves: owned and wanted', size: '1200 x 750' } },
    ],
    features: [
      { label: 'Daily Spotlight', image: 'crate/d1-daily-spotlight.svg' },
      { label: 'Genre filtering', image: 'crate/d2-genre-filtering.svg' },
      { label: 'Shelf sorting', image: 'crate/d3-shelf-sorting.svg' },
      { label: 'Personal collection', image: 'crate/d4-personal-collection.svg' },
      { label: 'Wishlist', image: 'crate/d5-wishlist.svg' },
      { label: 'Browser-local profile', image: 'crate/d6-browser-local-profile.svg' },
    ],
    gallery: [
      { image: 'crate-score.webp', alt: 'Crate scoring a record on separate checks' },
      { image: 'crate-about.webp', alt: 'Crate about screen' },
      { image: 'crate-profile.webp', alt: 'Crate profile screen: your profile stays in this browser' },
    ],
    interest: { label: 'Bluegrass and vinyl', href: '/interests' },
    hide: ['gallery', 'interest'], // paused for now; delete this line to bring both back
  },
];
