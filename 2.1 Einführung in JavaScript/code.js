console.log("Hallo Welt");

let a=5*4;
let b=10;

//alte Schreibweise
function add(a,b) {
    return a+b
}

//neue Schreibweise
//let add=(a,b) => a+b;

let b=Array();
b[0]="1";
b[1]= 2;
b[2]=add;
console.log(b);


let c=add(a,b);
let d=add;
console.log(a);
console.log(b);
console.log(c);
console.log(typeof c);