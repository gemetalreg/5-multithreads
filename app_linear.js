const MAX_NUM = 300000;

const arr = [];
for (let i = 1; i <= MAX_NUM; i++) {
  arr.push(i);
}

const start = performance.now();

let countDivByThree = 0;

for (const num of arr) {
  if (num % 3 === 0) {
    countDivByThree++;
  }
}

const end = performance.now() - start;
console.log(end);
