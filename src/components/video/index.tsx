import { forwardRef, useImperativeHandle, useRef } from 'react';

import { IVideoProps, IVideoRef } from '@/components/video/types';
import { cn } from '@/lib/utils';

const Video = forwardRef<IVideoRef, IVideoProps>(
  ({ className, onBuffer, onPlaybackStateChanged, onProgressVideo, ...props }, ref) => {
    const internalRef = useRef<HTMLVideoElement>(null);

    useImperativeHandle(ref, () => ({
      buffered: internalRef.current?.buffered,
      pause() {
        internalRef.current?.pause();
      },
      resume() {
        internalRef.current?.play();
      },
      seek(e) {
        if (internalRef.current) internalRef.current.currentTime = e;
      },
      requestFullscreen() {
        internalRef.current?.requestFullscreen();
      },
      setPlaybackRate(rate: number) {
        if (internalRef.current) internalRef.current.playbackRate = rate;
        console.log('playbackRate', rate, internalRef.current);
      },
      setVolume(volume: number) {
        if (internalRef.current) internalRef.current.volume = volume;
      }
    }));

    return (
      <video
        ref={internalRef}
        {...props}
        playsInline
        className={cn('w-full h-full', className)}
        onWaiting={() => onBuffer?.({ isBuffering: true })}
        onPlay={() => {
          onPlaybackStateChanged?.({ isPlaying: true });
          onBuffer?.({ isBuffering: false });
        }}
        onPlaying={() => {
          onPlaybackStateChanged?.({ isPlaying: true });
          onBuffer?.({ isBuffering: false });
        }}
        onPause={() => {
          onPlaybackStateChanged?.({ isPlaying: false });
          onBuffer?.({ isBuffering: false });
        }}
        onTimeUpdate={(e) => {
          const { currentTime, duration } = e.currentTarget;
          onProgressVideo?.({ currentTime, seekableDuration: duration });
        }}
        onDurationChange={(e) => {
          const { currentTime, duration } = e.currentTarget;
          onProgressVideo?.({ currentTime, seekableDuration: duration });
        }}
      />
    );
  }
);

Video.displayName = 'Video';

export default Video;
