const preis_netto = [1,2,1,5]
const preis_brutto =preis_netto.map ( (preis) => {
return preis + preis*8.1/100;

});

preis_brutto.forEach ( (preis,index) => {
console.log(index+".Artikel kostet  :  " + preis)

}); 