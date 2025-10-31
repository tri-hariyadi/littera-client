import { VideoHTMLAttributes } from 'react';

export interface IVideoProps extends VideoHTMLAttributes<Any> {
  className?: string;
  onBuffer?: (event: { isBuffering: boolean }) => void;
  onPlaybackStateChanged?: (event: { isPlaying: boolean }) => void;
  onProgressVideo?: (event: { currentTime: number; seekableDuration: number }) => void;
}

export interface IVideoRef {
  buffered?: TimeRanges;
  resume: () => void;
  pause: () => void;
  seek: (e: number) => void;
  requestFullscreen: () => void;
  setPlaybackRate: (rate: number) => void;
  setVolume: (volume: number) => void;
}
