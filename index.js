import fs from "node:fs";
import readline from "node:readline";


const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Adj meg egy egész számot: ", (valasz) => {

    const db = Number(valasz);

    if (isNaN(db) || db <= 0) {
        console.log("Hibás szám!");
        rl.close();
        return;
    }

    const magassagok = [];

    for (let i = 0; i < db; i++) {
        const magassag = Math.floor(Math.random() * 51) + 150;
        magassagok.push(magassag);
    }

    magassagok.sort((a, b) => a - b);

    console.log("\nMagasságok:");
    magassagok.forEach(m => console.log(m));

    fs.writeFileSync("magassagok.txt", magassagok.join("\n"));

    rl.close();
});
