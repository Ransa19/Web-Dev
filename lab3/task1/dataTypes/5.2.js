const a = +prompt('Введите первое число', 0);
const b = +prompt('Введите второе число', 0);

alert(a + b);


alert( (6.35 * 10).toFixed(20) );


function readNumber() {
  let num;

  do {
    num = prompt('Введите число', 0);
  } while (!isFinite(num));

  if (num === null || num === '') {
    return null;
  }

  return +num;
}


let i = 0;
while (i != 10) {
  i += 0.2;
}
// 0.2 is not equal to 0.2 and it will be 10.00001 or 9.99999, so the loop will never end


function random(min, max) {
  return min + Math.random() * (max - min);
}


function randomInteger(min, max) {  
  const rand = min + Math.random() * (max + 1 - min);
  return Math.floor(rand);
}