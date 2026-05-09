export function* bubbleSort(array) {
  let arr = [...array];
  let n = arr.length;
  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < n - i - 1; j++) {
      yield { type: 'compare', indices: [j, j + 1] };
      if (arr[j] > arr[j + 1]) {
        let temp = arr[j];
        arr[j] = arr[j + 1];
        arr[j + 1] = temp;
        yield { type: 'swap', array: [...arr], indices: [j, j + 1] };
      }
    }
    yield { type: 'sorted', index: n - i - 1 };
  }
  yield { type: 'sorted', index: 0 };
}

export function* selectionSort(array) {
  let arr = [...array];
  let n = arr.length;
  for (let i = 0; i < n - 1; i++) {
    let minIdx = i;
    for (let j = i + 1; j < n; j++) {
      yield { type: 'compare', indices: [minIdx, j] };
      if (arr[j] < arr[minIdx]) {
        minIdx = j;
      }
    }
    if (minIdx !== i) {
      let temp = arr[i];
      arr[i] = arr[minIdx];
      arr[minIdx] = temp;
      yield { type: 'swap', array: [...arr], indices: [i, minIdx] };
    }
    yield { type: 'sorted', index: i };
  }
  yield { type: 'sorted', index: n - 1 };
}

export function* insertionSort(array) {
  let arr = [...array];
  let n = arr.length;
  yield { type: 'sorted', index: 0 };
  for (let i = 1; i < n; i++) {
    let key = arr[i];
    let j = i - 1;
    while (j >= 0) {
      yield { type: 'compare', indices: [j, j + 1] };
      if (arr[j] > key) {
        arr[j + 1] = arr[j];
        yield { type: 'swap', array: [...arr], indices: [j, j + 1] };
        j = j - 1;
      } else {
        break;
      }
    }
    arr[j + 1] = key;
    yield { type: 'swap', array: [...arr], indices: [j + 1] };
    yield { type: 'sorted', index: i };
  }
}

export function* mergeSort(array) {
  let arr = [...array];
  yield* mergeSortHelper(arr, 0, arr.length - 1);
  for (let i = 0; i < arr.length; i++) {
    yield { type: 'sorted', index: i };
  }
}

function* mergeSortHelper(arr, l, r) {
  if (l >= r) return;
  const m = l + Math.floor((r - l) / 2);
  yield* mergeSortHelper(arr, l, m);
  yield* mergeSortHelper(arr, m + 1, r);
  yield* merge(arr, l, m, r);
}

function* merge(arr, l, m, r) {
  let n1 = m - l + 1;
  let n2 = r - m;
  let L = new Array(n1);
  let R = new Array(n2);

  for (let i = 0; i < n1; i++) L[i] = arr[l + i];
  for (let j = 0; j < n2; j++) R[j] = arr[m + 1 + j];

  let i = 0, j = 0, k = l;
  while (i < n1 && j < n2) {
    yield { type: 'compare', indices: [l + i, m + 1 + j] };
    if (L[i] <= R[j]) {
      arr[k] = L[i];
      i++;
    } else {
      arr[k] = R[j];
      j++;
    }
    yield { type: 'swap', array: [...arr], indices: [k] };
    k++;
  }

  while (i < n1) {
    arr[k] = L[i];
    yield { type: 'swap', array: [...arr], indices: [k] };
    i++;
    k++;
  }
  while (j < n2) {
    arr[k] = R[j];
    yield { type: 'swap', array: [...arr], indices: [k] };
    j++;
    k++;
  }
}

export function* quickSort(array) {
  let arr = [...array];
  yield* quickSortHelper(arr, 0, arr.length - 1);
  for (let i = 0; i < arr.length; i++) yield { type: 'sorted', index: i };
}

function* quickSortHelper(arr, low, high) {
  if (low < high) {
    let pi = yield* partition(arr, low, high);
    yield* quickSortHelper(arr, low, pi - 1);
    yield* quickSortHelper(arr, pi + 1, high);
  }
}

function* partition(arr, low, high) {
  let pivot = arr[high];
  let i = low - 1;
  for (let j = low; j <= high - 1; j++) {
    yield { type: 'compare', indices: [j, high] };
    if (arr[j] < pivot) {
      i++;
      let temp = arr[i];
      arr[i] = arr[j];
      arr[j] = temp;
      yield { type: 'swap', array: [...arr], indices: [i, j] };
    }
  }
  let temp = arr[i + 1];
  arr[i + 1] = arr[high];
  arr[high] = temp;
  yield { type: 'swap', array: [...arr], indices: [i + 1, high] };
  return i + 1;
}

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
