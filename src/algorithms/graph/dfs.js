export function* dfs(graph, start, visited = new Set()) {
  visited.add(start);
  yield { type: 'visit', node: start };
  
  for (let neighbor of graph[start]) {
    if (!visited.has(neighbor)) {
      yield* dfs(graph, neighbor, visited);
    }
  }
}
