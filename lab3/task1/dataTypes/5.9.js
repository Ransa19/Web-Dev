function sumSalaries(salaries) {
  let sum = 0;

  for (const salary of Object.values(salaries)) {
    sum += salary;
  }

  return sum;
}


function count(obj) {
  return Object.keys(obj).length;
}


