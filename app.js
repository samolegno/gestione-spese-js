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
