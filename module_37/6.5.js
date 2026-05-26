const obj = {
    some: 'some',
    dom: 'text',
    arr: [1, 2, 3, 4, 5],
    tom: 'there'
};

const arrValues = [];

for (let variable in obj) {
    let value = obj[variable];
    if (Array.isArray(value)) {
        value.forEach(number => { arrValues.push(number); });
    } else {
        arrValues.push(value);
    }
}

console.log(arrValues);
