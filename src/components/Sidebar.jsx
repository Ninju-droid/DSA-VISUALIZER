import React from 'react';

const MENU_ITEMS = [
  {
    category: 'Sorting',
    items: [
      { id: 'bubble_sort', label: 'Bubble Sort' },
      { id: 'selection_sort', label: 'Selection Sort' },
      { id: 'insertion_sort', label: 'Insertion Sort' },
      { id: 'merge_sort', label: 'Merge Sort' },
      { id: 'quick_sort', label: 'Quick Sort' },
      { id: 'heap_sort', label: 'Heap Sort' }
    ]
  },
  {
    category: 'Searching',
    items: [
      { id: 'linear_search', label: 'Linear Search' },
      { id: 'binary_search', label: 'Binary Search' }
    ]
  },
  {
    category: 'Data Structures',
    items: [
      { id: 'stack', label: 'Stack' },
      { id: 'queue', label: 'Queue' },
      { id: 'priority_queue', label: 'Priority Queue' }
    ]
  },
  {
    category: 'Graph & Tree',
    items: [
      { id: 'bfs', label: 'Breadth-First Search' },
      { id: 'dfs', label: 'Depth-First Search' },
      { id: 'pre_order', label: 'Pre-order Traversal' },
      { id: 'in_order', label: 'In-order Traversal' },
      { id: 'post_order', label: 'Post-order Traversal' },
      { id: 'tree_diameter', label: 'Tree Diameter' }
    ]
  }
];

function Sidebar({ activeAlgorithm, setActiveAlgorithm }) {
  return (
    <div className="sidebar glass-panel" style={{ borderRadius: 0, borderTop: 0, borderBottom: 0, borderLeft: 0 }}>
      {MENU_ITEMS.map((section, idx) => (
        <div key={idx}>
          <div className="section-title">{section.category}</div>
          <div className="menu-list">
            {section.items.map(item => (
              <button
                key={item.id}
                className={`menu-item ${activeAlgorithm === item.id ? 'active' : ''}`}
                onClick={() => setActiveAlgorithm(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export default Sidebar;
