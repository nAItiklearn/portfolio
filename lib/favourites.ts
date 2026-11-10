export type Fav = {
  slug: string;
  title: string;
  year?: string;
  artist?: string;
  from?: string;
  href: string;
  image: string;
  spotifyId?: string;
};

/** Cover/poster path for a favourite, served from public/favs/. */

export const movies: Fav[] = [
  { slug: "the-perks-of-being-a-wallflower", title: "The Perks of Being a Wallflower", year: "2012", href: "https://letterboxd.com/film/the-perks-of-being-a-wallflower/", image: "/favs/the-perks-of-being-a-wallflower.webp" },
  { slug: "dead-poets-society", title: "Dead Poets Society", year: "1989", href: "https://letterboxd.com/film/dead-poets-society/", image: "/favs/dead-poets-society.webp" },
  { slug: "her", title: "Her", year: "2013", href: "https://letterboxd.com/film/her/", image: "/favs/her.webp" },
  { slug: "andhadhun", title: "Andhadhun", year: "2018", href: "https://letterboxd.com/film/andhadhun/", image: "/favs/andhadhun.webp" },
  { slug: "the-pursuit-of-happyness", title: "The Pursuit of Happyness", year: "2006", href: "https://letterboxd.com/film/the-pursuit-of-happyness/", image: "/favs/the-pursuit-of-happyness.webp" },
];

export const shows: Fav[] = [
  { slug: "how-i-met-your-mother", title: "How I Met Your Mother", year: "2005–2014", href: "https://www.imdb.com/title/tt0460649/", image: "/favs/how-i-met-your-mother.webp" },
];

export const songs: Fav[] = [
  { slug: "for-the-first-time", title: "For the First Time", artist: "Mac DeMarco", href: "https://open.spotify.com/track/2R4AlwtrrkMaRKojcTIzmL", image: "/favs/for-the-first-time.webp", spotifyId: "2R4AlwtrrkMaRKojcTIzmL" },
  { slug: "hold-me-in-your-arms", title: "Hold Me in Your Arms", artist: "Rick Astley", href: "https://open.spotify.com/track/6xHWf2SGMV8CM9F2Mg75uQ", image: "/favs/hold-me-in-your-arms.webp", spotifyId: "6xHWf2SGMV8CM9F2Mg75uQ" },
  { slug: "khat", title: "Khat", artist: "Navjot Ahuja", href: "https://open.spotify.com/track/3gixnmepHSsyAuho34rprN", image: "/favs/khat.webp", spotifyId: "3gixnmepHSsyAuho34rprN" },
  { slug: "double-decker-eyelashes", title: "Double Decker Eyelashes", artist: "Cornershop", href: "https://open.spotify.com/track/7a0ldtXayvWdM98FOIOe5c", image: "/favs/double-decker-eyelashes.webp", spotifyId: "7a0ldtXayvWdM98FOIOe5c" },
];

export const soundtracks: Fav[] = [
  { slug: "time-inception", title: "Time", artist: "Hans Zimmer", from: "Inception", href: "https://open.spotify.com/track/6ZFbXIJkuI1dVNWvzJzown", image: "/favs/time-inception.webp", spotifyId: "6ZFbXIJkuI1dVNWvzJzown" },
];
