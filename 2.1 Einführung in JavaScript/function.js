//alte Schreibweise
function max (a,b) {
    if(a>b) return a;
    else return b;
}
console.log(max(1,2));

//neue Schreibweise
const maximum = (c,d) => {
    if(c>d) return c;
    else return d;
}

console.log(maximum(3,4));



//Definition der Funktion
const clicked = () => {
    console.log("Ich wurde geklickt");
}

//Zuweisung der Funktion

const b1=document.getElementById("b1");
b1.addEventListener("click",clicked);

