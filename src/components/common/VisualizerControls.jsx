import { Play, Pause, RotateCcw, Rewind, FastForward } from 'lucide-react';

function VisualizerControls({
  isPlaying,
  onTogglePlay,
  onReset,
  onPrevious,
  onNext,
  isFirstFrame,
  isLastFrame,
  speed,
  onSpeedChange,
  children
}) {
  return (
    <div className="controls-panel glass-panel">
      <button onClick={onTogglePlay} disabled={isLastFrame && !isPlaying}>
        {isPlaying ? <Pause size={18} /> : <Play size={18} />}
        {isPlaying ? 'Pause' : 'Play'}
      </button>
      <button onClick={onReset}>
        <RotateCcw size={18} /> Reset
      </button>
      <button onClick={onPrevious} disabled={isPlaying || isFirstFrame}>
        <Rewind size={18} /> Previous
      </button>
      <button onClick={onNext} disabled={isPlaying || isLastFrame}>
        <FastForward size={18} /> Step
      </button>

      {children}

      <div className="control-group" style={{ marginLeft: children ? '0' : 'auto' }}>
        <label>Speed</label>
        <input
          type="range" min="1" max="100"
          value={speed} onChange={(e) => onSpeedChange(Number(e.target.value))}
        />
      </div>
    </div>
  );
}

export default VisualizerControls;
