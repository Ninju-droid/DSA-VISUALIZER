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
