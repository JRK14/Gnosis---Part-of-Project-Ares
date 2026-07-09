const fs = require('fs');
const path = require('path');

const genres = ['Lofi', 'Synthwave', 'Ambient', 'Acoustic', 'Jazz', 'Classical', 'Chillstep', 'Deep House', 'Indie', 'Post-Rock'];
const adjectives = ['Cosmic', 'Midnight', 'Golden', 'Fading', 'Infinite', 'Dreamy', 'Urban', 'Lost', 'Velvet', 'Electric', 'Rustic', 'Serene', 'Silent', 'Vibrant', 'Hazy', 'Neon', 'Echoing', 'Whispering', 'Floating', 'Drifting'];
const nouns = ['Dream', 'Horizon', 'Vibe', 'Echo', 'Journey', 'Rain', 'Shadow', 'Ocean', 'Forest', 'Stardust', 'Pathway', 'Breeze', 'Light', 'Reflection', 'Mirage', 'Memory', 'Symmetry', 'Solitude', 'Starlight', 'Warmth'];
const artists = ['Luna Eclipse', 'Aetheric', 'Sora', 'Nova Chill', 'Solaris Project', 'Dusty Decibels', 'Lofi Panda', 'The Quiet Critic', 'Echo Chamber', 'Hologram Kid', 'Sublime Frequency', 'Amber Glow', 'Nostalgia Club', 'Zenith', 'Daydreamer'];

const covers = [
    'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=400',
    'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=400',
    'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400',
    'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=400',
    'https://images.unsplash.com/photo-1518609878373-06d740f60d8b?w=400',
    'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=400',
    'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=400',
    'https://images.unsplash.com/photo-1487180142328-0c4e37023af5?w=400',
    'https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=400',
    'https://images.unsplash.com/photo-1498038432885-c6f3f1b912ee?w=400'
];

const songs = [];

for (let i = 1; i <= 10000; i++) {
    const adj = adjectives[i % adjectives.length];
    const noun = nouns[(i * 3) % nouns.length];
    const genre = genres[(i * 7) % genres.length];
    const artist = artists[(i * 11) % artists.length] + ` (Vol. ${Math.floor(i / 100) + 1})`;
    const title = `${adj} ${noun} #${i}`;
    const album = `${adj} Landscapes`;
    const cover = covers[i % covers.length];
    // SoundHelix has songs from 1 to 16
    const helixIndex = (i % 16) + 1;
    const src = `https://www.soundhelix.com/examples/mp3/SoundHelix-Song-${helixIndex}.mp3`;

    songs.push({
        title,
        artist,
        album,
        cover,
        src,
        genre
    });
}

const outputPath = path.join(__dirname, 'songs.json');
fs.writeFileSync(outputPath, JSON.stringify(songs, null, 2));
console.log(`Successfully generated 10,000 songs inside ${outputPath}`);
