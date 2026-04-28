//reduce, auf einen Wert reduzieren

const a = [1,2,9,5,3];

const e = a.reduce((letzterWert,aktuellerWert) => {
    if(letzterWert > aktuellerWert)
        return letzterWert;
        else return aktuellerWert;
});

console.log("Maxwert:" +e);