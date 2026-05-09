import { useState, useEffect, useRef, useCallback } from 'react';
import { Play, Pause, RotateCcw, FastForward } from 'lucide-react';
import { bubbleSort, selectionSort, insertionSort, mergeSort, quickSort, heapSort } from '../algorithms/sorting';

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

function SortingVisualizer({ algorithm }) {
  const [array, setArray] = useState(() => createRandomArray(30));
  const [size, setSize] = useState(30);
  const [speed, setSpeed] = useState(50);
  const [customInput, setCustomInput] = useState('');
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeIndices, setActiveIndices] = useState([]);
  const [sortedIndices, setSortedIndices] = useState(new Set());
  
  const generatorRef = useRef(null);
  const intervalRef = useRef(null);

  const resetAnimation = () => {
    setSortedIndices(new Set());
    setActiveIndices([]);
    setIsPlaying(false);
    generatorRef.current = null;
    if (intervalRef.current) clearInterval(intervalRef.current);
  };

  const generateArray = (arraySize = size) => {
    const newArr = createRandomArray(arraySize);
    setArray(newArr);
    resetAnimation();
  };

  const applyCustomInput = () => {
    if (!customInput.trim()) return;
    const parsed = customInput.split(',').map(s => parseInt(s.trim(), 10)).filter(n => !isNaN(n));
    if (parsed.length > 0) {
      setArray(parsed);
      resetAnimation();
    }
  };

  const handleSizeChange = (event) => {
    const nextSize = Number(event.target.value);
    setSize(nextSize);
    generateArray(nextSize);
  };

  const runStep = useCallback(() => {
    if (!generatorRef.current) {
      const algoFunc = ALGORITHMS[algorithm];
      if (!algoFunc) return;
      generatorRef.current = algoFunc(array);
    }

    const result = generatorRef.current.next();
    
    if (result.done) {
      setIsPlaying(false);
      generatorRef.current = null;
      setActiveIndices([]);
      return;
    }

    const { type, indices, array: newArray, index } = result.value;

    if (type === 'compare') {
      setActiveIndices(indices);
    } else if (type === 'swap' && newArray) {
      setArray(newArray);
      setActiveIndices(indices || []);
    } else if (type === 'sorted') {
      setSortedIndices(prev => new Set(prev).add(index));
    }

  }, [algorithm, array]);

  useEffect(() => {
    if (!isPlaying) {
      return undefined;
    }
    intervalRef.current = setInterval(runStep, 1000 - (speed - 1) * 10);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isPlaying, runStep, speed]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <div className="controls-panel glass-panel">
        <button onClick={() => setIsPlaying(!isPlaying)}>
          {isPlaying ? <Pause size={18} /> : <Play size={18} />}
          {isPlaying ? 'Pause' : 'Play'}
        </button>
        <button onClick={generateArray}>
          <RotateCcw size={18} /> Reset
        </button>
        <button onClick={runStep} disabled={isPlaying}>
          <FastForward size={18} /> Step
        </button>
        <div className="control-group" style={{ marginLeft: 'auto' }}>
          <label>Custom Array</label>
          <div style={{ display: 'flex', gap: '4px' }}>
            <input 
              type="text" 
              placeholder="e.g. 5, 20, 8"
              value={customInput} 
              onChange={e => setCustomInput(e.target.value)} 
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
            value={speed} onChange={e => setSpeed(Number(e.target.value))} 
          />
        </div>
      </div>

      <div style={{ flex: 1, display: 'flex', alignItems: 'flex-end', gap: '2px', padding: '1rem', background: 'rgba(15, 23, 42, 0.3)', borderRadius: '12px' }}>
        {array.map((val, idx) => {
          let bgColor = 'var(--color-default)';
          if (sortedIndices.has(idx)) bgColor = 'var(--color-sorted)';
          else if (activeIndices.includes(idx)) bgColor = 'var(--color-compare)';

          const maxVal = Math.max(...array, 100);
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
