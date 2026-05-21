export function* heapSort(array) {
  let arr = [...array];
  let n = arr.length;
  for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
    yield* heapify(arr, n, i);
  }
  for (let i = n - 1; i > 0; i--) {
    let temp = arr[0];
    arr[0] = arr[i];
    arr[i] = temp;
    yield { type: 'swap', array: [...arr], indices: [0, i] };
    yield { type: 'sorted', index: i };
    yield* heapify(arr, i, 0);
  }
  yield { type: 'sorted', index: 0 };
}

function* heapify(arr, n, i) {
  let largest = i;
  let l = 2 * i + 1;
  let r = 2 * i + 2;

  if (l < n) {
    yield { type: 'compare', indices: [l, largest] };
    if (arr[l] > arr[largest]) largest = l;
  }
  if (r < n) {
    yield { type: 'compare', indices: [r, largest] };
    if (arr[r] > arr[largest]) largest = r;
  }
  if (largest !== i) {
    let swap = arr[i];
    arr[i] = arr[largest];
    arr[largest] = swap;
    yield { type: 'swap', array: [...arr], indices: [i, largest] };
    yield* heapify(arr, n, largest);
  }
}
