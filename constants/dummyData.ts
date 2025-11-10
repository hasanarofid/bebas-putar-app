export interface Song {
  id: string;
  title: string;
  artist: string;
  album: string;
  duration: string;
  image: string;
}

export interface Playlist {
  id: string;
  title: string;
  description: string;
  image: string;
  songs: Song[];
  color: string;
}

export interface Mix {
  id: string;
  title: string;
  image: string;
  color: string;
  songs: Song[];
}

export const dummySongs: Song[] = [
  {
    id: '1',
    title: 'Coffee & Jazz',
    artist: 'Various Artists',
    album: 'Coffee & Jazz',
    duration: '2:34',
    image: 'https://images.unsplash.com/photo-1517487881594-2787fef5ebf7?w=400',
  },
  {
    id: '2',
    title: 'RELEASED',
    artist: 'Top New Songs',
    album: 'Latest Releases',
    duration: '3:45',
    image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400',
  },
  {
    id: '3',
    title: 'Anything Goes',
    artist: 'Various Artists',
    album: 'Anything Goes',
    duration: '4:12',
    image: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=400',
  },
  {
    id: '4',
    title: 'Anime OSTs',
    artist: 'Anime Soundtracks',
    album: 'Best of Anime',
    duration: '3:20',
    image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=400',
  },
  {
    id: '5',
    title: "Harry's House",
    artist: 'Harry Styles',
    album: "Harry's House",
    duration: '3:50',
    image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400',
  },
  {
    id: '6',
    title: 'Lo-Fi Beats',
    artist: 'Chill Vibes',
    album: 'Lo-Fi Collection',
    duration: '2:15',
    image: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=400',
  },
];

export const dummyPlaylists: Playlist[] = [
  {
    id: '1',
    title: 'Coffee & Jazz',
    description: 'Perfect for your morning coffee',
    image: 'https://images.unsplash.com/photo-1517487881594-2787fef5ebf7?w=400',
    color: '#8B4513',
    songs: dummySongs.slice(0, 3),
  },
  {
    id: '2',
    title: 'RELEASED',
    description: 'Top new songs this week',
    image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400',
    color: '#00D9FF',
    songs: dummySongs.slice(1, 4),
  },
  {
    id: '3',
    title: 'Anything Goes',
    description: 'A mix of everything',
    image: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=400',
    color: '#FF6B9D',
    songs: dummySongs.slice(2, 5),
  },
  {
    id: '4',
    title: 'Anime OSTs',
    description: 'Best anime soundtracks',
    image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=400',
    color: '#9B59B6',
    songs: dummySongs.slice(3, 6),
  },
  {
    id: '5',
    title: "Harry's House",
    description: 'Latest album',
    image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400',
    color: '#00FF88',
    songs: dummySongs.slice(4, 6),
  },
  {
    id: '6',
    title: 'Lo-Fi Beats',
    description: 'Chill and relax',
    image: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=400',
    color: '#FFB800',
    songs: dummySongs.slice(0, 2),
  },
];

export const dummyMixes: Mix[] = [
  {
    id: '1',
    title: 'Pop Mix',
    image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400',
    color: '#FF6B9D',
    songs: dummySongs.slice(0, 5),
  },
  {
    id: '2',
    title: 'Chill Mix',
    image: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=400',
    color: '#FFB800',
    songs: dummySongs.slice(1, 6),
  },
  {
    id: '3',
    title: 'Rock Mix',
    image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=400',
    color: '#00D9FF',
    songs: dummySongs.slice(2, 5),
  },
];

export const dummyRecentAlbums = [
  {
    id: '1',
    title: "Harry's House",
    artist: 'Harry Styles',
    image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400',
  },
  {
    id: '2',
    title: 'Retro Vibes',
    artist: 'Various Artists',
    image: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=400',
  },
];

