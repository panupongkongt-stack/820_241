// String , number , boolean , null , undefined , object , array

//string
let name = "John Doe";
let name2 = 'Jane Doe';
const idcard = '123456789';

//number
let age = 30;
let pric1e = 99.99;

//boolean
let isActive = true;



console.log(name, name2, age, pric1e);
console.log('My name is ' + name + ' and I am ' + age + ' years old.');

//operators
// + - * / %
let number1 = 5;
let number2 = 10;

let number3 = number1 + number2;
console.log('number3: ', number3);

let number4 = 10;
let number5 = 20;
let condition = number4 < number5;
console.log('condition:', condition);


//if - else condition
// number4 = 10 , number5 = 20
if (number4 > number5) {
    //สิ่งที่ต้องทำเมื่อเงื่อนไขเป็นจริง
    console.log('number4 มากกว่า number5');
} else {
    //สิ่งที่ต้องทำเมื่อเงื่อนไขเป็นเท็จ
    console.log('number4 น้อยกว่าหรือเท่ากับ number5');
}
