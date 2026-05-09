import { useCallback, useEffect, useState } from 'react';
import { FastForward, Pause, Play, RotateCcw, Rewind } from 'lucide-react';
import { bubbleSort, heapSort, insertionSort, mergeSort, quickSort, selectionSort } from '../algorithms/sorting';

const ALGORITHMS = {
  bubble_sort: bubbleSort,
  selection_sort: selectionSort,
  insertion_sort: insertionSort,
  merge_sort: mergeSort,
  quick_sort: quickSort,
  heap_sort: heapSort
};

const createRandomArray = (arraySize) =>
  Array.from({ length: arraySize }, () => Math.floor(Math.random() * 100) + 10);

const buildFrames = (initialArray, algorithm) => {
  const algoFunc = ALGORITHMS[algorithm];
  const frames = [{
    array: initialArray,
    activeIndices: [],
    sortedIndices: new Set()
  }];

  if (!algoFunc) return frames;

  let currentArray = [...initialArray];
  let activeIndices = [];
  let sortedIndices = new Set();

  for (const step of algoFunc(initialArray)) {
    if (step.type === 'compare') {
      activeIndices = step.indices;
    } else if (step.type === 'swap' && step.array) {
      currentArray = step.array;
      activeIndices = step.indices || [];
    } else if (step.type === 'sorted') {
      sortedIndices = new Set(sortedIndices).add(step.index);
    }

    frames.push({
      array: [...currentArray],
      activeIndices: [...activeIndices],
      sortedIndices: new Set(sortedIndices)
    });
  }

  return frames;
};

function SortingVisualizer({ algorithm }) {
  const [initialFrames] = useState(() => buildFrames(createRandomArray(30), algorithm));
  const [size, setSize] = useState(30);
  const [speed, setSpeed] = useState(50);
  const [customInput, setCustomInput] = useState('');
  const [isPlaying, setIsPlaying] = useState(false);
  const [frames, setFrames] = useState(initialFrames);
  const [frameIndex, setFrameIndex] = useState(0);

  const frame = frames[frameIndex] || frames[0];
  const isFirstFrame = frameIndex === 0;
  const isLastFrame = frameIndex >= frames.length - 1;

  const loadArray = (nextArray) => {
    setFrames(buildFrames(nextArray, algorithm));
    setFrameIndex(0);
    setIsPlaying(false);
  };

  const generateArray = (arraySize = size) => {
    loadArray(createRandomArray(arraySize));
  };

  const applyCustomInput = () => {
    if (!customInput.trim()) return;
    const parsed = customInput.split(',').map((s) => parseInt(s.trim(), 10)).filter((n) => !Number.isNaN(n));
    if (parsed.length > 0) {
      loadArray(parsed);
    }
  };

  const handleSizeChange = (event) => {
    const nextSize = Number(event.target.value);
    setSize(nextSize);
    generateArray(nextSize);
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

    const intervalId = setInterval(nextStep, 1000 - (speed - 1) * 10);
    return () => clearInterval(intervalId);
  }, [isPlaying, isLastFrame, nextStep, speed]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <div className="controls-panel glass-panel">
        <button onClick={() => setIsPlaying((playing) => !playing)} disabled={isLastFrame}>
          {isPlaying ? <Pause size={18} /> : <Play size={18} />}
          {isPlaying ? 'Pause' : 'Play'}
        </button>
        <button onClick={generateArray}>
          <RotateCcw size={18} /> Reset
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
          <label>Array Size: {size}</label>
          <input
            type="range" min="10" max="100"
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

      <div style={{ flex: 1, display: 'flex', alignItems: 'flex-end', gap: '2px', padding: '1rem', background: 'rgba(15, 23, 42, 0.3)', borderRadius: '12px' }}>
        {frame.array.map((val, idx) => {
          let bgColor = 'var(--color-default)';
          if (frame.sortedIndices.has(idx)) bgColor = 'var(--color-sorted)';
          else if (frame.activeIndices.includes(idx)) bgColor = 'var(--color-compare)';

          const maxVal = Math.max(...frame.array, 100);
          const heightPercent = (val / maxVal) * 100;

          return (
            <div
              key={idx}
              style={{
                height: `${heightPercent}%`,
                flex: 1,
                backgroundColor: bgColor,
                borderRadius: '4px 4px 0 0',
                transition: 'height 0.1s ease',
              }}
            />
          );
        })}
      </div>
    </div>
  );
}

export default SortingVisualizer;
