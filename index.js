Create a for loop that prints the multiplication table for any number provided by the user (e.g., multiplication table for 5).

let input = prompt('Enter  number : ');
for(let i = 1 ; i <= 10 ; i++){
    console.log(input+  ' * ' , i ,'=' , i * input);
}


question 2


Use a for loop to print the multiples of 3 from 3 to 30.

for(let i = 3 ; i <= 30 ; i++){
    if( i % 3 == 0){
        console.log('all Number are ', i)
    }
    
}


question 3


Write a program using for loop that prints numbers from 1 to 10.

for(let i = 1 ; i <= 10 ; i++){
    console.log(i);
}



question 4


Use a for loop to calculate and print the sum of the first 10 natural numbers

let sum = 0;
for( let i = 1 ; i <= 10 ; i++){
    sum +=  i;
    // console,log('the value of first natural Numbe ', sum);
}
console.log('the value of first natural Numbe ', sum);


question 5

Write a for loop that prints all even numbers between 1 and 20.

for(let i = 0 ; i <= 20 ; i++){
    if(i % 2 == 0){
        console.log('All number print are Even ', i);
    }
}


question 5

Create a for loop that prints the multiplication table for any number provided by the user (e.g., multiplication table for 5).
   let input = prompt('Enter Number: ');
for(let i = 1 ; i <= 20 ; i++){
    console.log(input+  '*' , i , '=' , i * input);
}

question 6


Write a for loop that counts down from 10 to 1 and prints each number.

for(let i = 10 ; i >= 1 ; i--){
    console.log('All Number print are 10 to 1 ', i );
}



  question 7


Write a for loop that calculates the factorial of a given number (e.g., factorial of 5 is 5*4*3*2*1)



let number = 5;
let factorial = 1;
for(let i = 1 ; i <= number ; i++){
    factorial *= i;
}
console.log(`the factorial of ${number} is :${factorial}`);


again practices in question No 7

let number = 5;
let factorial = 1;
for(let i = 1 ; i <= number ; i++){
    factorial *= i;
}
console.log(`The factorial of ${number} is : ${factorial}`);


