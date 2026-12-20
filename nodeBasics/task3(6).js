let sum = 0;
let count = 0;
let current = 1;

while (sum <= 100) {
    sum += current;
    count++;
    current++;
}

console.log("Отримана сума:", sum);
console.log("Кількість доданих чисел:", count);