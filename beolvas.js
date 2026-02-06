import fs from "node:fs";
import * as csv from "csv/sync";
import { Tanterem } from "./Tanterem.js";

export function beolvas(fajlnev){

    const tartalom = fs.readFileSync(fajlnev);

    const adatok = csv.parse(tartalom, {
        delimiter: ";",
        columns: true
    });

    const lista = [];

    for (const sor of adatok){
        const terem = new Tanterem(
            sor.epulet,
            sor.sorszam,
            sor.osztaly
        );

        lista.push(terem);
    }

    return lista;
}
