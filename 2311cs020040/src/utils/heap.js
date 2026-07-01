class MinHeap {
  constructor() {
    this.heap = [];
  }

  // Return heap size
  size() {
    return this.heap.length;
  }

  // Return smallest element
  peek() {
    return this.heap[0];
  }

  // Swap two elements
  swap(i, j) {
    [this.heap[i], this.heap[j]] = [this.heap[j], this.heap[i]];
  }

  // Parent index
  parent(i) {
    return Math.floor((i - 1) / 2);
  }

  // Left child
  left(i) {
    return 2 * i + 1;
  }

  // Right child
  right(i) {
    return 2 * i + 2;
  }

  // Insert into heap
  insert(item) {
    this.heap.push(item);
    this.heapifyUp(this.heap.length - 1);
  }

  heapifyUp(index) {
    while (
      index > 0 &&
      this.heap[this.parent(index)].priority >
        this.heap[index].priority
    ) {
      this.swap(index, this.parent(index));
      index = this.parent(index);
    }
  }

  // Remove minimum element
  removeMin() {
    if (this.heap.length === 0) return null;

    if (this.heap.length === 1) {
      return this.heap.pop();
    }

    const min = this.heap[0];

    this.heap[0] = this.heap.pop();

    this.heapifyDown(0);

    return min;
  }

  heapifyDown(index) {
    let smallest = index;

    const left = this.left(index);
    const right = this.right(index);

    if (
      left < this.heap.length &&
      this.heap[left].priority <
        this.heap[smallest].priority
    ) {
      smallest = left;
    }

    if (
      right < this.heap.length &&
      this.heap[right].priority <
        this.heap[smallest].priority
    ) {
      smallest = right;
    }

    if (smallest !== index) {
      this.swap(index, smallest);
      this.heapifyDown(smallest);
    }
  }

  // Return all elements
  getHeap() {
    return this.heap;
  }
}

export default MinHeap;