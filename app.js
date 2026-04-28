"use strict"

/**
 * Elenco delle spese
 * @type {Array<{id:number, descrizione:string, importo:number, categoria:string, data:string}>}
 */
let spese = [];

/**
 * Aggiunge una nuova spesa
 * @param {string} descrizione
 * @param {number} importo
 * @param {string} categoria
 * @param {string} data
 */
function aggiungiSpesa(descrizione, importo, categoria, data) {
    let id = spese.length + 1;

    spese.push({
        id: id,
        descrizione: descrizione,
        importo: importo,
        categoria: categoria,
        data: data
    });
}

/**
 * Modifica una spesa tramite id
 * @param {number} id
 * @param {string} nuovaDescrizione
 * @param {number} nuovoImporto
 * @param {string} nuovaCategoria
 */
function modificaSpesa(id, nuovaDescrizione, nuovoImporto, nuovaCategoria) {
    for (let i = 0; i < spese.length; i++) {
        if (spese[i].id === id) {
            spese[i].descrizione = nuovaDescrizione;
            spese[i].importo = nuovoImporto;
            spese[i].categoria = nuovaCategoria;
        }
    }
}

/**
 * Mostra tutte le spese
 */
function mostraSpese() {
    console.log("ELENCO SPESE:");
    console.log(spese);
}

/**
 * Calcola il totale complessivo
 * @returns {number}
 */
function totaleSpese() {
    let totale = 0;

    for (let i = 0; i < spese.length; i++) {
        totale = totale + spese[i].importo;
    }

    return totale;
}

/**
 * Calcola il totale per categoria
 * @returns {Object}
 */
function totalePerCategoria() {
    let totali = {};

    for (let i = 0; i < spese.length; i++) {
        let categoria = spese[i].categoria;

        if (!totali[categoria]) {
            totali[categoria] = 0;
        }

        totali[categoria] = totali[categoria] + spese[i].importo;
    }

    return totali;
}

/**
 * Restituisce le spese di un certo mese
 * @param {string} mese formato YYYY-MM
 * @returns {Array}
 */
function reportMensile(mese) {
    let risultato = [];

    for (let i = 0; i < spese.length; i++) {
        if (spese[i].data.startsWith(mese)) {
            risultato.push(spese[i]);
        }
    }

    return risultato;
}

/**
 * Trova la spesa con importo più alto
 * @returns {Object|null}
 */
function spesaMaggiore() {
    if (spese.length === 0) {
        return null;
    }

    let max = spese[0];

    for (let i = 1; i < spese.length; i++) {
        if (spese[i].importo > max.importo) {
            max = spese[i];
        }
    }

    return max;
}

/* ESEMPIO DI UTILIZZO */

aggiungiSpesa("Spesa supermercato", 45, "Alimentari", "2026-04-10");
aggiungiSpesa("Benzina", 60, "Trasporti", "2026-04-15");
aggiungiSpesa("Cinema", 12, "Svago", "2026-04-20");

modificaSpesa(2, "Benzina auto", 65, "Trasporti");

mostraSpese();
console.log("Totale complessivo:", totaleSpese());
console.log("Totale per categoria:", totalePerCategoria());
console.log("Report mensile 2026-04:", reportMensile("2026-04"));
console.log("Spesa maggiore:", spesaMaggiore());
