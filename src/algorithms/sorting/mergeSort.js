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
