let fruits = ["Apples", "Pear", "Orange"];

// push a new value into the "copy"
let shoppingCart = fruits;
shoppingCart.push("Banana");

// what's in fruits?
alert( fruits.length ); // 4


const styles = ['Jazz', 'Blues'];
styles.push('Rock-n-Roll');
styles[Math.floor((styles.length - 1) / 2)] = 'Classics';
alert(styles.shift());
styles.unshift('Rap', 'Reggae');


let arr = ["a", "b"];

arr.push(function() {
  alert( this );
});

arr[2](); // a,b,function() { alert( this ); }


function sumInput() {
  const numbers = [];

  while (true) {
    const value = prompt('Введите число', '');

    if (value === null || value === '' || !isFinite(value)) {
      break;
    }

    numbers.push(+value);
  }

  let sum = 0;
  for (let i = 0; i < numbers.length; i += 1) {
    sum += numbers[i];
  }

  return sum;
}


function getMaxSubSum(arr) {
  let maxSum = 0;
  let partialSum = 0;

  for (let i = 0; i < arr.length; i += 1) {
    partialSum += arr[i]; 
    maxSum = Math.max(maxSum, partialSum); 
    if (partialSum < 0) {
      partialSum = 0; 
    }
  }

  return maxSum;
}