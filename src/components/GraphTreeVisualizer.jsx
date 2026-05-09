import { useCallback, useEffect, useState } from 'react';
import { FastForward, Pause, Play, RotateCcw, Rewind } from 'lucide-react';
import { bfs, dfs, inOrder, postOrder, preOrder, treeDiameter } from '../algorithms/graph';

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

const buildFrames = (algorithm) => {
  const algoFunc = ALGORITHMS[algorithm];
  const frames = [{
    visitedNodes: [],
    activeNode: null,
    diameterPath: [],
    message: ''
  }];

  if (!algoFunc) return frames;

  let visitedNodes = [];
  let activeNode = null;
  let diameterPath = [];
  let message = '';

  for (const step of algoFunc()) {
    if (step.type === 'visit') {
      activeNode = step.node;
      visitedNodes = [...new Set([...visitedNodes, step.node])];
      message = `Visiting Node ${step.node}`;
    } else if (step.type === 'new_diameter') {
      message = `Found new diameter path length: ${step.diameter}`;
      diameterPath = step.path;
    } else if (step.type === 'done') {
      message = `Final Tree Diameter: ${step.diameter}`;
      diameterPath = step.path;
      activeNode = null;
    }

    frames.push({
      visitedNodes: [...visitedNodes],
      activeNode,
      diameterPath: [...diameterPath],
      message
    });
  }

  if (algorithm !== 'tree_diameter') {
    frames.push({
      visitedNodes: [...visitedNodes],
      activeNode: null,
      diameterPath: [],
      message: 'Traversal Complete!'
    });
  }

  return frames;
};

function GraphTreeVisualizer({ algorithm }) {
  const [speed, setSpeed] = useState(50);
  const [isPlaying, setIsPlaying] = useState(false);
  const [frames, setFrames] = useState(() => buildFrames(algorithm));
  const [frameIndex, setFrameIndex] = useState(0);

  const frame = frames[frameIndex] || frames[0];
  const isFirstFrame = frameIndex === 0;
  const isLastFrame = frameIndex >= frames.length - 1;

  const resetState = () => {
    setFrames(buildFrames(algorithm));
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
        <button onClick={previousStep} disabled={isPlaying || isFirstFrame}>
          <Rewind size={18} /> Previous
        </button>
        <button onClick={nextStep} disabled={isPlaying || isLastFrame}>
          <FastForward size={18} /> Step
        </button>

        <div className="control-group" style={{ marginLeft: 'auto' }}>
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

      <div style={{ flex: 1, position: 'relative', background: 'rgba(15, 23, 42, 0.3)', borderRadius: '12px', overflow: 'hidden', display: 'flex', justifyContent: 'center' }}>
        <svg width="800" height="400" style={{ margin: 'auto' }}>
          {EDGES.map(([u, v], idx) => {
            const isDiameterPath = frame.diameterPath.includes(u) && frame.diameterPath.includes(v);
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

          {Object.values(NODES).map((node) => {
            const isVisited = frame.visitedNodes.includes(node.id);
            const isActive = frame.activeNode === node.id;
            const isDiameterPath = frame.diameterPath.includes(node.id);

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
        {frame.visitedNodes.join(' -> ')}
      </div>
    </div>
  );
}

export default GraphTreeVisualizer;
