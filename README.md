# DSA Visualizer

An interactive React app for visualizing common data structures and algorithms. It includes animated sorting, searching, stack, queue, priority queue, graph traversal, tree traversal, and tree diameter demos.

## Features

- Sorting visualizers: Bubble Sort, Selection Sort, Insertion Sort, Merge Sort, Quick Sort, Heap Sort
- Searching visualizers: Linear Search and Binary Search
- Data structures: Stack, Queue, Priority Queue
- Graph and tree visualizers: BFS, DFS, preorder, inorder, postorder, tree diameter
- Play, pause, step, reset, speed controls, and custom array input where relevant
- Responsive layout for desktop and smaller screens

## Tech Stack

- React
- Vite
- Lucide React icons
- ESLint
- Node test runner

## Getting Started

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Create a production build:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## Quality Checks

Run lint:

```bash
npm run lint
```

Run algorithm tests:

```bash
npm test
```

## Project Structure

```txt
src/
  algorithms/    Generator-based algorithm implementations and tests
  components/    React visualizer components
  App.jsx        Main app layout
  index.css      Global styling and responsive layout
```

## Shipping Checklist

- `npm run lint` passes
- `npm test` passes
- `npm run build` passes
- Manually test each visualizer in the browser
