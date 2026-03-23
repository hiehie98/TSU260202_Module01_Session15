let numbers = [];

for (let i = 0; i < 10; i++){
    let num = Number(prompt("Nhập số:"));
    numbers.push(num);
}

console.log(numbers);

let max = numbers[0];
let i = 0;
for (index in numbers){
    if(numbers[index] > max){
        max = numbers[index];
        i = index
    }
}

console.log(`Số lớn nhất là: ${max} tại vị trí ${i}`);