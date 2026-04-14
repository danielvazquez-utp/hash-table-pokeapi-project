// Definición de una clase para la tabla hash con chainning
// y calculo de colisiones a través de la función hash con el método del módulo
export class HashTable {
    constructor(size) {
        this.size = size;
        this.table = new Array(size);
    }

    // Función hash para calcular el índice de la tabla
    hash = (key) => {
        return key % this.size;
    }

    // Función para insertar un valor en la tabla hash
    insert = (key, value) => {
        const index = this.hash(key);
        if (!this.table[index]) {
            this.table[index] = [];
        }
        this.table[index].push({ key, value });
    }

    // Función para buscar un valor en la tabla hash
    search = (key) => {
        const index = this.hash(key);
        if (this.table[index]) {
            for (let i = 0; i < this.table[index].length; i++) {
                if (this.table[index][i].key === key) {
                    return this.table[index][i].value;
                }
            }
        }
        return null;
    }

}
