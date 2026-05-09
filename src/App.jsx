import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import VisualizerContainer from './components/VisualizerContainer';

function App() {
  const [activeAlgorithm, setActiveAlgorithm] = useState('bubble_sort');

  return (
    <div className="app-container">
      <Sidebar activeAlgorithm={activeAlgorithm} setActiveAlgorithm={setActiveAlgorithm} />
      <div className="main-content">
        <div className="top-bar glass-panel" style={{ borderRadius: 0, borderTop: 0, borderLeft: 0, borderRight: 0 }}>
          <h2>DSA Visualizer</h2>
        </div>
        <div className="visualizer-area">
           <VisualizerContainer algorithm={activeAlgorithm} />
        </div>
      </div>
    </div>
  );
}

export default App;
