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
