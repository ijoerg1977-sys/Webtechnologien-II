//Klasse ES6 schreibweise

class Auto {
    constructor (marke, ps, sitze)
    {
        this.marke = marke;
        this.ps = ps;
        this.sitze = sitze;
    }
        
        verbrauchAusgeben()
        {
            console.log ("Verbrauch : " + (this.ps/10) );
        }
}

export {Auto};

