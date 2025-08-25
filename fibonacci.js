function fibs(num) {
  console.log("This was printed");
  if (num <= 0) {
    return [];
  }
  if (num === 1) {
    return [0];
  }

  let result = [0, 1];
  for (let i = 2; i < num; i++) {
    result.push(result[i - 1] + result[i - 2]);
  }
  return result;
}
console.log(fibs(8));

//fibonacci recurssive
function fibsRec(num) {
  console.log("This was printed recursively");
  if (num <= 0) {
    return [];
  }
  if (num === 1) {
    return [0];
  }
  if (num === 2) {
    return [0, 1];
  }

  let result = fibsRec(num - 1);
  result.push(result[result.length - 1] + result[result.length - 2]);
  return result;
}

console.log(fibsRec(8));
