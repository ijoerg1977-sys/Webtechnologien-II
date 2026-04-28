//MwST berechnen

function mwst_calc(netto) {

    return {
        brutto: netto+netto*8.1/100,
        mwst: netto*8.1/100
            }
}

console.log (mwst_calc(10).mwst);