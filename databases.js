import fs from 'node:fs/promises';
console.log(import.meta.url);
const databasePath = new URL('../db.json', import.meta.url);


export class Databases {
    database = {};
    constructor() {
        fs.readFile(databasePath, 'utf-8').then(data => {
            this.database = JSON.parse(data);
        }).catch(() => {
            this.persist();
        });
    }

    select(table) {
        return this.database[table] ?? null;
    }

    persist() {
        fs.writeFile(databasePath, JSON.stringify(this.database));
    }
    insert(table, data) {
        if(Array.isArray(this.database[table])){
            this.database[table].push(data);
        }
        else {
            this.database[table] = [data];
        }
        this.persist();
    }
}