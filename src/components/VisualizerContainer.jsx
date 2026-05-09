import SortingVisualizer from './SortingVisualizer';
import SearchingVisualizer from './SearchingVisualizer';
import DataStructureVisualizer from './DataStructureVisualizer';
import GraphTreeVisualizer from './GraphTreeVisualizer';

function VisualizerContainer({ algorithm }) {
  const getVisualizer = () => {
    if (['bubble_sort', 'selection_sort', 'insertion_sort', 'merge_sort', 'quick_sort', 'heap_sort'].includes(algorithm)) {
      return <SortingVisualizer key={algorithm} algorithm={algorithm} />;
    }
    if (['linear_search', 'binary_search'].includes(algorithm)) {
      return <SearchingVisualizer key={algorithm} algorithm={algorithm} />;
    }
    if (['stack', 'queue', 'priority_queue'].includes(algorithm)) {
      return <DataStructureVisualizer key={algorithm} algorithm={algorithm} />;
    }
    if (['bfs', 'dfs', 'pre_order', 'in_order', 'post_order', 'tree_diameter'].includes(algorithm)) {
      return <GraphTreeVisualizer key={algorithm} algorithm={algorithm} />;
    }
    return <div>Select an algorithm</div>;
  };

  return (
    <div className="glass-panel" style={{ flex: 1, padding: '2rem', display: 'flex', flexDirection: 'column' }}>
      {getVisualizer()}
    </div>
  );
}

export default VisualizerContainer;
