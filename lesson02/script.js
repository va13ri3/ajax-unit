//2

//ex of AJAX code in JS

//function 1
let num1 = 5;
let num2 = 3;
function addNumbers () {
    let sum = num1 + num2;
    console.log(sum);

}
//function 2
function statement () {

    console.log("This is a very cool statement.");
}

function greetName () {
    console.log("Hello, Ashley. C:");
}

setTimeout(greetName, 3000);
setTimeout(statement, 2000);
setTimeout(addNumbers, 1000);

/*
no matter what order the setTimeout calls are made,
the functions will execute based on their specified delays.

REMEMBER, IT IS NOT RUNNING FROM TOP TO BOTTOM!!!!!!
WE ARE TELLING IT TO RUN AT A CERTAIN TIME.
*/




//EXIT TICKET
/*
1. AJAX stands for Asynchronous JavaScript and XML.

2. AJAX lets you update parts of a web page without having to
 reload the whole page.

3. A pro to synchronous requests is that it is easy to follow and read. You can debug it easier.
A con is that it can often making the UI difficult because it can freeze
if there are too many requests happening. 
*/