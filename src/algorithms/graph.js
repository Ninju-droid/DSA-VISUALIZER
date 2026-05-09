export function* bfs(graph, start) {
  let queue = [start];
  let visited = new Set([start]);
  
  while (queue.length > 0) {
    let node = queue.shift();
    yield { type: 'visit', node };
    
    for (let neighbor of graph[node]) {
      if (!visited.has(neighbor)) {
        visited.add(neighbor);
        queue.push(neighbor);
      }
    }
  }
}

export function* dfs(graph, start, visited = new Set()) {
  visited.add(start);
  yield { type: 'visit', node: start };
  
  for (let neighbor of graph[start]) {
    if (!visited.has(neighbor)) {
      yield* dfs(graph, neighbor, visited);
    }
  }
}

export function* preOrder(tree, node) {
  if (!node) return;
  yield { type: 'visit', node };
  yield* preOrder(tree, tree[node].left);
  yield* preOrder(tree, tree[node].right);
}

export function* inOrder(tree, node) {
  if (!node) return;
  yield* inOrder(tree, tree[node].left);
  yield { type: 'visit', node };
  yield* inOrder(tree, tree[node].right);
}

export function* postOrder(tree, node) {
  if (!node) return;
  yield* postOrder(tree, tree[node].left);
  yield* postOrder(tree, tree[node].right);
  yield { type: 'visit', node };
}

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
