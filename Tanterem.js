export class Tanterem {
    constructor(epulet, sorszam, osztaly){
        if (epulet != "A" && epulet != "B"){
            throw console.error("Csak A vagy B épület lehet!");
        }
        this.epulet = String(epulet);
        this.sorszam = Number(sorszam);
        this.osztaly = String(osztaly);
    }
    
    toString() {
        return `${this.epulet} épület, ${this.sorszam} számú terem, ${this.osztaly} osztály terme.`
    }
}