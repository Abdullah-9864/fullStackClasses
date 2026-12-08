// // let variableOne=Symbol("id");

// const { jsx } = require("react/jsx-runtime");

// // variableOne="abdullah"


// // console.log(variableOne);






// let identity=Symbol("id");


// let object=
// {
//     [identity]:123
// };

// console.log(object);


// let fruits =["apple","banana"]
// console.log(fruits[1]);
// fruits.push("orange") 

// console.log(fruits[2])
// console.log(fruits.length);


// let m=undefined;
// console.log(typeof(m))


// let i=23;
// console.log(++i);
// console.log(++i)




// function rps(user, computer)
// {
//     if(user===computer)
//         return"draw";

//     if(user==="rock" && computer==="scissor")
//         return"user";
//     if(user==="scissor"&& computer==="rock" )
//         return"user";
//     if(user==="paper" && computer==="rock")
//         return"user";


//     return "computer";
// }

// let user=prompt("player One: Enter rock, paper or scissor")
// let userOne=prompt("player Two: Enter rock , paper or scissor")



// console.log(rps(user, userOne));


// let i=1;
// while(i<=15)
// {
//     if(i%2!==0)
//         console.log(i);
//     i++;
// }



// for(let i=1; i<=10; i++)
// {
//     console.log(`5*${i}=${5*i}`); 
// }


function HNY()
{
    console.log("hello world")

}


HNY();



// function expression 

let abc=function()
{
    console.log("Hello");

}

abc()


// fat arrow function
let func=()=>
{
    console.log("hye")
};

func();


function abd(v)   //v is the parameter
{

    console.log(`this is ${v}`)

}


abd("cat");   //cat is the argument

 

function add(v1=0, v2=0)
{
    console.log(v1+v2);
}

add(1,4)    //Default parameters


function abcd(...val)    //rest function  
{
    return val;

}

let n=abcd(1,2,4,3,5,6)
console.log(n)


// first hand function

function ab(val)
{
    val();
}

ab(function()
{
    console.log("by")
})


// higher order functions

function ad()
{
    return function()
    {
        console.log("My name is Abdullah Shahid")

    }

}
ad()()


// pure and impure function





