function pow(x, n) {
  let result = 1;
  for (let i = 0; i < n; i += 1) {
    result *= x;
  }
  return result;
}

const x = prompt('x?', '');
const n = prompt('n?', '');
    
if (n <= 0) {
  alert(`Power ${n} is not supported, please enter an integer number greater than zero`);
} else {
  alert(pow(x, n));
}