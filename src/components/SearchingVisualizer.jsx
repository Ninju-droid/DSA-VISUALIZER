import { useCallback, useEffect, useState } from 'react';
import { FastForward, Pause, Play, RotateCcw, Rewind } from 'lucide-react';
import { binarySearch, linearSearch } from '../algorithms/searching';

const ALGORITHMS = {
  linear_search: linearSearch,
  binary_search: binarySearch
};

const createRandomArray = (arraySize, algorithm) => {
  const newArray = Array.from({ length: arraySize }, () => Math.floor(Math.random() * 100));
  if (algorithm === 'binary_search') {
    newArray.sort((a, b) => a - b);
  }
  return newArray;
};

const chooseRandomTarget = (array) => {
  if (Math.random() > 0.5) {
    return array[Math.floor(Math.random() * array.length)].toString();
  }
  return Math.floor(Math.random() * 100).toString();
};

const buildFrames = (array, target, algorithm) => {
  const algoFunc = ALGORITHMS[algorithm];
  const frames = [{
    activeIndex: -1,
    foundIndex: -1,
    searchRange: null,
    message: ''
  }];
  const numericTarget = parseInt(target, 10);

  if (!algoFunc || target === '' || Number.isNaN(numericTarget)) {
    return frames;
  }

  let searchRange = null;

  for (const step of algoFunc(array, numericTarget)) {
    if (step.type === 'compare') {
      if (step.range) searchRange = step.range;
      frames.push({
        activeIndex: step.index,
        foundIndex: -1,
        searchRange,
        message: 'Searching...'
      });
    } else if (step.type === 'found') {
      frames.push({
        activeIndex: -1,
        foundIndex: step.index,
        searchRange,
        message: `Found ${target} at index ${step.index}!`
      });
    } else if (step.type === 'not_found') {
      frames.push({
        activeIndex: -1,
        foundIndex: -1,
        searchRange: null,
        message: `${target} was not found in the array.`
      });
    }
  }

  return frames;
};

function SearchingVisualizer({ algorithm }) {
  const [initialData] = useState(() => {
    const initialArray = createRandomArray(20, algorithm);
    const initialTarget = chooseRandomTarget(initialArray);
    return {
      array: initialArray,
      target: initialTarget,
      frames: buildFrames(initialArray, initialTarget, algorithm)
    };
  });
  const [array, setArray] = useState(initialData.array);
  const [size, setSize] = useState(20);
  const [speed, setSpeed] = useState(50);
  const [target, setTarget] = useState(initialData.target);
  const [customInput, setCustomInput] = useState('');
  const [isPlaying, setIsPlaying] = useState(false);
  const [frames, setFrames] = useState(initialData.frames);
  const [frameIndex, setFrameIndex] = useState(0);

  const frame = frames[frameIndex] || frames[0];
  const isFirstFrame = frameIndex === 0;
  const isLastFrame = frameIndex >= frames.length - 1;

  const loadSearch = (nextArray, nextTarget = target) => {
    setArray(nextArray);
    setTarget(nextTarget);
    setFrames(buildFrames(nextArray, nextTarget, algorithm));
    setFrameIndex(0);
    setIsPlaying(false);
  };

  const generateArray = (arraySize = size) => {
    const newArr = createRandomArray(arraySize, algorithm);
    loadSearch(newArr, chooseRandomTarget(newArr));
  };

  const applyCustomInput = () => {
    if (!customInput.trim()) return;
    let parsed = customInput.split(',').map((s) => parseInt(s.trim(), 10)).filter((n) => !Number.isNaN(n));
    if (parsed.length > 0) {
      if (algorithm === 'binary_search') {
        parsed = parsed.toSorted((a, b) => a - b);
      }
      loadSearch(parsed);
    }
  };

  const handleTargetChange = (event) => {
    loadSearch(array, event.target.value);
  };

  const handleSizeChange = (event) => {
    const nextSize = Number(event.target.value);
    setSize(nextSize);
    generateArray(nextSize);
  };

  const resetState = () => {
    setFrames(buildFrames(array, target, algorithm));
    setFrameIndex(0);
    setIsPlaying(false);
  };

  const nextStep = useCallback(() => {
    setFrameIndex((current) => {
      if (current >= frames.length - 2) {
        setIsPlaying(false);
      }
      return Math.min(current + 1, frames.length - 1);
    });
  }, [frames.length]);

  const previousStep = () => {
    setIsPlaying(false);
    setFrameIndex((current) => Math.max(current - 1, 0));
  };

  useEffect(() => {
    if (!isPlaying || isLastFrame) {
      return undefined;
    }

    const intervalId = setInterval(nextStep, 4000 - (speed - 1) * 40);
    return () => clearInterval(intervalId);
  }, [isPlaying, isLastFrame, nextStep, speed]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <div className="controls-panel glass-panel">
        <button onClick={() => setIsPlaying((playing) => !playing)} disabled={isLastFrame}>
          {isPlaying ? <Pause size={18} /> : <Play size={18} />}
          {isPlaying ? 'Pause' : 'Play'}
        </button>
        <button onClick={resetState}>
          <RotateCcw size={18} /> Reset
        </button>
        <button onClick={generateArray}>
          New Array
        </button>
        <button onClick={previousStep} disabled={isPlaying || isFirstFrame}>
          <Rewind size={18} /> Previous
        </button>
        <button onClick={nextStep} disabled={isPlaying || isLastFrame}>
          <FastForward size={18} /> Step
        </button>

        <div className="control-group" style={{ marginLeft: 'auto' }}>
          <label>Custom Array</label>
          <div style={{ display: 'flex', gap: '4px' }}>
            <input
              type="text"
              placeholder="e.g. 5, 20, 8"
              value={customInput}
              onChange={(e) => setCustomInput(e.target.value)}
              disabled={isPlaying}
              style={{ width: '130px' }}
            />
            <button onClick={applyCustomInput} disabled={isPlaying} style={{ padding: '0.2rem 0.5rem', fontSize: '0.8rem' }}>Set</button>
          </div>
        </div>

        <div className="control-group">
          <label>Target Value</label>
          <input
            type="number"
            value={target}
            onChange={handleTargetChange}
            disabled={isPlaying}
            style={{ width: '80px' }}
          />
        </div>
        <div className="control-group">
          <label>Array Size: {size}</label>
          <input
            type="range" min="5" max="40"
            value={size} onChange={handleSizeChange}
            disabled={isPlaying}
          />
        </div>
        <div className="control-group">
          <label>Speed</label>
          <input
            type="range" min="1" max="100"
            value={speed} onChange={(e) => setSpeed(Number(e.target.value))}
          />
        </div>
      </div>

      <div style={{ textAlign: 'center', marginBottom: '1rem', height: '24px', color: 'var(--accent-primary)', fontWeight: 'bold' }}>
        {frame.message}
      </div>

      <div style={{ flex: 1, display: 'flex', flexWrap: 'wrap', alignContent: 'flex-start', gap: '8px', padding: '1rem', background: 'rgba(15, 23, 42, 0.3)', borderRadius: '12px' }}>
        {array.map((val, idx) => {
          let bgColor = 'rgba(15, 23, 42, 0.5)';
          let borderColor = 'rgba(255, 255, 255, 0.1)';
          let opacity = 1;

          if (frame.foundIndex === idx) {
            bgColor = 'var(--color-sorted)';
            borderColor = 'var(--color-sorted)';
          } else if (frame.activeIndex === idx) {
            bgColor = 'var(--color-compare)';
            borderColor = 'var(--color-compare)';
          } else if (frame.searchRange) {
            const [low, high] = frame.searchRange;
            if (idx < low || idx > high) {
              opacity = 0.3;
            } else {
              borderColor = 'var(--accent-primary)';
            }
          }

          return (
            <div
              key={idx}
              style={{
                width: '50px',
                height: '50px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: bgColor,
                border: `2px solid ${borderColor}`,
                borderRadius: '8px',
                fontSize: '1.2rem',
                fontWeight: '600',
                transition: 'all 0.2s ease',
                opacity,
                color: frame.foundIndex === idx || frame.activeIndex === idx ? '#000' : 'white'
              }}
            >
              {val}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default SearchingVisualizer;
