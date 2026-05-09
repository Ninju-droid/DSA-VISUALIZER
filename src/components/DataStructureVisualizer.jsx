import React, { useState } from 'react';
import { ArrowDown, ArrowUp, ArrowRight, ArrowLeft } from 'lucide-react';

function DataStructureVisualizer({ algorithm }) {
  const [data, setData] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [message, setMessage] = useState('');
  const [animatingIndex, setAnimatingIndex] = useState(-1);

  const animate = (index, msg) => {
    setAnimatingIndex(index);
    setMessage(msg);
    setTimeout(() => {
      setAnimatingIndex(-1);
      setMessage('');
    }, 500);
  };

  const handleInsert = () => {
    if (!inputValue) return;
    const val = parseInt(inputValue, 10);
    
    if (algorithm === 'stack') {
      setData(prev => [val, ...prev]); // Add to top (start of array visually)
      animate(0, `Pushed ${val} to stack`);
    } else if (algorithm === 'queue') {
      setData(prev => [...prev, val]); // Add to back
      animate(data.length, `Enqueued ${val}`);
    } else if (algorithm === 'priority_queue') {
      // Max Priority Queue
      let newData = [...data, val];
      newData.sort((a, b) => b - a);
      setData(newData);
      const idx = newData.indexOf(val);
      animate(idx, `Inserted ${val} into priority queue`);
    }
    setInputValue('');
  };

  const handleRemove = () => {
    if (data.length === 0) {
      setMessage('Structure is empty!');
      return;
    }

    if (algorithm === 'stack') {
      const val = data[0];
      setData(prev => prev.slice(1));
      animate(-1, `Popped ${val} from stack`);
    } else if (algorithm === 'queue') {
      const val = data[0];
      setData(prev => prev.slice(1));
      animate(-1, `Dequeued ${val}`);
    } else if (algorithm === 'priority_queue') {
      const val = data[0];
      setData(prev => prev.slice(1));
      animate(-1, `Extracted Max: ${val}`);
    }
  };

  const renderData = () => {
    if (algorithm === 'stack') {
      return (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px', marginTop: 'auto' }}>
          {data.map((val, idx) => (
            <div 
              key={idx}
              style={{
                width: '150px',
                height: '40px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: animatingIndex === idx ? 'var(--color-swap)' : 'rgba(15, 23, 42, 0.8)',
                border: '2px solid var(--accent-primary)',
                borderRadius: '8px',
                fontSize: '1.2rem',
                fontWeight: 'bold',
                transition: 'all 0.3s ease',
                borderBottomWidth: idx === data.length - 1 ? '4px' : '2px', // thick base
              }}
            >
              {val}
            </div>
          ))}
          {data.length === 0 && <div style={{ color: 'var(--text-muted)' }}>Stack is empty</div>}
          <div style={{ width: '180px', height: '10px', background: 'var(--text-muted)', borderRadius: '4px', marginTop: '4px' }} />
        </div>
      );
    }

    if (algorithm === 'queue' || algorithm === 'priority_queue') {
      return (
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', height: '100%', overflowX: 'auto', padding: '1rem' }}>
          {algorithm === 'queue' && <div style={{ marginRight: '1rem', color: 'var(--text-muted)', fontWeight: 'bold' }}>Front &rarr;</div>}
          {data.map((val, idx) => (
            <div 
              key={idx}
              style={{
                minWidth: '60px',
                height: '60px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: animatingIndex === idx ? 'var(--color-swap)' : 'rgba(15, 23, 42, 0.8)',
                border: '2px solid var(--color-sorted)',
                borderRadius: '8px',
                fontSize: '1.2rem',
                fontWeight: 'bold',
                transition: 'all 0.3s ease',
              }}
            >
              {val}
            </div>
          ))}
          {data.length === 0 && <div style={{ color: 'var(--text-muted)' }}>{algorithm === 'queue' ? 'Queue' : 'Priority Queue'} is empty</div>}
          {algorithm === 'queue' && <div style={{ marginLeft: '1rem', color: 'var(--text-muted)', fontWeight: 'bold' }}>&larr; Back</div>}
        </div>
      );
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <div className="controls-panel glass-panel">
        <div className="control-group">
          <input 
            type="number" 
            placeholder="Value"
            value={inputValue} 
            onChange={e => setInputValue(e.target.value)} 
            onKeyDown={e => e.key === 'Enter' && handleInsert()}
            style={{ width: '100px' }}
          />
        </div>
        <button onClick={handleInsert}>
          {algorithm === 'stack' ? <><ArrowDown size={18} /> Push</> : 
           algorithm === 'queue' ? <><ArrowRight size={18} /> Enqueue</> : 
           <><ArrowDown size={18} /> Insert</>}
        </button>
        <button onClick={handleRemove} style={{ backgroundColor: 'var(--color-target)' }}>
          {algorithm === 'stack' ? <><ArrowUp size={18} /> Pop</> : 
           algorithm === 'queue' ? <><ArrowRight size={18} /> Dequeue</> : 
           <><ArrowUp size={18} /> Extract Max</>}
        </button>
        <button onClick={() => { setData([]); setMessage('Cleared'); }} style={{ marginLeft: 'auto', backgroundColor: 'var(--text-muted)' }}>
          Clear
        </button>
      </div>

      <div style={{ textAlign: 'center', margin: '1rem 0', height: '24px', color: 'var(--accent-primary)', fontWeight: 'bold' }}>
        {message}
      </div>

      <div style={{ flex: 1, display: 'flex', justifyContent: 'center', padding: '2rem', background: 'rgba(15, 23, 42, 0.3)', borderRadius: '12px', overflow: 'hidden' }}>
        {renderData()}
      </div>
    </div>
  );
}

export default DataStructureVisualizer;
