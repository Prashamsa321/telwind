// const person =
// {
//     first: "hari",
//     last: "poudel",
// };
// console.log(person.first)

// for(let key in person)
// {
//     console.log(key, person[key])
// }
// const cars = ["Totoya" , "BMW"]
// cars.forEach(item=> console.log(item))

// let a=null;
// console.log(a)

// let c=3;
// let b=5;
// console.log(c*b);

// if else
// let age=20;
// if(age<=18)
// {
//     console.log("You are not allowed to drive");
// }
// else
// {
//     console.log("You are allowed to drive");
// }
// Function
// function marks()
// {
//     console.log("This is my function")
// }
// marks();

// function marks()
// {
//     console.log("This is my function",P)
// }
// const P=20;
// marks(P);

// const program=["Java", "php" ,"js"];
// for(let i=0; i<program.length; i++)
// {
//     console.log(program[i])
// }

const marks = [20, 50, 70, 90]
let total = 0;
let percentage = 0;
let isfail = false;
for (let i = 0; i < marks.length; i++)
    {
    console.log(marks[i])
    if (marks[i] < 30)
    {
        isfail = true;
    }
    total = marks[i] + total

}
console.log("the total marks is", total);
if (isfail) 
    {
        console.log("You are fail");
        return
    
}

percentage = total / 400 * 100;
let percentage1 = Math.floor(percentage)
console.log("The percentage of student is", percentage1);
if (percentage1 < 40) {
    console.log("you have failed");

} else {
    console.log("you have passed");

}

GPA= percentage1/25;
console.log("total gpa is", GPA );

