import { forwardRef, ReactNode, useImperativeHandle, useLayoutEffect, useRef, useState } from 'react';

import { Check, FileVideo, Maximize, Pause, Play, Trash2, Volume2 } from 'lucide-react';

import { Button, Popover, Show } from '@/components';
import SeekBar from '@/components/editor-text/custom-blots/seek-bar';
import Video from '@/components/video';
import { IVideoRef } from '@/components/video/types';

interface IVideoEmbedProps {
  fileName?: string;
  fileSize?: number;
  onDelete?: () => void;
}

export interface IVideoEmbedRef {
  updateProgress: (percent: number, time: number, url?: string) => void;
}

const VideoEmbed = forwardRef<IVideoEmbedRef, IVideoEmbedProps>(({ fileName, fileSize, onDelete }, ref) => {
  const textArea = useRef<HTMLTextAreaElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const textBar = useRef<HTMLSpanElement>(null);
  const [showPlaceHolder, setShowPlaceHolder] = useState(true);
  const [videoUrl, setVideoUrl] = useState('');

  const containerRef = useRef<HTMLDivElement>(null);
  const controllerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<IVideoRef>(null);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [buffering, setBuffering] = useState(true);
  const [isPlaying, setIsPlaying] = useState(false);
  const [playbackRate, setPlaybackRate] = useState(1);
  const [volume, setVolume] = useState(1);

  const onPlay = () => {
    setIsPlaying((v) => {
      if (!v) videoRef.current?.resume();
      else videoRef.current?.pause();
      return !v;
    });
  };

  const handleOnPause = (e: { isPlaying: boolean }) => {
    setIsPlaying(e.isPlaying);
  };

  const handleSeek = (time: number) => {
    videoRef.current?.seek(time);
  };

  const formatTime = (seconds: number): string => {
    if (isNaN(seconds)) return '00:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  const handleSpeed = (value: number) => {
    if (videoRef.current) videoRef.current.setPlaybackRate(value);
    setPlaybackRate(value);
  };

  const handleVolume = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseFloat(e.target.value);
    videoRef.current?.setVolume(value);
    setVolume(value);
  };

  const handleFullscreen = () => {
    if (document.fullscreenElement) return document.exitFullscreen();
    containerRef.current?.requestFullscreen();
  };

  const updateProgress = (percent: number, time: number, url?: string) => {
    requestAnimationFrame(() => bar.current && (bar.current.style.width = `${percent}%`));
    requestAnimationFrame(() => {
      if (time < 60 && textBar.current) {
        textBar.current.innerText = 'Uploading video... Less than 1 minute left';
      } else if (textBar.current) {
        textBar.current.innerText = `Uploading video... Done in ${Math.ceil(time / 60)} minute left`;
      }
    });

    if (document.activeElement === textArea.current) {
      requestAnimationFrame(() => {
        textArea.current?.blur();
        textArea.current?.focus();
      });
    }

    if (percent === 100) {
      setShowPlaceHolder(false);
      setVideoUrl(url || '');
    }
  };

  useImperativeHandle(ref, () => ({
    updateProgress
  }));

  useLayoutEffect(() => {
    const stopKeyHandler = (e: KeyboardEvent) => e.stopPropagation();
    textArea.current?.addEventListener('keydown', stopKeyHandler);

    return () => textArea.current?.removeEventListener('keydown', stopKeyHandler);
  }, []);

  const controlButton = (label: ReactNode, onClick?: () => void) => (
    <Button variant="text" className="[&>*]:w-5 [&>*]:h-5 [&>*]:dark:text-white" onClick={onClick}>
      {label}
    </Button>
  );

  return (
    <>
      <Show>
        <Show.When isTrue={showPlaceHolder}>
          <div className="border-1 border-dashed border-neutral-400 px-10 py-10 bg-[#F7FAFD] rounded flex flex-col justify-center items-center gap-18">
            <div className="flex flex-col justify-center items-center gap-2 mt-18">
              <FileVideo className="w-12 h-12 text-[#9DB88F]" />
              <span contentEditable={false} className="text-[#636465] font-bold text-sm">
                {fileName}
              </span>
              <span contentEditable={false} className="text-neutral-400 text-sm">
                {(parseInt(String(fileSize) || '0', 10) / (1024 * 1024)).toFixed(2)} MB
              </span>
            </div>

            <div className="flex flex-col justify-center items-center gap-3 w-full">
              <span ref={textBar} contentEditable={false} className="text-[#636465] text-xs">
                Uploading video
              </span>
              <div className="h-[6px] max-w-[400px] w-full rounded-full overflow-hidden bg-[#E1E4E6]">
                <div
                  ref={bar}
                  className="progress-bar w-0 transition-all duration-300 ease-linear bg-[#57677A] h-[6px]"
                ></div>
              </div>
            </div>
          </div>
        </Show.When>
        <Show.Else>
          <div ref={containerRef} className="w-full max-w-full h-auto relative aspect-video bg-black">
            <Video
              ref={videoRef}
              src={videoUrl}
              loop
              onPlaybackStateChanged={handleOnPause}
              onProgressVideo={(e) => {
                setProgress(e.currentTime);
                setDuration(e.seekableDuration);
              }}
              onBuffer={(e) => setBuffering(e.isBuffering)}
              // onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
            />
            <div
              ref={controllerRef}
              className="absolute inset-0 flex flex-col justify-between opacity-0"
              // onMouseDown={onPlay}
              onMouseEnter={() => controllerRef.current?.classList.replace('opacity-0', 'opacity-100')}
              onMouseLeave={() => {
                setTimeout(() => controllerRef.current?.classList.replace('opacity-100', 'opacity-0'), 3000);
              }}
            >
              <div className="self-end mt-4 mr-4">
                <Popover placement="bottom" content="Delete Video" className="bg-zinc-300 text-black">
                  <Button
                    className="rounded-full p-2.5 bg-black/40 hover:bg-black/70 hover:cursor-pointer"
                    onClick={onDelete}
                  >
                    <Trash2 className="w-5 h-5 text-white" />
                  </Button>
                </Popover>
              </div>
              <div className="flex justify-between items-center gap-5 px-3 py-4">
                {controlButton(
                  isPlaying ? <Pause strokeWidth={2} /> : <Play fill="currentColor" stroke="none" />,
                  onPlay
                )}
                <SeekBar
                  currentTime={progress}
                  duration={duration}
                  buffered={videoRef.current?.buffered ?? null}
                  onSeek={handleSeek}
                />
                <span className="text-white font-medium text-sm">{formatTime(duration - progress)}</span>
                {controlButton(
                  <Popover
                    placement="top"
                    className="bg-transparent px-0 py-0"
                    content={
                      <div className="backdrop-blur-sm bg-black-1/2 border-1 border-zinc-700 rounded flex flex-col justify-center items-center overflow-hidden">
                        <span className="text-xs mx-4 my-2">Playback speed</span>
                        <div
                          role="button"
                          onClick={() => handleSpeed(0.5)}
                          className="flex gap-2 px-4 py-2 w-full text-left hover:cursor-pointer hover:bg-neutral-600"
                        >
                          <div className="h-4 w-4">
                            {playbackRate === 0.5 && <Check className="h-4 w-4 text-white" />}
                          </div>
                          0.5x
                        </div>
                        <div
                          role="button"
                          onClick={() => handleSpeed(0.75)}
                          className="flex gap-2 px-4 py-2 w-full text-left hover:cursor-pointer hover:bg-neutral-600"
                        >
                          <div className="h-4 w-4">
                            {playbackRate === 0.75 && <Check className="h-4 w-4 text-white" />}
                          </div>
                          0.75x
                        </div>
                        <div
                          role="button"
                          onClick={() => handleSpeed(1)}
                          className="flex gap-2 px-4 py-2 w-full text-left hover:cursor-pointer hover:bg-neutral-600"
                        >
                          <div className="h-4 w-4">
                            {playbackRate === 1 && <Check className="h-4 w-4 text-white" />}
                          </div>
                          1x
                        </div>
                        <div
                          role="button"
                          onClick={() => handleSpeed(1.25)}
                          className="flex gap-2 px-4 py-2 w-full text-left hover:cursor-pointer hover:bg-neutral-600"
                        >
                          <div className="h-4 w-4">
                            {playbackRate === 1.25 && <Check className="h-4 w-4 text-white" />}
                          </div>
                          1.25x
                        </div>
                        <div
                          role="button"
                          onClick={() => handleSpeed(1.5)}
                          className="flex gap-2 px-4 py-2 w-full text-left hover:cursor-pointer hover:bg-neutral-600"
                        >
                          <div className="h-4 w-4">
                            {playbackRate === 1.5 && <Check className="h-4 w-4 text-white" />}
                          </div>
                          1.5x
                        </div>
                        <div
                          role="button"
                          onClick={() => handleSpeed(1.75)}
                          className="flex gap-2 px-4 py-2 w-full text-left hover:cursor-pointer hover:bg-neutral-600"
                        >
                          <div className="h-4 w-4">
                            {playbackRate === 1.75 && <Check className="h-4 w-4 text-white" />}
                          </div>
                          1.75x
                        </div>
                        <div
                          role="button"
                          onClick={() => handleSpeed(2)}
                          className="flex gap-2 px-4 py-2 w-full text-left hover:cursor-pointer hover:bg-neutral-600"
                        >
                          <div className="h-4 w-4">
                            {playbackRate === 2 && <Check className="h-4 w-4 text-white" />}
                          </div>
                          2x
                        </div>
                      </div>
                    }
                  >
                    <span className="font-bold text-sm flex gap-1">
                      <span>{playbackRate}</span> <span>X</span>
                    </span>
                  </Popover>
                )}
                {controlButton(
                  <Popover
                    placement="top"
                    className="bg-transparent transform -rotate-90 border-0 dark:border-0 border-transparent relative"
                    content={
                      <div className="backdrop-blur-sm bg-black-1/2 px-4 py-3 border-1 border-zinc-700 rounded flex flex-col justify-center items-center absolute -bottom-2.5 left-1/2">
                        <input
                          type="range"
                          min={0}
                          max={1}
                          step={0.01}
                          value={volume}
                          onChange={(e) => handleVolume(e)}
                          className="w-24 h-2 bg-blue-primary cursor-pointer"
                        />
                      </div>
                    }
                  >
                    <Volume2 strokeWidth={3} />
                  </Popover>
                )}
                {controlButton(<Maximize strokeWidth={2} />, handleFullscreen)}
              </div>
            </div>
          </div>
        </Show.Else>
      </Show>

      <figcaption contentEditable={false} className="video-caption mt-4">
        <textarea
          ref={textArea}
          placeholder="Add a caption (optional)"
          className="text-center w-full focus:outline-none focus:ring-0 focus:border-none text-sm dark:placeholder-zinc-400 dark:text-white resize-none"
        ></textarea>
      </figcaption>
    </>
  );
});

VideoEmbed.displayName = 'VideoEmbed';

export default VideoEmbed;
