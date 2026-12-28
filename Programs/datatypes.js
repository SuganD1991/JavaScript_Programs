//int
let a=10;
console.log(typeof a);
//string
let b="Hello";
console.log(typeof b);
//BigINT
let c=BigInt(1234567890123456789012345678901234567890);
console.log(typeof c);
console.log(c);
//boolean
let d=true;
console.log(typeof d);
console.log(d);
//undefined
let e;
console.log(typeof e);
console.log(e);
//null

let f=null;
console.log(typeof f);
console.log(f);

//object
const g={
    name:"John",
    age:30,
    phone:1234567890
}
console.log(typeof g);
console.log(g);
console.log(g.phone);

//Array 

const h=["Java","Selenium","Python","Javascript"];
console.log(typeof h);
console.log(h);

h.push("c++");
console.log(h);

var i=[1,2,3,4];
console.log(typeof i);
console.log(i);

i.push(5);
console.log(i);