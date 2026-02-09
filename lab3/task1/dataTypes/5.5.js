function camelize(str) {
  return str
    .split('-')
    .map(function (word, index) {
      if (index === 0) {
        return word;
      }
      return word[0].toUpperCase() + word.slice(1);
    })
    .join('');
}


function filterRange(arr, a, b) {
  return arr.filter(function (item) {
    return item >= a && item <= b;
  });
}


function filterRangeInPlace(arr, a, b) {
  for (let i = 0; i < arr.length; i += 1) {
    const val = arr[i];
    if (val < a || val > b) {
      arr.splice(i, 1);
      i -= 1;
    }
  }
}


const arr = [5, 2, 1, -10, 8];

arr.sort(function (a, b) {
  return b - a;
});


function copySorted(arr) {
  return arr.slice().sort();
}


function Calculator() {
  this.methods = {
    '-': function (a, b) { return a - b; },
    '+': function (a, b) { return a + b; },
  };

  this.calculate = function (str) {
    const split = str.split(' ');
    const a = +split[0];
    const op = split[1];
    const b = +split[2];

    if (!this.methods[op] || isNaN(a) || isNaN(b)) {
      return NaN;
    }

    return this.methods[op](a, b);
  };

  this.addMethod = function (name, func) {
    this.methods[name] = func;
  };
}


const john = { name: 'John', age: 25 };
const pete = { name: 'Pete', age: 30 };
const users = [john, pete];

const names = users.map(function (user) {
  return user.name;
});


const usersMapped = users.map(function (user) {
  return {
    fullName: `${user.name} ${user.surname}`,
    id: user.id,
  };
});


