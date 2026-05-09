export function* linearSearch(array, target) {
  for (let i = 0; i < array.length; i++) {
    yield { type: 'compare', index: i };
    if (array[i] === target) {
      yield { type: 'found', index: i };
      return;
    }
  }
  yield { type: 'not_found' };
}

export function* binarySearch(array, target) {
  let low = 0;
  let high = array.length - 1;
  while (low <= high) {
    let mid = Math.floor((low + high) / 2);
    yield { type: 'compare', index: mid, range: [low, high] };
    if (array[mid] === target) {
      yield { type: 'found', index: mid };
      return;
    } else if (array[mid] < target) {
      low = mid + 1;
    } else {
      high = mid - 1;
    }
  }
  yield { type: 'not_found' };
}
