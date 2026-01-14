const { fork } = require("child_process");
const os = require("os");

const N = os.cpus().length;
const MAX_NUM = 300000;

// Создаем массив
const arr = [];
for (let i = 1; i <= MAX_NUM; i++) {
  arr.push(i);
}

// Функция для разбивки массива
function splitArray(array, parts) {
  const result = [];
  const size = Math.ceil(array.length / parts);
  for (let i = 0; i < parts; i++) {
    result.push(array.slice(i * size, (i + 1) * size));
  }
  return result;
}

// Разбиваем массив
const parts = splitArray(arr, N);

// Массив для сбора результатов
let results = [];
let completed = 0;
const startTime = performance.now();

// Создаем процессы
for (let i = 0; i < N; i++) {
  const child = fork("./fork.js");
  child.send({ data: parts[i] });

  child.on("message", (msg) => {
    results.push(msg.count);
    completed++;
    if (completed === N) {
      const total = results.reduce((a, b) => a + b, 0);
      console.log(`Параллельный подсчет: всего делится на 3: ${total}`);
      console.log(`Время: ${performance.now() - startTime} мс`);
    }
  });
}
