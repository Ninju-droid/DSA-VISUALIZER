import { useCallback, useEffect, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { bubbleSort, heapSort, insertionSort, mergeSort, quickSort, selectionSort } from '../algorithms/sorting';
import { useVisualizer } from '../hooks/useVisualizer';
import VisualizerControls from './common/VisualizerControls';
import { createRandomArray } from '../utils/helpers';

const ALGORITHMS = {
  bubble_sort: bubbleSort,
  selection_sort: selectionSort,
  insertion_sort: insertionSort,
  merge_sort: mergeSort,
  quick_sort: quickSort,
  heap_sort: heapSort
};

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
  const [size, setSize] = useState(30);
  const [customInput, setCustomInput] = useState('');

  const {
    speed, setSpeed,
    isPlaying,
    frame,
    isFirstFrame, isLastFrame,
    nextStep, previousStep, togglePlay,
    resetPlayback,
    setFrames
  } = useVisualizer(buildFrames, algorithm, { baseSpeed: 1000, speedMultiplier: 10 });

  const loadArray = useCallback((nextArray) => {
    resetPlayback(buildFrames(nextArray, algorithm));
  }, [algorithm, resetPlayback]);

  const generateArray = useCallback((arraySize = size) => {
    loadArray(createRandomArray(arraySize));
  }, [loadArray, size]);

  useEffect(() => {
    generateArray(size);
  }, [algorithm, generateArray, size]);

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
  };

  if (!frame) return null;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <VisualizerControls
        isPlaying={isPlaying}
        onTogglePlay={togglePlay}
        onReset={() => generateArray()}
        onPrevious={previousStep}
        onNext={nextStep}
        isFirstFrame={isFirstFrame}
        isLastFrame={isLastFrame}
        speed={speed}
        onSpeedChange={setSpeed}
      >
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
      </VisualizerControls>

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
