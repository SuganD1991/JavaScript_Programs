function add(a,b){
    return a+b;
}

let sum = add(10,20);

if(sum<500){
    console.log("Sum is less than 500");
}else{
    console.log("Sum is grater than 500");
}

console.log("Sum of two numbers is: " + sum);


function sub(c,d){
    let s = c-d;
    return s
}

let dif = sub(10,20);

if(dif<500){
    console.log("Difference is less than 500");
}else{
    console.log("Difference is greater than 500");
}

console.log("Difference of two numbers is: " + dif);
