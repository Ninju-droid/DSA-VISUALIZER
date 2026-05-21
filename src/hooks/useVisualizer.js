import { useState, useCallback, useEffect } from 'react';

export function useVisualizer(buildFrames, algorithm, initialParams = {}) {
  const [speed, setSpeed] = useState(50);
  const [isPlaying, setIsPlaying] = useState(false);
  const [frames, setFrames] = useState([]);
  const [frameIndex, setFrameIndex] = useState(0);

  const resetPlayback = useCallback((newFrames) => {
    setFrames(newFrames);
    setFrameIndex(0);
    setIsPlaying(false);
  }, []);

  const nextStep = useCallback(() => {
    setFrameIndex((current) => {
      if (current >= frames.length - 2) {
        setIsPlaying(false);
      }
      return Math.min(current + 1, frames.length - 1);
    });
  }, [frames.length]);

  const previousStep = useCallback(() => {
    setIsPlaying(false);
    setFrameIndex((current) => Math.max(current - 1, 0));
  }, []);

  const togglePlay = useCallback(() => {
    if (frameIndex >= frames.length - 1) {
      setFrameIndex(0);
      setIsPlaying(true);
    } else {
      setIsPlaying((prev) => !prev);
    }
  }, [frameIndex, frames.length]);

  useEffect(() => {
    if (!isPlaying || frameIndex >= frames.length - 1) {
      setIsPlaying(false);
      return undefined;
    }

    const baseSpeed = initialParams.baseSpeed || 1000;
    const speedMultiplier = initialParams.speedMultiplier || 10;
    const intervalId = setInterval(nextStep, Math.max(10, baseSpeed - (speed - 1) * speedMultiplier));
    
    return () => clearInterval(intervalId);
  }, [isPlaying, frameIndex, frames.length, nextStep, speed, initialParams.baseSpeed, initialParams.speedMultiplier]);

  const frame = frames[frameIndex] || (frames.length > 0 ? frames[0] : null);
  const isFirstFrame = frameIndex === 0;
  const isLastFrame = frameIndex >= frames.length - 1;

  return {
    speed,
    setSpeed,
    isPlaying,
    setIsPlaying,
    frameIndex,
    setFrameIndex,
    frames,
    setFrames,
    frame,
    isFirstFrame,
    isLastFrame,
    nextStep,
    previousStep,
    togglePlay,
    resetPlayback
  };
}
