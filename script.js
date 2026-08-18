// Level 1 — Basics
// Task 1: Student Details

let name = "Ayyappa Reddy";
let age = 22;
let department = "IT";
let cgpa = 8.65;

console.log(`Name: ${name}`);
console.log(`Age: ${age}`);
console.log("Department: " + department);
console.log("Cgpa: " + cgpa);

// Task 2: Simple Calculator

let a = 20;
let b = 10;
console.log(`Addition: ${a+b}`);
console.log(`Subtraction: ${a-b}`);
console.log(`Multiplication: ${a*b}`);
console.log(`Division: ${a/b}`);
console.log(`Modulus: ${a%b}`);
console.log(`Power: ${a**b}`);

// Task 3: Age Checker

let voterAge = Number(prompt("Enter age:"))
if(voterAge >= 18){
    console.log("Eligible to vote");
}else{
    console.log("Not eligible");
}

// Level 2 — Conditions
// Task 4: Student Grade

let marks = Number(prompt("Enter marks"));

if(marks >= 90 && marks <= 100){
    console.log("A Grade");
}else if(marks >= 80 && marks <= 89){
    console.log("B Grade");
}else if(marks >= 70 && marks <= 79){
    console.log("C Grade");
}else if(marks >= 60 && marks <= 69){
    console.log("D Grade");
}else if(marks >= 0 && marks <= 59){
    console.log("Fail");
}else{
    console.log("Invalid Mark");
}

// Task 5: Login System

let username = "admin";
let password = "1234";

let inputUsername = prompt("Enter Username:");
let inputPassword = prompt("Enter Password:");

if(username === inputUsername && password === inputPassword){
    console.log(`Login successful`);
}else if(username !== inputUsername && password === inputPassword){
    console.log(`Invalid username`);
}else if(username === inputUsername && password !== inputPassword){
    console.log(`Invalid password`);
}else{
    console.log(`Invalid credentials`);
}

// Task 6: ATM Withdrawal

let balance = 10000;
let withdrawal = Number(prompt("Enter withdrawal amount:"));

if(withdrawal > 0 && withdrawal <= balance && withdrawal % 100 === 0){
    balance -= withdrawal;
    console.log(`Withdrawal successful`);
    console.log(`Remaining Balance: ${balance}`);
}else if(withdrawal <= 0){
    console.log(`Withdrawal must be greater than 0.`);
}else if(withdrawal > balance){
    console.log(`Withdrawal must be less than or equal to balance.`);
}else if(withdrawal % 100 !== 0){
    console.log(`Withdrawal must be multiple of 100.`);
}

// Level 3 — Loops
// Task 7: Multiplication Table

let num = Number(prompt("Enter number:"))

for(let i=1;i<=10;i++){
    console.log(`${num} x ${i} = ${num*i}`);
}

// Task 8: Reverse Number

let number = Number(prompt("Enter number to reverse it:"))
let reversedNumber = 0;
while(number > 0){
    let digit = number % 10;
    reversedNumber = reversedNumber * 10 + digit;
    number = Math.floor(number / 10);
}
console.log(`Reversed Number: ${reversedNumber}`);

// Task 9: OTP System
let correctOTP = 1234;
let attempts = 3;

while(attempts > 0){
    let userOTP = Number(prompt("Enter OTP:"))
    if(userOTP === correctOTP){
        console.log("OTP verified.");
        break;
    }
    attempts--;
    if (attempts > 0) {
        console.log(`Wrong OTP. ${attempts} attempt(s) remaining.`);
    }
}
if(attempts === 0){
    console.log('Account Blocked');
}

//  Level 4 — Functions
// Task 10: Salary Calculator

function calculateSalary(basicSalary, bonus){
    return basicSalary+bonus;
}

let salary = calculateSalary(30000, 5000);
console.log(salary);

// Task 11: Calculator Function

function add(a,b){ 
    console.log(`Addition: ${a+b}`);
}
function subtract(a,b){
    console.log(`Subtraction: ${a-b}`);
}
function multiply(a,b){
    console.log(`Multiplication: ${a*b}`);
}
function divide(a,b){
    console.log(`Division: ${a/b}`);
}

add(5,10);
subtract(20,15);
multiply(12,13);
divide(100,20);

// Task 12: Eligibility Function

function checkEligibility(age, height, weight){
    if(age >= 21 && height >= 170 && weight >= 70){
        return "Eligible"
    }else{
        return "Not Eligible";
    }
}

console.log(checkEligibility(22, 175, 75));

// Level 5 — Array Practice
// Task 13: Shopping Cart
let cart = ["Laptop", "Mouse", "Keyboard"];

cart.push("Monitor");
console.log(cart);
cart.splice(1,1);
console.log(cart);
cart.unshift("Headset");
console.log(cart);
cart.pop();
console.log(cart);

// Task 14: Find Maximum
let numbers = [10, 45, 23, 89, 12, 67];
let maxi = numbers[0];
for(let i = 1 ; i < numbers.length ; i++){
    if(numbers[i] > maxi){
        maxi=numbers[i];
    }
}
console.log(`Maximum Number: ${maxi}`);

// Task 15: Remove Duplicate Values

let nums = [1, 2, 3, 2, 4, 1, 5];

let uniqueNumbers = [];

for (let i = 0; i < nums.length; i++) {
    if (!uniqueNumbers.includes(nums[i])) {
        uniqueNumbers.push(nums[i]);
    }
}

console.log(uniqueNumbers);

// Level 6 — Higher-Order Functions
//Your notes specifically cover forEach, map, filter, find, reduce, some, and every.
// Task 16: Employee Salary Filter
let employees = [
  {name: "Arun", salary: 30000},
  {name: "Bala", salary: 50000},
  {name: "Kumar", salary: 25000},
  {name: "Ravi", salary: 70000}
];

let highSalaryEmployees = employees.filter(employee => {
    return  employee.salary >= 40000;
})

console.log(highSalaryEmployees);

// Task 17: Increase Salary
let salaryIncrement = employees.map(employee => {
    if(employee.salary < 40000){
        return {
            ...employee,
            salary: employee.salary + 5000
        }
    }else{
        return {
            ...employee,
            salary: employee.salary + 10000
        }
    }
})

console.log(salaryIncrement);

// Task 18: Total Salary
let totalSalary = employees.reduce((total,employee) => {
    return total + employee.salary;
}, 0);

console.log(`Total Salary: ${totalSalary}`);

// Task 19: Check Employee

let hasHighSalary = employees.some(employee => {
    return employee.salary > 100000;
});

console.log(hasHighSalary);

let allAboveMinimum = employees.every(employee => {
    return employee.salary >= 20000;
});

console.log(allAboveMinimum);

//Interview Challenge
//Task 20: Employee Management Mini Program

let employees2 = [
  {
    id: 101,
    name: "Arun",
    department: "IT",
    salary: 35000
  },
  {
    id: 102,
    name: "Bala",
    department: "HR",
    salary: 45000
  },
  {
    id: 103,
    name: "Kumar",
    department: "IT",
    salary: 60000
  }
];

employees2.forEach(employee => {
    console.log(`Employee Name: ${employee.name}`);
})

let itEmployees = employees2.filter(employee => {
    return employee.department === "IT";
})

console.log(itEmployees);

let increaseSalary = employees2.map(employee => {
    return {
        ...employee,
        salary: employee.salary * 1.1
    }
})

console.log(increaseSalary);

let findEmployee = employees2.find(employee => {
    return employee.salary === 45000;
})

console.log(findEmployee);

let totalsalary = employees2.reduce((total, employee) => {
    return total + employee.salary;
},0);

console.log(totalsalary);

let hashighSalary = employees2.some(employee => {
    return employee.salary > 50000;
});

console.log(hashighSalary);

let allaboveMinimum = employees2.every(employee => {
    return employee.salary > 20000;
});

console.log(allaboveMinimum);

let sortedEmployees = [...employees2].sort((a, b) => {
    return b.salary - a.salary;
});

console.log(sortedEmployees); 

employees2.forEach(employee => {
    let { name, salary } = employee;

    console.log(`Name: ${name}, Salary: ${salary}`);
});

let newEmployees = [...employees2];

console.log(newEmployees);