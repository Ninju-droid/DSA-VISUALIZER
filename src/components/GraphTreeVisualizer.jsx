import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, RotateCcw, FastForward } from 'lucide-react';
import { bfs, dfs, preOrder, inOrder, postOrder, treeDiameter } from '../algorithms/graph';

// Hardcoded Tree Structure for Visualization
const NODES = {
  A: { id: 'A', x: 400, y: 50 },
  B: { id: 'B', x: 250, y: 150 },
  C: { id: 'C', x: 550, y: 150 },
  D: { id: 'D', x: 150, y: 250 },
  E: { id: 'E', x: 350, y: 250 },
  F: { id: 'F', x: 450, y: 250 },
  G: { id: 'G', x: 650, y: 250 }
};

const EDGES = [
  ['A', 'B'], ['A', 'C'],
  ['B', 'D'], ['B', 'E'],
  ['C', 'F'], ['C', 'G']
];

const GRAPH = {
  A: ['B', 'C'], B: ['A', 'D', 'E'], C: ['A', 'F', 'G'],
  D: ['B'], E: ['B'], F: ['C'], G: ['C']
};

const TREE = {
  A: { left: 'B', right: 'C' },
  B: { left: 'D', right: 'E' },
  C: { left: 'F', right: 'G' },
  D: { left: null, right: null },
  E: { left: null, right: null },
  F: { left: null, right: null },
  G: { left: null, right: null }
};

const ALGORITHMS = {
  bfs: () => bfs(GRAPH, 'A'),
  dfs: () => dfs(GRAPH, 'A'),
  pre_order: () => preOrder(TREE, 'A'),
  in_order: () => inOrder(TREE, 'A'),
  post_order: () => postOrder(TREE, 'A'),
  tree_diameter: () => treeDiameter(TREE, 'A')
};

function GraphTreeVisualizer({ algorithm }) {
  const [visitedNodes, setVisitedNodes] = useState([]);
  const [activeNode, setActiveNode] = useState(null);
  const [diameterPath, setDiameterPath] = useState([]);
  const [message, setMessage] = useState('');
  
  const [speed, setSpeed] = useState(50);
  const [isPlaying, setIsPlaying] = useState(false);
  
  const generatorRef = useRef(null);
  const timeoutRef = useRef(null);

  const resetState = () => {
    setVisitedNodes([]);
    setActiveNode(null);
    setDiameterPath([]);
    setMessage('');
    setIsPlaying(false);
    generatorRef.current = null;
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
  };

  useEffect(() => {
    resetState();
  }, [algorithm]);

  const runStep = () => {
    if (!generatorRef.current) {
      const algoFunc = ALGORITHMS[algorithm];
      if (!algoFunc) return;
      generatorRef.current = algoFunc();
    }

    const result = generatorRef.current.next();
    
    if (result.done) {
      setIsPlaying(false);
      generatorRef.current = null;
      setActiveNode(null);
      if (algorithm !== 'tree_diameter') {
        setMessage('Traversal Complete!');
      }
      return;
    }

    const { type, node, diameter, path } = result.value;

    if (type === 'visit') {
      setActiveNode(node);
      setVisitedNodes(prev => [...new Set([...prev, node])]);
      setMessage(`Visiting Node ${node}`);
    } else if (type === 'new_diameter') {
      setMessage(`Found new diameter path length: ${diameter}`);
      setDiameterPath(path);
    } else if (type === 'done') {
      setMessage(`Final Tree Diameter: ${diameter}`);
      setDiameterPath(path);
      setIsPlaying(false);
      generatorRef.current = null;
      setActiveNode(null);
      return;
    }

    if (isPlaying) {
      timeoutRef.current = setTimeout(runStep, 4000 - (speed - 1) * 40);
    }
  };

  useEffect(() => {
    if (isPlaying) {
      runStep();
    }
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [isPlaying]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <div className="controls-panel glass-panel">
        <button onClick={() => setIsPlaying(!isPlaying)}>
          {isPlaying ? <Pause size={18} /> : <Play size={18} />}
          {isPlaying ? 'Pause' : 'Play'}
        </button>
        <button onClick={resetState}>
          <RotateCcw size={18} /> Reset
        </button>
        <button onClick={runStep} disabled={isPlaying}>
          <FastForward size={18} /> Step
        </button>
        
        <div className="control-group" style={{ marginLeft: 'auto' }}>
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

      <div style={{ flex: 1, position: 'relative', background: 'rgba(15, 23, 42, 0.3)', borderRadius: '12px', overflow: 'hidden', display: 'flex', justifyContent: 'center' }}>
        <svg width="800" height="400" style={{ margin: 'auto' }}>
          {/* Render Edges */}
          {EDGES.map(([u, v], idx) => {
            const isDiameterPath = diameterPath.includes(u) && diameterPath.includes(v);
            return (
              <line 
                key={idx}
                x1={NODES[u].x} y1={NODES[u].y}
                x2={NODES[v].x} y2={NODES[v].y}
                stroke={isDiameterPath ? 'var(--color-swap)' : 'rgba(255, 255, 255, 0.2)'}
                strokeWidth={isDiameterPath ? 4 : 2}
                style={{ transition: 'all 0.3s ease' }}
              />
            );
          })}
          
          {/* Render Nodes */}
          {Object.values(NODES).map(node => {
            const isVisited = visitedNodes.includes(node.id);
            const isActive = activeNode === node.id;
            const isDiameterPath = diameterPath.includes(node.id);

            let fill = 'var(--bg-panel)';
            let stroke = 'var(--text-muted)';
            if (isActive) {
              fill = 'var(--color-compare)';
              stroke = 'var(--color-compare)';
            } else if (isDiameterPath) {
              fill = 'var(--color-swap)';
              stroke = 'var(--color-swap)';
            } else if (isVisited) {
              fill = 'var(--color-sorted)';
              stroke = 'var(--color-sorted)';
            }

            return (
              <g key={node.id}>
                <circle 
                  cx={node.x} cy={node.y} r="20"
                  fill={fill} stroke={stroke} strokeWidth="3"
                  style={{ transition: 'all 0.3s ease' }}
                />
                <text 
                  x={node.x} y={node.y} 
                  textAnchor="middle" dy=".3em"
                  fill={isActive || isVisited || isDiameterPath ? '#000' : 'white'}
                  fontSize="16" fontWeight="bold"
                >
                  {node.id}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
      
      <div style={{ marginTop: '1rem', padding: '1rem', background: 'rgba(15, 23, 42, 0.5)', borderRadius: '8px' }}>
        <strong>Traversal Order: </strong> 
        {visitedNodes.join(' → ')}
      </div>
    </div>
  );
}

export default GraphTreeVisualizer;
