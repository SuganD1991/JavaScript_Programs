const prompt=require("prompt-sync")({sigint:true});
let sum=0;
let n=parseInt(prompt('Enter a number'));
while(n>0){
    sum=sum+n;
    n=parseInt(prompt('Enter a number'));
}
console.log("Sum of entered numbers is: " + sum);