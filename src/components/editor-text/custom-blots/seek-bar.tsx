import { MouseEvent as ReactMouseEvent, useLayoutEffect, useRef, useState } from 'react';

interface SeekBarProps {
  currentTime: number;
  duration: number;
  buffered: TimeRanges | null;
  onSeek: (time: number) => void;
}

export default function SeekBar({ currentTime, duration, buffered, onSeek }: SeekBarProps) {
  const barRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const playProgressRef = useRef<HTMLDivElement>(null);
  const thumbRef = useRef<HTMLDivElement>(null);

  // convert buffered to % biar bisa digambar
  const bufferedPercent = (() => {
    if (!buffered || duration === 0) return 0;
    try {
      const end = buffered.end(buffered.length - 1);
      return (end / duration) * 100;
    } catch {
      return 0;
    }
  })();

  useLayoutEffect(() => {
    if (!isDragging && duration > 0) {
      updateUI(currentTime / duration);
    } else if (!isDragging) {
      updateUI(0);
    }
  }, [isDragging, currentTime, duration]);

  const updateUI = (pos: number) => {
    if (playProgressRef.current) playProgressRef.current.style.width = `${pos * 100}%`;
    if (thumbRef.current) thumbRef.current.style.left = `calc(${pos * 100}% - 6px)`;
  };

  const handleSeek = (e: ReactMouseEvent<HTMLDivElement, MouseEvent>) => {
    if (!barRef.current || duration === 0) return;
    const rect = barRef.current.getBoundingClientRect();
    const pos = (e.clientX - rect.left) / rect.width;
    const time = pos * duration;
    updateUI(pos);
    onSeek(time);
  };

  const handleDragStart = (e: ReactMouseEvent<HTMLDivElement, MouseEvent>) => {
    setIsDragging(true);
    handleDrag(e);
  };

  const handleDrag = (e: ReactMouseEvent<HTMLDivElement, MouseEvent>) => {
    console.log('handle-drag');
    if (!barRef.current || duration === 0) return;
    const rect = barRef.current.getBoundingClientRect();
    let pos = (e.clientX - rect.left) / rect.width;
    pos = Math.max(0, Math.min(1, pos)); // clamp
    updateUI(pos);
    onSeek(pos * duration);
  };

  const handleDragEnd = (e: ReactMouseEvent<HTMLDivElement, MouseEvent>) => {
    setIsDragging(false);
    if (!barRef.current || duration === 0) return;
    const rect = barRef.current.getBoundingClientRect();
    let pos = (e.clientX - rect.left) / rect.width;
    pos = Math.max(0, Math.min(1, pos));
    const time = pos * duration;
    updateUI(pos);
    onSeek(time);
  };

  return (
    <div ref={barRef} className="relative w-full cursor-pointer group" onClick={handleSeek}>
      {/* background */}
      <div className="h-0.5 bg-gray-700 rounded group-hover:h-2 transition-all duration-200 ease-in-out relative">
        {/* loaded progress */}
        <div
          onMouseDown={handleDragStart}
          className="absolute left-0 top-0 h-full bg-gray-400 rounded"
          style={{ width: `${bufferedPercent}%` }}
        />
        {/* played progress */}
        <div
          ref={playProgressRef}
          onMouseDown={handleDragStart}
          className="absolute left-0 top-0 h-full bg-red-500 rounded"
        />
      </div>

      {/* thumb */}
      <div ref={thumbRef} className="absolute top-1/2 -translate-y-1/2" onMouseDown={handleDragStart}>
        <div className="w-4 h-4 rounded-full bg-white shadow opacity-0 group-hover:opacity-100 transition-opacity" />
      </div>

      {/* drag overlay */}
      {isDragging && <div className="fixed inset-0" onMouseMove={handleDrag} onMouseUp={handleDragEnd} />}
    </div>
  );
}
