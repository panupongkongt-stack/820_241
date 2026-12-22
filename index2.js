/**
 * &&
 * ||
 * ! not
 * 
 */

let number1 = 10;
let number2 = 20;

let result = !(number1 > 5 || number2 < 30);
console.log(result);

//loop while

let i = 0;
while (i < 10) {
    console.log('hello while loop');
    i++;
}


//loop for

for (let i = 0; i < 10; i++) {
    console.log('hello for loop ');
}


// array

let ages = [10, 20, 30, 40, 50];
console.log(ages[0]);
console.log(ages[1]);
console.log(ages[2]);
console.log(ages[3]);
console.log(ages[4]);
console.log(ages[5]); //undefined
console.log(ages[ages.length - 1]); //5

//แทนที่
ages[0] = 100;
console.log(ages[0]);

//ต่อ array
ages.push(60);
console.log(ages);

//pop ลบตัวสุดท้าย
ages.pop();
console.log(ages);


//sort
let ages2 = [50, 10, 30, 20, 40];
console.log("Before sort: " + ages2);
ages2.sort();
console.log("After sort: " + ages2);

let name_list = ["John", "Jane", "Bob", "Alice"];
console.log(name_list);

name_list.push("Charlie");
console.log(name_list);

console.log(name_list.length);

//object
let student = [{
    age: 20,
    name: "John",
    grade: "A"
},{
    age: 21,
    name: "Jane",
    grade: "B"
}];

for (let i = 0; i < student.length; i++) {
    console.log(student[i].age);
    console.log(student[i].name);
    console.log(student[i].grade);
}

student.push({
    age: 22,
    name: "Bob",
    grade: "C"
});

// array + object

let score = 50
let grade = ''

function calculateGrade(parameter) {
    if (parameter >= 80) {
        grade = 'A';
    } else if (parameter >= 70) {
        grade = 'B';
    } else if (parameter >= 60) {
        grade = 'C';
    } else if (parameter >= 50) {
        grade = 'D';
    } else {
        grade = 'F';
    }return grade;  
}

let grade1 = calculateGrade(score);
console.log(`Score: ${score}, Grade: ${grade1}`);

let score2 = [10, 20, 30, 40, 50];

for (let i = 0; i < score2.length; i++) {
    console.log('score',score2[i]);
}


score2.forEach((s) => {
    console.log('score', s);
});

score2 = score2.map((s) => s * 2);

console.log('Double score:', score2);