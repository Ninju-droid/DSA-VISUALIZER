export function* treeDiameter(tree, root) {
  let maxDiameter = 0;
  let diameterPath = [];

  function* depth(node) {
    if (!node) return { d: 0, path: [] };
    
    yield { type: 'visit', node };
    
    let left = yield* depth(tree[node].left);
    let right = yield* depth(tree[node].right);
    
    if (left.d + right.d > maxDiameter) {
      maxDiameter = left.d + right.d;
      diameterPath = [...left.path.reverse(), node, ...right.path];
      yield { type: 'new_diameter', diameter: maxDiameter, path: diameterPath };
    }
    
    if (left.d > right.d) {
      return { d: left.d + 1, path: [...left.path, node] };
    } else {
      return { d: right.d + 1, path: [...right.path, node] };
    }
  }

  yield* depth(root);
  yield { type: 'done', path: diameterPath, diameter: maxDiameter };
}
