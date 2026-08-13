const memoize = (fn) => {
  const cashe = [];
  let reasult = 0;
  return (...args) => {
    if (cashe == args) {
      return reasult;
    } else {
      reasult = fn(...args);
      return reasult;
    }
  };
};

callCount = 0;

const sum = (a, b) => {
  callCount++;
  console.log(callCount);
  return a + b;
};

const memoizedSum = memoize(sum);

console.log(memoizedSum(2, 3, 1));
console.log(memoizedSum(2, 3, 1));
