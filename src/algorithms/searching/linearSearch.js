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
