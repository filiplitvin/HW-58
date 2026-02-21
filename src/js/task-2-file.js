// task 2 file
const operate = (a, b, callback) => {
  return callback(a, b);
};

// Виклик функції з різними операціями
console.log(
  operate(10, 5, function (a, b) {
    return a - b;
  })
); // Віднімання
console.log(
  operate(10, 5, function (a, b) {
    return a + b;
  })
); // Додавання
console.log(
  operate(10, 5, function (a, b) {
    return a * b;
  })
); // Множення
console.log(
  operate(10, 5, function (a, b) {
    return a / b;
  })
); // Ділення
