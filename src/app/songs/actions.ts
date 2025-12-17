
'use server';

import fs from 'fs/promises';
import path from 'path';

export interface Song {
  title: string;
  artist: string;
  src: string;
  artwork: string;
}

// A simple utility to capitalize strings.
const capitalize = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

// A simple utility to create a seed from a string for picsum photos
const createSeed = (str: string) => {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
        const char = str.charCodeAt(i);
        hash = (hash << 5) - hash + char;
        hash |= 0; // Convert to 32bit integer
    }
    return Math.abs(hash);
};


export async function getSongs(): Promise<Song[]> {
  const musicDir = path.join(process.cwd(), 'public/music');
  
  try {
    const files = await fs.readdir(musicDir);
    const mp3Files = files.filter((file) => file.endsWith('.mp3'));

    const songs = mp3Files.map((file) => {
      // Remove the .mp3 extension and split by '-'
      const parts = file.slice(0, -4).split('-').map(s => s.trim());
      
      let artist = "A.I. Artist"; // Default artist
      let title = parts.map(capitalize).join(' ');

      if (parts.length > 1) {
          artist = parts[0].split(' ')
            .map(capitalize)
            .join(' ');
          title = parts.slice(1).join(' ')
            .split(' ')
            .map(capitalize)
            .join(' ');
      }

      const seed = createSeed(file);

      return {
        title,
        artist,
        src: `/music/${file}`,
        artwork: `https://picsum.photos/seed/${seed}/400/400`,
      };
    });

    return songs;
  } catch (error) {
    console.error('Could not read music directory:', error);
    // If the directory doesn't exist or there's an error, return an empty array.
    return [];
  }
}
