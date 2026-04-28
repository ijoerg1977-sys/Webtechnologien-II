//Konstruktorschreibweise

function Auto (marke, ps, sitze) {
    this.marke = marke;
    this.ps = ps;
    this.sitze = sitze;
    this.verbrauchAusgeben = () => {
            console.log ("Verbrauch: " + this.ps/10);
    }
}

const auto1 = new Auto ("BMW",200,5);
auto1.verbrauchAusgeben();

const auto2 = new Auto ("VW",100,4)
auto2.verbrauchAusgeben();

console.log (auto1);
console.log (auto2);

