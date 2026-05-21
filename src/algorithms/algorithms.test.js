import assert from 'node:assert/strict';
import test from 'node:test';
import {
  bubbleSort,
  heapSort,
  insertionSort,
  mergeSort,
  quickSort,
  selectionSort
} from './sorting/index.js';
import { binarySearch, linearSearch } from './searching/index.js';
import { bfs, dfs, inOrder, postOrder, preOrder, treeDiameter } from './graph/index.js';

const SORTING_ALGORITHMS = [
  ['bubble sort', bubbleSort],
  ['selection sort', selectionSort],
  ['insertion sort', insertionSort],
  ['merge sort', mergeSort],
  ['quick sort', quickSort],
  ['heap sort', heapSort]
];

const GRAPH = {
  A: ['B', 'C'],
  B: ['A', 'D', 'E'],
  C: ['A', 'F', 'G'],
  D: ['B'],
  E: ['B'],
  F: ['C'],
  G: ['C']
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

const getLastArrayState = (steps, fallback) => {
  const lastArrayStep = steps.findLast((step) => Array.isArray(step.array));
  return lastArrayStep?.array ?? fallback;
};

const getVisitedOrder = (steps) =>
  steps.filter((step) => step.type === 'visit').map((step) => step.node);

for (const [name, sort] of SORTING_ALGORITHMS) {
  test(`${name} sorts numbers in ascending order`, () => {
    const input = [5, 1, 9, 3, 3, 0, -2];
    const steps = [...sort(input)];

    assert.deepEqual(getLastArrayState(steps, input), [-2, 0, 1, 3, 3, 5, 9]);
    assert.deepEqual(input, [5, 1, 9, 3, 3, 0, -2]);
  });
}

test('linear search reports found and not found results', () => {
  assert.deepEqual([...linearSearch([4, 8, 15], 8)].at(-1), {
    type: 'found',
    index: 1
  });

  assert.deepEqual([...linearSearch([4, 8, 15], 16)].at(-1), {
    type: 'not_found'
  });
});

test('binary search reports found and not found results', () => {
  assert.deepEqual([...binarySearch([2, 5, 8, 13, 21], 13)].at(-1), {
    type: 'found',
    index: 3
  });

  assert.deepEqual([...binarySearch([2, 5, 8, 13, 21], 7)].at(-1), {
    type: 'not_found'
  });
});

test('graph traversals visit nodes in expected order', () => {
  assert.deepEqual(getVisitedOrder([...bfs(GRAPH, 'A')]), ['A', 'B', 'C', 'D', 'E', 'F', 'G']);
  assert.deepEqual(getVisitedOrder([...dfs(GRAPH, 'A')]), ['A', 'B', 'D', 'E', 'C', 'F', 'G']);
});

test('tree traversals visit nodes in expected order', () => {
  assert.deepEqual(getVisitedOrder([...preOrder(TREE, 'A')]), ['A', 'B', 'D', 'E', 'C', 'F', 'G']);
  assert.deepEqual(getVisitedOrder([...inOrder(TREE, 'A')]), ['D', 'B', 'E', 'A', 'F', 'C', 'G']);
  assert.deepEqual(getVisitedOrder([...postOrder(TREE, 'A')]), ['D', 'E', 'B', 'F', 'G', 'C', 'A']);
});

test('tree diameter returns the longest path length', () => {
  const lastStep = [...treeDiameter(TREE, 'A')].at(-1);

  assert.equal(lastStep.type, 'done');
  assert.equal(lastStep.diameter, 4);
  assert.equal(lastStep.path.length, 5);
});
