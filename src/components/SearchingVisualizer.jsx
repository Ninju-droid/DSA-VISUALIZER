import { useState, useEffect, useRef, useCallback } from 'react';
import { Play, Pause, RotateCcw, FastForward } from 'lucide-react';
import { linearSearch, binarySearch } from '../algorithms/searching';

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

function SearchingVisualizer({ algorithm }) {
  const [initialData] = useState(() => {
    const initialArray = createRandomArray(20, algorithm);
    return {
      array: initialArray,
      target: chooseRandomTarget(initialArray)
    };
  });
  const [array, setArray] = useState(initialData.array);
  const [size, setSize] = useState(20);
  const [speed, setSpeed] = useState(50);
  const [target, setTarget] = useState(initialData.target);
  const [customInput, setCustomInput] = useState('');
  const [isPlaying, setIsPlaying] = useState(false);
  
  const [activeIndex, setActiveIndex] = useState(-1);
  const [foundIndex, setFoundIndex] = useState(-1);
  const [searchRange, setSearchRange] = useState(null);
  const [message, setMessage] = useState('');
  
  const generatorRef = useRef(null);
  const intervalRef = useRef(null);

  const resetState = () => {
    setActiveIndex(-1);
    setFoundIndex(-1);
    setSearchRange(null);
    setMessage('');
    setIsPlaying(false);
    generatorRef.current = null;
    if (intervalRef.current) clearInterval(intervalRef.current);
  };

  const generateArray = (arraySize = size) => {
    const newArr = createRandomArray(arraySize, algorithm);
    setArray(newArr);
    setTarget(chooseRandomTarget(newArr));
    resetState();
  };

  const applyCustomInput = () => {
    if (!customInput.trim()) return;
    let parsed = customInput.split(',').map(s => parseInt(s.trim(), 10)).filter(n => !isNaN(n));
    if (parsed.length > 0) {
      if (algorithm === 'binary_search') {
        parsed.sort((a, b) => a - b);
      }
      setArray(parsed);
      resetState();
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
      if (!algoFunc || target === '') return;
      setMessage('Searching...');
      generatorRef.current = algoFunc(array, parseInt(target, 10));
    }

    const result = generatorRef.current.next();
    
    if (result.done) {
      setIsPlaying(false);
      generatorRef.current = null;
      return;
    }

    const { type, index, range } = result.value;

    if (type === 'compare') {
      setActiveIndex(index);
      if (range) setSearchRange(range);
    } else if (type === 'found') {
      setActiveIndex(-1);
      setFoundIndex(index);
      setMessage(`Found ${target} at index ${index}!`);
      setIsPlaying(false);
      return;
    } else if (type === 'not_found') {
      setActiveIndex(-1);
      setSearchRange(null);
      setMessage(`${target} was not found in the array.`);
      setIsPlaying(false);
      return;
    }

  }, [algorithm, array, target]);

  useEffect(() => {
    if (!isPlaying) {
      return undefined;
    }
    intervalRef.current = setInterval(runStep, 4000 - (speed - 1) * 40);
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
        <button onClick={() => { resetState(); }}>
          <RotateCcw size={18} /> Reset
        </button>
        <button onClick={generateArray}>
          New Array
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
          <label>Target Value</label>
          <input 
            type="number" 
            value={target} 
            onChange={e => { setTarget(e.target.value); resetState(); }} 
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
            value={speed} onChange={e => setSpeed(Number(e.target.value))} 
          />
        </div>
      </div>

      <div style={{ textAlign: 'center', marginBottom: '1rem', height: '24px', color: 'var(--accent-primary)', fontWeight: 'bold' }}>
        {message}
      </div>

      <div style={{ flex: 1, display: 'flex', flexWrap: 'wrap', alignContent: 'flex-start', gap: '8px', padding: '1rem', background: 'rgba(15, 23, 42, 0.3)', borderRadius: '12px' }}>
        {array.map((val, idx) => {
          let bgColor = 'rgba(15, 23, 42, 0.5)';
          let borderColor = 'rgba(255, 255, 255, 0.1)';
          let opacity = 1;

          if (foundIndex === idx) {
            bgColor = 'var(--color-sorted)';
            borderColor = 'var(--color-sorted)';
          } else if (activeIndex === idx) {
            bgColor = 'var(--color-compare)';
            borderColor = 'var(--color-compare)';
            opacity = 1;
          } else if (searchRange) {
            const [low, high] = searchRange;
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
                opacity: opacity,
                color: foundIndex === idx || activeIndex === idx ? '#000' : 'white'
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
