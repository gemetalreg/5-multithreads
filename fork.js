process.on("message", (msg) => {
  const data = msg.data;
  let count = 0;
  for (let num of data) {
    if (num % 3 === 0) count++;
  }
  // Отправляем результат обратно
  process.send({ count });
});
