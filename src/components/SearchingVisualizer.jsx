import { useCallback, useEffect, useState } from 'react';
import { binarySearch, linearSearch } from '../algorithms/searching';
import { useVisualizer } from '../hooks/useVisualizer';
import VisualizerControls from './common/VisualizerControls';
import { chooseRandomTarget, createRandomArray } from '../utils/helpers';

const ALGORITHMS = {
  linear_search: linearSearch,
  binary_search: binarySearch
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
  const [array, setArray] = useState([]);
  const [size, setSize] = useState(20);
  const [target, setTarget] = useState('');
  const [customInput, setCustomInput] = useState('');

  const {
    speed, setSpeed,
    isPlaying,
    frame,
    isFirstFrame, isLastFrame,
    nextStep, previousStep, togglePlay,
    resetPlayback
  } = useVisualizer(buildFrames, algorithm, { baseSpeed: 4000, speedMultiplier: 40 });

  const loadSearch = useCallback((nextArray, nextTarget = target) => {
    setArray(nextArray);
    setTarget(nextTarget);
    resetPlayback(buildFrames(nextArray, nextTarget, algorithm));
  }, [algorithm, resetPlayback, target]);

  const generateArray = useCallback((arraySize = size) => {
    const newArr = createRandomArray(arraySize);
    if (algorithm === 'binary_search') {
      newArr.sort((a, b) => a - b);
    }
    loadSearch(newArr, chooseRandomTarget(newArr));
  }, [algorithm, loadSearch, size]);

  useEffect(() => {
    generateArray(size);
  }, [algorithm, generateArray, size]);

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
  };

  if (!frame) return null;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <VisualizerControls
        isPlaying={isPlaying}
        onTogglePlay={togglePlay}
        onReset={() => resetPlayback(buildFrames(array, target, algorithm))}
        onPrevious={previousStep}
        onNext={nextStep}
        isFirstFrame={isFirstFrame}
        isLastFrame={isLastFrame}
        speed={speed}
        onSpeedChange={setSpeed}
      >
        <button onClick={() => generateArray()}>
          New Array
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
      </VisualizerControls>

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
