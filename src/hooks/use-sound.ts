"use client";

import { useState, useEffect, useCallback } from 'react';

export const useSound = (src: string, { volume = 1, playbackRate = 1 } = {}) => {
  const [audio, setAudio] = useState<HTMLAudioElement | null>(null);

  useEffect(() => {
    const audioInstance = new Audio(src);
    setAudio(audioInstance);
  }, [src]);

  useEffect(() => {
    if (audio) {
      audio.volume = volume;
      audio.playbackRate = playbackRate;
    }
  }, [audio, volume, playbackRate]);

  const play = useCallback(() => {
    if (audio) {
      audio.currentTime = 0;
      audio.play().catch(e => {
        // Silently catch the error to prevent console spam if the file is missing.
        // The user will need to upload the sound file for it to work.
        console.warn(`Could not play sound: ${src}. Please ensure the file exists.`);
      });
    }
  }, [audio, src]);

  return [play];
};
