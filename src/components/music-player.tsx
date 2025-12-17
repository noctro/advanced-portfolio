
'use client';

import React, { useState, useRef, useEffect } from 'react';
import {
  Music,
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
  X,
  ListMusic,
  Loader,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { cn } from '@/lib/utils';
import Image from 'next/image';
import type { Song } from '@/app/songs/actions';
import { getSongs } from '@/app/songs/actions';
import ElasticSlider from './ui/elastic-slider';

export function MusicPlayer() {
  const [songs, setSongs] = useState<Song[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [currentSongIndex, setCurrentSongIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.7);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);
  const hasInteracted = useRef(false);

  useEffect(() => {
    async function fetchSongs() {
      try {
        const fetchedSongs = await getSongs();
        if (fetchedSongs.length > 0) {
            setSongs(fetchedSongs);
        }
      } catch (error) {
        console.error('Failed to fetch songs:', error);
      } finally {
        setIsLoading(false);
      }
    }
    fetchSongs();
  }, []);

  const currentSong = songs[currentSongIndex];

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !currentSong) return;

    const setAudioData = () => {
      if(audio.duration !== Infinity) {
        setDuration(audio.duration);
      }
    };

    const setAudioTime = () => {
      setProgress(audio.currentTime);
    };

    const handleEnded = () => {
      handleNext();
    };

    audio.addEventListener('loadeddata', setAudioData);
    audio.addEventListener('durationchange', setAudioData);
    audio.addEventListener('timeupdate', setAudioTime);
    audio.addEventListener('ended', handleEnded);

    if (isPlaying) {
      audio.play().catch(e => console.error("Playback failed on song change", e));
    }

    return () => {
      audio.removeEventListener('loadeddata', setAudioData);
      audio.removeEventListener('durationchange', setAudioData);
      audio.removeEventListener('timeupdate', setAudioTime);
      audio.removeEventListener('ended', handleEnded);
    };
  }, [currentSongIndex, songs, isPlaying]);
  
  useEffect(() => {
    if (audioRef.current) {
        audioRef.current.volume = isMuted ? 0 : volume;
    }
  }, [volume, isMuted])

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !currentSong) return;
  
    if (isPlaying && audio.readyState >= 3) {
      const playPromise = audio.play();
      if (playPromise !== undefined) {
        playPromise.catch(error => {
          console.error("Playback failed:", error);
          setIsPlaying(false);
        });
      }
    } else {
      audio.pause();
    }
  }, [isPlaying, currentSong]);

  const handlePlayPause = () => {
    if (songs.length === 0) return;
    setIsPlaying(!isPlaying);
  };

  const handleNext = () => {
    if (songs.length === 0) return;
    setCurrentSongIndex((prevIndex) => (prevIndex + 1) % songs.length);
    setIsPlaying(true);
  };

  const handlePrev = () => {
    if (songs.length === 0) return;
    setCurrentSongIndex((prevIndex) => (prevIndex - 1 + songs.length) % songs.length);
    setIsPlaying(true);
  };

  const handleVolumeChange = (newVolume: number) => {
    setVolume(newVolume / 100);
    if(newVolume === 0) setIsMuted(true);
    else setIsMuted(false);
  };

  const handleMuteToggle = () => {
    setIsMuted(!isMuted);
  }

  const handleProgressChange = (value: number) => {
    if (audioRef.current) {
      audioRef.current.currentTime = value;
      setProgress(value);
    }
  };
  
  const handleSongSelect = (index: number) => {
    setCurrentSongIndex(index);
    setIsPlaying(true);
  };

  const formatTime = (timeInSeconds: number) => {
    if (isNaN(timeInSeconds)) return "0:00";
    const minutes = Math.floor(timeInSeconds / 60);
    const seconds = Math.floor(timeInSeconds % 60);
    return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
  };

  const handleOpenChange = (open: boolean) => {
    setIsDialogOpen(open);
    if (open && !hasInteracted.current) {
      hasInteracted.current = true;
      if (songs.length > 0 && !isPlaying) {
        setIsPlaying(true);
      }
    }
    if (!open) {
      setIsPlaying(false);
    }
  };

  return (
    <Dialog open={isDialogOpen} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        <Button
          variant="default"
          size="icon"
          className="fixed bottom-8 left-8 z-50 rounded-full shadow-lg h-14 w-14"
          aria-label="Open Music Player"
        >
          <Music className="h-6 w-6" />
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-md p-0 sm:rounded-lg sm:bottom-auto sm:left-auto sm:right-auto sm:top-1/2 w-full fixed bottom-0 left-0 right-0 transform-none sm:-translate-x-1/2 sm:-translate-y-1/2">
        <DialogHeader className="p-4 z-10">
           <DialogTitle className="sr-only">Music Player</DialogTitle>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => handleOpenChange(false)}
            className="absolute top-2 right-2 h-8 w-8 text-white/80 hover:text-white bg-black/20 hover:bg-black/40"
          >
            <X className="h-4 w-4" />
            <span className="sr-only">Close</span>
          </Button>
        </DialogHeader>
        <div className="relative">
            <div className="aspect-square w-full overflow-hidden sm:rounded-t-lg">
                <Image 
                    src={currentSong?.artwork || 'https://picsum.photos/seed/placeholder/400/400'} 
                    alt={`Artwork for ${currentSong?.title || 'No song selected'}`} 
                    fill
                    className="object-cover"
                    data-ai-hint="music album cover"
                />
                <div className="absolute inset-0 bg-black/40" />
            </div>
            <div className="absolute bottom-4 left-4 text-white">
                <p className="text-sm text-white/80">Now Playing</p>
                <h2 className="text-xl font-bold">{currentSong?.title || '---'}</h2>
                <h3 className="text-md">{currentSong?.artist || '---'}</h3>
            </div>
        </div>
        
        <div className="p-6 space-y-4">
            <div className="space-y-2">
                <ElasticSlider 
                    value={progress}
                    maxValue={duration || 100}
                    onChange={handleProgressChange}
                    className="w-full"
                    leftIcon={<span className="text-xs">{formatTime(progress)}</span>}
                    rightIcon={<span className="text-xs">{formatTime(duration)}</span>}
                    aria-label="Song progress"
                />
            </div>

            <div className="flex items-center justify-center gap-4">
                <Button variant="ghost" size="icon" onClick={handlePrev} className="h-12 w-12" disabled={songs.length === 0}>
                    <SkipBack className="h-6 w-6" />
                </Button>
                <Button variant="default" size="icon" onClick={handlePlayPause} className="h-16 w-16 rounded-full" disabled={songs.length === 0}>
                    {isPlaying ? <Pause className="h-8 w-8" /> : <Play className="h-8 w-8" />}
                </Button>
                <Button variant="ghost" size="icon" onClick={handleNext} className="h-12 w-12" disabled={songs.length === 0}>
                    <SkipForward className="h-6 w-6" />
                </Button>
            </div>
            
             <div className="flex items-center gap-2 px-4">
                <Button variant="ghost" size="icon" onClick={handleMuteToggle}>
                    {isMuted ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
                </Button>
                <ElasticSlider
                    value={isMuted ? 0 : volume * 100}
                    maxValue={100}
                    onChange={handleVolumeChange}
                    className="w-full"
                    aria-label="Volume control"
                />
            </div>
        </div>

        <div className="max-h-48 overflow-y-auto border-t p-4">
             <h4 className="font-headline text-sm font-semibold mb-2 flex items-center gap-2"><ListMusic className="h-4 w-4" /> Playlist</h4>
             {isLoading ? (
                <div className="flex items-center justify-center p-4">
                    <Loader className="h-6 w-6 animate-spin" />
                </div>
             ) : songs.length > 0 ? (
                <ul className="space-y-1">
                    {songs.map((song, index) => (
                        <li key={index}>
                            <button 
                                onClick={() => handleSongSelect(index)} 
                                className={cn(
                                    "w-full text-left p-2 rounded-md transition-colors text-sm",
                                    index === currentSongIndex ? "bg-primary/10 text-primary" : "hover:bg-accent"
                                )}
                            >
                            <span className="font-medium">{song.title}</span>
                            <span className="text-muted-foreground ml-2">- {song.artist}</span>
                            </button>
                        </li>
                    ))}
                </ul>
             ) : (
                <p className="text-sm text-muted-foreground text-center p-4">No songs found in `public/music`.</p>
             )}
        </div>

        {currentSong && <audio ref={audioRef} src={currentSong.src} />}
      </DialogContent>
    </Dialog>
  );
}
