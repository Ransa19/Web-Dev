function unique(arr) {
  return Array.from(new Set(arr));
}


function aclean(arr) {
  const map = new Map();

  for (let i = 0; i < arr.length; i += 1) {
    const sorted = arr[i]
      .toLowerCase()
      .split('')
      .sort()
      .join('');

    map.set(sorted, arr[i]);
  }

  return Array.from(map.values());
}


const map = new Map();

map.set('name', 'John');

const keys = Array.from(map.keys());

keys.push('more');