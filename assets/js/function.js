function createFamily() {
  const family = {};
  let count;

  do {
    const input = prompt(
      "Скільки членів у вашій родині? (Введіть число, мінімум 2)",
    );
    count = parseInt(input);
  } while (isNaN(count) || count < 2);

  for (let i = 0; i < count; i++) {
    const role = prompt(
      "Введіть роль члена родини №" +
        (i + 1) +
        " (наприклад: мама, тато, кіт):",
    );

    const name = prompt("Як звати " + role + "?");

    if (role && name) {
      family[role] = name;
    }
  }

  return family;
}
const myFamily = createFamily();
console.log(myFamily);
