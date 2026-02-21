// task 1 file
const processArray = (array, callback) => {
  return callback(array);
};
const getSum = function (arr) {
  return arr.reduce((acc, curr) => acc + curr);
};
const getMin = function (arr) {
  return Math.min(...arr);
};
const getMax = function (arr) {
  return Math.max(...arr);
};
