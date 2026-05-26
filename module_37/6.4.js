const size = 3;
let field = [];

for (let i = 0; i < size; i += 1) {
    let row = [];
    for (let j = 0; j < size; j += 1) {
        row.push((i + j) % 2 === 0 ? 'x' : 'o');
    }
    field.push(row.join(' '));
}

console.log(field.join('\n'));