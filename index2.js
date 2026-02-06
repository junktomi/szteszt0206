import fs from "node:fs";
import chalk from "chalk";
import { beolvas } from "./beolvas.js";

const fajl = "petrik-termek.csv";

    if (!fs.existsSync(fajl)) {
        console.log(chalk.red("Hiba: A CSV fájl nem létezik!"));
    }
    else {

        console.log("\nTanterem lista:");

        const termek = beolvas(fajl);

        for (const t of termek) {
            console.log(t.toString());
        }
    }