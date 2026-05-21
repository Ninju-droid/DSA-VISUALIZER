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
