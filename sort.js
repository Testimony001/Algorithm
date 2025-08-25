function mergeSort(arr) {
  if (arr.length <= 1) {
    return arr;
  }
  const middle = Math.floor(arr.length / 2);
  const left = arr.slice(0, middle);
  const right = arr.slice(middle);

  return merge(mergeSort(left), mergeSort(right)); //split both halves of the array
}

function merge(left, right) {
  let result = [];
  let a = 0;
  let b = 0;

  while (a < left.length && b < right.length) {
    if (left[a] <= right[b]) {
      result.push(left[a]);
      a++;
    } else {
      result.push(right[b]);
      b++;
    }
  }
  return result.concat(left.slice(a).concat(right.slice(b)));
}

console.log(mergeSort([3, 2, 1, 13, 8, 5, 0, 1]));
console.log(mergeSort([105, 79, 100, 110]));
