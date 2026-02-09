// yes possible
const obj = {};

function A() {
  return obj;
}

function B() {
  return obj;
}


function Calculator() {
  this.read = function read() {
    this.a = +prompt('a?', 0);
    this.b = +prompt('b?', 0);
  };

  this.sum = function sum() {
    return this.a + this.b;
  };

  this.mul = function mul() {
    return this.a * this.b;
  };
}

const calculator = new Calculator();


function Accumulator(startingValue) {
  this.value = startingValue;

  this.read = function read() {
    this.value += +prompt('Сколько добавить?', 0);
  };
}

const accumulator = new Accumulator(1);