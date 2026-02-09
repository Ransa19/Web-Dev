const user = {};
user.name = 'John';
user.surname = 'Smith';
user.name = 'Pete';
delete user.name;


function isEmpty(obj) {
  for (const key in obj) {
    if (Object.prototype.hasOwnProperty.call(obj, key)) {
      return false;
    }
  }
  return true;
}


const salaries = {
  John: 100,
  Ann: 160,
  Pete: 130,
};

let sum = 0;
for (const key in salaries) {
  if (Object.prototype.hasOwnProperty.call(salaries, key)) {
    sum += salaries[key];
  }
}


function multiplyNumeric(obj) {
  const target = obj; 
  for (const key in target) {
    if (Object.prototype.hasOwnProperty.call(target, key)) {
      if (typeof target[key] === 'number') {
        target[key] *= 2;
      }
    }
  }
}