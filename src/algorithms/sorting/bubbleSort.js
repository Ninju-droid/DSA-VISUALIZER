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
