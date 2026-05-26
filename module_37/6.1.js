const letter = prompt("Введите слово").toLowerCase();
const revLetter = [];
let j = 0;

for (let i = letter.length - 1; i >= 0; i -= 1) {
    revLetter[j] = letter[i];
    j += 1;
}

if (revLetter.join('') === letter) {
    console.log(`Слово ${letter} является палиндромом`);
} else {
    console.log(`Слово ${letter} не является палиндромом`);
}
